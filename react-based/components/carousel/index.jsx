import { useEffect, useRef, useState } from 'react'
import './style.css'

const slides = [
  {
    src: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=85',
    alt: 'Mountain lake reflecting a range of alpine peaks',
    title: 'Quiet water, high country',
    location: 'Dolomites, Italy',
  },
  {
    src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=85',
    alt: 'Sunlit landscape with distant mountains',
    title: 'The long way around',
    location: 'Highlands, Scotland',
  },
  {
    src: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1400&q=85',
    alt: 'Open road winding toward a mountain range',
    title: 'A road into the blue',
    location: 'Pacific Northwest',
  },
]

function Carousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const pointerStart = useRef(null)

  useEffect(() => {
    if (paused) return undefined

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % slides.length)
    }, 5000)

    return () => window.clearInterval(intervalId)
  }, [paused])

  function goTo(index) {
    setActiveIndex((index + slides.length) % slides.length)
  }

  function handlePointerUp(event) {
    if (pointerStart.current === null) return
    const distance = event.clientX - pointerStart.current
    if (Math.abs(distance) > 45) goTo(activeIndex + (distance < 0 ? 1 : -1))
    pointerStart.current = null
  }

  return (
    <section
      className="carousel-demo"
      aria-label="Image carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
      }}
    >
      <div
        className="carousel-viewport"
        onPointerDown={(event) => { pointerStart.current = event.clientX }}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => { pointerStart.current = null }}
      >
        <div className="carousel-track" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
          {slides.map((slide, index) => (
            <figure className="carousel-slide" key={slide.src} aria-hidden={activeIndex !== index}>
              <img src={slide.src} alt={slide.alt} loading={index === activeIndex ? 'eager' : 'lazy'} />
              <figcaption className="carousel-caption">
                <span>{slide.location}</span>
                <strong>{slide.title}</strong>
              </figcaption>
            </figure>
          ))}
        </div>
        <button className="carousel-arrow previous" type="button" aria-label="Previous image" onClick={() => goTo(activeIndex - 1)}>
          &larr;
        </button>
        <button className="carousel-arrow next" type="button" aria-label="Next image" onClick={() => goTo(activeIndex + 1)}>
          &rarr;
        </button>
      </div>
      <div className="carousel-controls">
        <span className="carousel-count">{String(activeIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span>
        <div className="carousel-dots" role="group" aria-label="Choose an image">
          {slides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`Show image ${index + 1}`}
              aria-current={activeIndex === index ? 'true' : undefined}
              className={activeIndex === index ? 'active' : ''}
              onClick={() => goTo(index)}
            />
          ))}
        </div>
        <span className="carousel-autoplay">{paused ? 'PAUSED' : 'AUTOPLAY'}</span>
      </div>
    </section>
  )
}

export default Carousel