import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

type ImageGalleryProps = {
  images: string[]
  alt: string
}

export default function ImageGallery({ images, alt }: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  const goTo = (index: number) => {
    setActiveIndex((index + images.length) % images.length)
  }

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-lg bg-surface-light aspect-[4/3]">
        <img
          src={images[activeIndex]}
          alt={`${alt} — image ${activeIndex + 1}`}
          className="w-full h-full object-cover transition-opacity duration-300"
        />

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-dark-navy/70 text-text-inverse flex items-center justify-center hover:bg-dark-navy transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-dark-navy/70 text-text-inverse flex items-center justify-center hover:bg-dark-navy transition-colors"
              aria-label="Next image"
            >
              <ChevronRight size={22} />
            </button>
            <span className="absolute bottom-3 right-3 bg-dark-navy/70 text-text-inverse text-xs font-lato px-3 py-1 rounded-full">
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
  )
}
