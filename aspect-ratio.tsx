"use client"

import Image from "next/image"

interface ImageCardProps {
  src: string
  alt: string
  caption: string
  link: string
}

export function ImageCard({ src, alt, caption, link }: ImageCardProps) {
  const handleClick = () => {
    window.open(link, "_blank", "noopener,noreferrer")
  }

  return (
    <button
      onClick={handleClick}
      className="group relative w-full overflow-hidden rounded-2xl bg-card/60 backdrop-blur-md border border-border/50 shadow-lg transition-all duration-500 hover:scale-[1.03] hover:shadow-2xl hover:shadow-primary/20 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background cursor-pointer"
    >
      <div className="aspect-[4/5] relative overflow-hidden">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
        <p className="text-primary-foreground text-sm font-medium text-center">
          {caption}
        </p>
      </div>
      <div className="absolute inset-0 rounded-2xl ring-2 ring-primary/0 group-hover:ring-primary/30 transition-all duration-500" />
    </button>
  )
}
