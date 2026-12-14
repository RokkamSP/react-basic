import { useState } from 'react'
import Autocomplete from './components/autocomplete'
import Carousel from './components/carousel'
import FileTree from './components/file-tree'
import Kanban from './components/kanban'
import Overlays from './components/overlays'
import RatingGame from './components/rating-game'
import TabsAccordion from './components/tabs-accordion'
import './style.css'

const challenges = [
  { id: 'autocomplete', number: '01', title: 'Autocomplete / Typeahead', area: 'Search & async', component: Autocomplete },
  { id: 'carousel', number: '02', title: 'Image Carousel / Slider', area: 'Interaction', component: Carousel },
  { id: 'tabs-accordion', number: '03', title: 'Tabs & Accordion', area: 'Accessibility', component: TabsAccordion },
  { id: 'kanban', number: '04', title: 'Todo List / Kanban', area: 'State & CRUD', component: Kanban },
  { id: 'file-tree', number: '05', title: 'Nested Folder / File Tree', area: 'Recursive UI', component: FileTree },
  { id: 'overlays', number: '06', title: 'Modal / Popover', area: 'Focus management', component: Overlays },
  { id: 'rating-game', number: '07', title: 'Star Rating / Tic-tac-toe', area: 'State & logic', component: RatingGame },
]

function App() {
  const [activeId, setActiveId] = useState(challenges[0].id)
  const activeChallenge = challenges.find((challenge) => challenge.id === activeId)
  const ActiveComponent = activeChallenge.component

  return (
    <main className="practice-page component-workspace">
      <header className="practice-header">
        <a className="home-link" href="/" aria-label="Back to workspaces">
          <span aria-hidden="true">&larr;</span> Workspaces
        </a>
        <span className="route-label"><span /> React interview lab</span>
      </header>

      <div className="component-layout">
        <aside className="challenge-sidebar">
          <p className="eyebrow">React-based</p>
          <h1>UI components</h1>
          <nav className="challenge-nav" aria-label="Interview components">
            {challenges.map((challenge) => (
              <button
                key={challenge.id}
                type="button"
                className={challenge.id === activeId ? 'selected' : ''}
                aria-pressed={challenge.id === activeId}
                onClick={() => setActiveId(challenge.id)}
              >
                <span className="nav-number">{challenge.number}</span>
                <span className="nav-title">{challenge.title}</span>
              </button>
            ))}
          </nav>
        </aside>

        <section className="component-stage" aria-labelledby="active-challenge-title">
          <header className="stage-heading">
            <div>
              <p className="eyebrow">Challenge {activeChallenge.number} / 07</p>
              <h2 id="active-challenge-title">{activeChallenge.title}</h2>
            </div>
            <span className="stage-category">{activeChallenge.area}</span>
          </header>
          <div className={`challenge-canvas canvas-${activeChallenge.id}`}>
            <ActiveComponent />
          </div>
        </section>
      </div>
    </main>
  )
}

export default App