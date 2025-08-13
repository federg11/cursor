import { useEffect, useRef, useState } from 'react'

const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

export default function Carousel({ items, autoPlay = true, autoPlayMs = 4000 }) {
  const containerRef = useRef(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const dragStartXRef = useRef(0)
  const dragDeltaXRef = useRef(0)
  const autoPlayRef = useRef(null)

  const slideCount = items?.length ?? 0

  const scrollToIndex = (index) => {
    if (!containerRef.current) return
    const clamped = clamp(index, 0, slideCount - 1)
    const container = containerRef.current
    const slide = container.children[clamped]
    if (slide) {
      slide.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' })
    }
    setCurrentIndex(clamped)
  }

  const previous = () => scrollToIndex(currentIndex - 1)
  const next = () => scrollToIndex(currentIndex + 1)

  useEffect(() => {
    if (!autoPlay || slideCount <= 1) return
    autoPlayRef.current && clearInterval(autoPlayRef.current)
    autoPlayRef.current = setInterval(() => {
      setCurrentIndex((prev) => {
        const nextIndex = prev + 1 >= slideCount ? 0 : prev + 1
        scrollToIndex(nextIndex)
        return nextIndex
      })
    }, autoPlayMs)
    return () => autoPlayRef.current && clearInterval(autoPlayRef.current)
  }, [autoPlay, autoPlayMs, slideCount])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') previous()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [currentIndex, slideCount])

  const onPointerDown = (e) => {
    setIsDragging(true)
    dragStartXRef.current = e.clientX ?? e.touches?.[0]?.clientX ?? 0
    dragDeltaXRef.current = 0
  }

  const onPointerMove = (e) => {
    if (!isDragging) return
    const x = e.clientX ?? e.touches?.[0]?.clientX ?? 0
    dragDeltaXRef.current = x - dragStartXRef.current
  }

  const onPointerUp = () => {
    if (!isDragging) return
    setIsDragging(false)
    const threshold = 50
    if (dragDeltaXRef.current > threshold) previous()
    else if (dragDeltaXRef.current < -threshold) next()
    dragDeltaXRef.current = 0
  }

  return (
    <div className="w-full">
      <div className="relative">
        <div
          ref={containerRef}
          className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          onMouseDown={onPointerDown}
          onMouseMove={onPointerMove}
          onMouseUp={onPointerUp}
          onMouseLeave={onPointerUp}
          onTouchStart={onPointerDown}
          onTouchMove={onPointerMove}
          onTouchEnd={onPointerUp}
        >
          {items?.map((item, idx) => (
            <div
              key={idx}
              className="snap-start shrink-0 w-[85%] sm:w-[60%] md:w-[45%] lg:w-[33%] xl:w-[25%]"
              aria-roledescription="slide"
              aria-label={`${idx + 1} de ${slideCount}`}
            >
              <div className="bg-white dark:bg-neutral-900 rounded-xl shadow-sm ring-1 ring-black/10 overflow-hidden">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt ?? item.subtitle ?? `Slide ${idx + 1}`}
                    className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-3">
                  <p className="text-sm sm:text-base font-medium text-neutral-800 dark:text-neutral-200 line-clamp-2">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-0 grid grid-cols-2">
          <div className="pointer-events-auto flex items-center">
            <button
              onClick={previous}
              aria-label="Anterior"
              className="ml-2 sm:ml-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/80 dark:bg-neutral-900/80 text-neutral-900 dark:text-neutral-100 shadow ring-1 ring-black/10 hover:bg-white dark:hover:bg-neutral-900 transition"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path fillRule="evenodd" d="M15.78 4.22a.75.75 0 0 1 0 1.06L9.06 12l6.72 6.72a.75.75 0 1 1-1.06 1.06l-7.25-7.25a.75.75 0 0 1 0-1.06l7.25-7.25a.75.75 0 0 1 1.06 0Z" clipRule="evenodd"/></svg>
            </button>
          </div>
          <div className="pointer-events-auto flex items-center justify-end">
            <button
              onClick={next}
              aria-label="Siguiente"
              className="mr-2 sm:mr-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/80 dark:bg-neutral-900/80 text-neutral-900 dark:text-neutral-100 shadow ring-1 ring-black/10 hover:bg-white dark:hover:bg-neutral-900 transition"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path fillRule="evenodd" d="M8.22 19.78a.75.75 0 0 1 0-1.06L14.94 12 8.22 5.28a.75.75 0 1 1 1.06-1.06l7.25 7.25a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0Z" clipRule="evenodd"/></svg>
            </button>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-center gap-1.5">
          {Array.from({ length: slideCount }).map((_, i) => (
            <button
              key={i}
              onClick={() => scrollToIndex(i)}
              aria-label={`Ir al slide ${i + 1}`}
              className={
                'h-2.5 w-2.5 rounded-full transition-all ' +
                (i === currentIndex ? 'bg-neutral-900 dark:bg-neutral-100 w-6' : 'bg-neutral-300 dark:bg-neutral-700')
              }
            />
          ))}
        </div>
      </div>
    </div>
  )
}