import { useRef, useState } from 'react'
import './style.css'

const tabs = [
  { id: 'structure', label: 'Structure', title: 'State the shape', detail: 'Start by identifying the component boundaries, data shape, and the states the interface can enter.' },
  { id: 'behavior', label: 'Behavior', title: 'Trace each action', detail: 'Connect each user action to one predictable state transition, including empty and edge cases.' },
  { id: 'accessibility', label: 'Accessibility', title: 'Keep it operable', detail: 'Use semantic controls, visible focus, and keyboard behavior that follows the widget pattern.' },
]

const accordionItems = [
  { id: 'clarify', title: 'Clarify the contract', detail: 'Confirm inputs, expected output, empty states, validation, and any limits before choosing an implementation.' },
  { id: 'model', title: 'Model state first', detail: 'Keep the state minimal and derive display values from it. Avoid duplicating values that can be calculated.' },
  { id: 'verify', title: 'Verify the edges', detail: 'Try keyboard use, repeated actions, boundary values, and a narrow viewport before calling the component complete.' },
]

function TabsAccordion() {
  const [selectedTab, setSelectedTab] = useState(0)
  const [openItem, setOpenItem] = useState(null)
  const tabListRef = useRef(null)
  const accordionRef = useRef(null)

  function handleTabKeyDown(event) {
    const lastIndex = tabs.length - 1
    let nextIndex = selectedTab

    if (event.key === 'ArrowRight') nextIndex = selectedTab === lastIndex ? 0 : selectedTab + 1
    if (event.key === 'ArrowLeft') nextIndex = selectedTab === 0 ? lastIndex : selectedTab - 1
    if (event.key === 'Home') nextIndex = 0
    if (event.key === 'End') nextIndex = lastIndex

    if (nextIndex !== selectedTab) {
      event.preventDefault()
      setSelectedTab(nextIndex)
      tabListRef.current?.querySelectorAll('[role="tab"]')[nextIndex]?.focus()
    }
  }

  function handleAccordionKeyDown(event) {
    const button = event.target.closest('[data-accordion-index]')
    if (!button) return

    const buttons = [...accordionRef.current.querySelectorAll('[data-accordion-index]')]
    const currentIndex = Number(button.dataset.accordionIndex)
    let nextIndex = currentIndex

    if (event.key === 'ArrowDown') nextIndex = (currentIndex + 1) % buttons.length
    if (event.key === 'ArrowUp') nextIndex = (currentIndex - 1 + buttons.length) % buttons.length
    if (event.key === 'Home') nextIndex = 0
    if (event.key === 'End') nextIndex = buttons.length - 1

    if (nextIndex !== currentIndex) {
      event.preventDefault()
      buttons[nextIndex].focus()
    }
  }

  return (
    <div className="tabs-accordion-demo">
      <section className="widget-section" aria-labelledby="tabs-title">
        <div className="widget-title-row">
          <div>
            <p className="widget-kicker">Single selection</p>
            <h3 id="tabs-title">Tabs</h3>
          </div>
          <span className="widget-index">01</span>
        </div>
        <div className="demo-tabs" ref={tabListRef} role="tablist" aria-label="Interview approach" onKeyDown={handleTabKeyDown}>
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={selectedTab === index}
              aria-controls={`panel-${tab.id}`}
              tabIndex={selectedTab === index ? 0 : -1}
              onClick={() => setSelectedTab(index)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        {tabs.map((tab, index) => (
          <div
            key={tab.id}
            id={`panel-${tab.id}`}
            className="demo-tab-panel"
            role="tabpanel"
            aria-labelledby={`tab-${tab.id}`}
            hidden={selectedTab !== index}
            tabIndex={0}
          >
            <h4>{tab.title}</h4>
            <p>{tab.detail}</p>
          </div>
        ))}
      </section>

      <section className="widget-section accordion-section" aria-labelledby="accordion-title">
        <div className="widget-title-row">
          <div>
            <p className="widget-kicker">Independent expansion</p>
            <h3 id="accordion-title">Accordion</h3>
          </div>
          <span className="widget-index">02</span>
        </div>
        <div className="demo-accordion" ref={accordionRef} onKeyDown={handleAccordionKeyDown}>
          {accordionItems.map((item, index) => {
            const expanded = openItem === item.id

            return (
              <section className="accordion-item" key={item.id}>
                <h4>
                  <button
                    id={`accordion-button-${item.id}`}
                    type="button"
                    data-accordion-index={index}
                    aria-expanded={expanded}
                    aria-controls={`accordion-panel-${item.id}`}
                    onClick={() => setOpenItem(expanded ? null : item.id)}
                  >
                    <span>{item.title}</span>
                    <span className="accordion-mark" aria-hidden="true">{expanded ? '−' : '+'}</span>
                  </button>
                </h4>
                <div
                  id={`accordion-panel-${item.id}`}
                  className="accordion-panel"
                  aria-labelledby={`accordion-button-${item.id}`}
                  hidden={!expanded}
                >
                  <p>{item.detail}</p>
                </div>
              </section>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default TabsAccordion