import { useEffect, useRef, useState } from 'react'
import './style.css'

const suggestionCache = new Map()

function Autocomplete() {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [activeIndex, setActiveIndex] = useState(-1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [selection, setSelection] = useState(null)
  const requestId = useRef(0)
  const normalizedQuery = query.trim().toLowerCase()

  useEffect(() => {
    // Invalidate earlier work as soon as the query or selected value changes.
    const currentRequestId = ++requestId.current

    // A selected person should stay in the input without reopening the list.
    if (selection?.name.toLowerCase() === normalizedQuery) {
      setSuggestions([])
      setLoading(false)
      setError('')
      return undefined
    }

    // Avoid a request for blank input, and reuse results for previously searched terms.
    if (!normalizedQuery) {
      setSuggestions([])
      setLoading(false)
      setError('')
      return undefined
    }

    if (suggestionCache.has(normalizedQuery)) {
      setSuggestions(suggestionCache.get(normalizedQuery))
      setLoading(false)
      setError('')
      return undefined
    }

    // Only fetch after typing pauses; cleanup cancels both the timer and any active request.
    const controller = new AbortController()
    setLoading(true)
    setError('')

    const debounceId = window.setTimeout(async () => {
      try {
        const response = await fetch(
          `/suggestions.json?query=${encodeURIComponent(normalizedQuery)}`,
          { signal: controller.signal },
        )

        if (!response.ok) throw new Error('Suggestions could not be loaded.')

        const people = await response.json()
        const results = people
          .filter((person) => person.name.toLowerCase().includes(normalizedQuery))
          .slice(0, 6)

        // Ignore a response if a newer query has already started.
        if (currentRequestId !== requestId.current) return

        suggestionCache.set(normalizedQuery, results)
        setSuggestions(results)
      } catch (requestError) {
        if (requestError.name !== 'AbortError' && currentRequestId === requestId.current) {
          setError('Suggestions could not be loaded. Try again.')
        }
      } finally {
        if (currentRequestId === requestId.current) setLoading(false)
      }
    }, 280)

    return () => {
      window.clearTimeout(debounceId)
      controller.abort()
    }
  }, [normalizedQuery, selection])

  function chooseSuggestion(person) {
    // Invalidate pending results and close the list when a person is chosen.
    requestId.current += 1
    setQuery(person.name)
    setSelection(person)
    setSuggestions([])
    setLoading(false)
    setActiveIndex(-1)
  }

  function handleKeyDown(event) {
    // Arrow keys move the active option; Enter selects it and Escape dismisses the list.
    if (event.key === 'ArrowDown' && suggestions.length) {
      event.preventDefault()
      setActiveIndex((index) => (index + 1) % suggestions.length)
    }

    if (event.key === 'ArrowUp' && suggestions.length) {
      event.preventDefault()
      setActiveIndex((index) => (index <= 0 ? suggestions.length - 1 : index - 1))
    }

    if (event.key === 'Enter' && activeIndex >= 0) {
      event.preventDefault()
      chooseSuggestion(suggestions[activeIndex])
    }

    if (event.key === 'Escape') {
      requestId.current += 1
      setSuggestions([])
      setLoading(false)
      setActiveIndex(-1)
    }
  }

  return (
    <div className="autocomplete-demo">
      <label className="demo-label" htmlFor="people-search">Find a teammate</label>
      <div className="autocomplete-field">
        <span className="search-glyph" aria-hidden="true">⌕</span>
        <input
          id="people-search"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={suggestions.length > 0}
          aria-controls={suggestions.length > 0 ? 'people-suggestions' : undefined}
          aria-activedescendant={activeIndex >= 0 ? `person-${suggestions[activeIndex].id}` : undefined}
          autoComplete="off"
          placeholder="Search people by name"
          value={query}
          onChange={(event) => {
            const nextQuery = event.target.value
            // Invalidate immediately, before the next effect runs, so stale results cannot flash.
            if (nextQuery.trim().toLowerCase() !== normalizedQuery) requestId.current += 1
            setSelection(null)
            setQuery(nextQuery)
            setActiveIndex(-1)
          }}
          onKeyDown={handleKeyDown}
        />
        {loading && <span className="loading-indicator" aria-label="Loading suggestions" />}
      </div>
      <div className="autocomplete-results">
        {suggestions.length > 0 && (
          <ul id="people-suggestions" className="suggestion-list" role="listbox">
            {suggestions.map((person, index) => (
              <li key={person.id} role="presentation">
                <button
                  id={`person-${person.id}`}
                  type="button"
                  role="option"
                  aria-selected={activeIndex === index}
                  className="suggestion-option"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => chooseSuggestion(person)}
                >
                  <span className="person-avatar" aria-hidden="true">
                    {person.name.split(' ').map((part) => part[0]).join('')}
                  </span>
                  <span className="person-copy">
                    <span>{person.name}</span>
                    <small>{person.role}</small>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
        {!loading && normalizedQuery && !selection && !suggestions.length && !error && (
          <p className="autocomplete-message">No matches found.</p>
        )}
        {error && <p className="autocomplete-message error-message" role="alert">{error}</p>}
      </div>
      <p className="demo-footnote">Suggestions are debounced and cached per search.</p>
    </div>
  )
}

export default Autocomplete