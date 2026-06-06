import { useState, useEffect, useCallback } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'

type ImageGalleryProps = {
  images: string[]
  alt: string
}

export default function ImageGallery({ images, alt }: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex((index + images.length) % images.length)
    },
    [images.length],
  )

  const openFullscreen = useCallback(() => setIsFullscreen(true), [])
  const closeFullscreen = useCallback(() => setIsFullscreen(false), [])

  useEffect(() => {
    if (!isFullscreen) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeFullscreen()
      if (e.key === 'ArrowLeft') goTo(activeIndex - 1)
      if (e.key === 'ArrowRight') goTo(activeIndex + 1)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isFullscreen, activeIndex, goTo, closeFullscreen])

  return (
    <>
      <div className="space-y-4">
        <div className="relative overflow-hidden rounded-lg bg-surface-light aspect-[4/3]">
          <button
            type="button"
            onClick={openFullscreen}
            className="absolute inset-0 w-full h-full cursor-zoom-in group/main"
            aria-label="View image fullscreen"
          >
            <img
              src={images[activeIndex]}
              alt={`${alt} — image ${activeIndex + 1}`}
              className="w-full h-full object-cover transition-opacity duration-300"
            />
            <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-dark-navy/70 text-text-inverse flex items-center justify-center opacity-0 group-hover/main:opacity-100 transition-opacity pointer-events-none">
              <Maximize2 size={18} />
            </span>
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => goTo(activeIndex - 1)}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-dark-navy/70 text-text-inverse flex items-center justify-center hover:bg-dark-navy transition-colors z-10"
                aria-label="Previous image"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                onClick={() => goTo(activeIndex + 1)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-dark-navy/70 text-text-inverse flex items-center justify-center hover:bg-dark-navy transition-colors z-10"
                aria-label="Next image"
              >
                <ChevronRight size={22} />
              </button>
              <span className="absolute bottom-3 right-3 bg-dark-navy/70 text-text-inverse text-xs font-lato px-3 py-1 rounded-full z-10 pointer-events-none">
                {activeIndex + 1} / {images.length}
              </span>
            </>
          )}
        </div>

        {images.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-1">
            {images.map((src, index) => (
              <button
                key={src}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`flex-shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-md overflow-hidden border-2 transition-all duration-200 ${
                  index === activeIndex
                    ? 'border-orange-accent ring-2 ring-orange-accent/30'
                    : 'border-border-light opacity-70 hover:opacity-100'
                }`}
                aria-label={`View image ${index + 1}`}
                aria-current={index === activeIndex}
              >
                <img src={src} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {isFullscreen && (
        <div
          className="fixed inset-0 z-[100] bg-dark-navy/95 flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label={`${alt} image gallery`}
        >
          <div className="flex items-center justify-between px-4 py-3 shrink-0">
            <span className="text-text-inverse-muted text-sm font-lato">
              {activeIndex + 1} / {images.length}
            </span>
            <button
              type="button"
              onClick={closeFullscreen}
              className="w-10 h-10 rounded-full bg-glass text-text-inverse flex items-center justify-center hover:bg-glass-chip transition-colors"
              aria-label="Close fullscreen"
            >
              <X size={22} />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center px-4 pb-4 min-h-0">
            <img
              src={images[activeIndex]}
              alt={`${alt} — image ${activeIndex + 1}`}
              className="max-w-full max-h-full object-contain"
            />

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => goTo(activeIndex - 1)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-glass text-text-inverse flex items-center justify-center hover:bg-glass-chip transition-colors"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={28} />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(activeIndex + 1)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-glass text-text-inverse flex items-center justify-center hover:bg-glass-chip transition-colors"
                  aria-label="Next image"
                >
                  <ChevronRight size={28} />
                </button>
              </>
            )}
          </div>

          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto px-4 pb-4 justify-center shrink-0">
              {images.map((src, index) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`flex-shrink-0 w-16 h-16 rounded-md overflow-hidden border-2 transition-all duration-200 ${
                    index === activeIndex
                      ? 'border-orange-accent ring-2 ring-orange-accent/30'
                      : 'border-glass-border opacity-60 hover:opacity-100'
                  }`}
                  aria-label={`View image ${index + 1}`}
                  aria-current={index === activeIndex}
                >
                  <img src={src} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  )
}
