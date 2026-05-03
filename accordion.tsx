import { FloatingHearts } from "@/components/floating-hearts"
import { ImageCard } from "@/components/image-card"
import { Heart } from "lucide-react"

const memories = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=600&h=750&fit=crop",
    alt: "Romantik an",
    caption: "İlk buluşmamız",
    link: "https://wa.me/905551234567",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=600&h=750&fit=crop",
    alt: "Birlikte yürüyüş",
    caption: "Sahilde el ele",
    link: "https://t.me/username",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=600&h=750&fit=crop",
    alt: "Gülümseyen çift",
    caption: "En mutlu anımız",
    link: "https://wa.me/905551234567",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?w=600&h=750&fit=crop",
    alt: "Günbatımı",
    caption: "Gün batımında",
    link: "https://t.me/username",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600&h=750&fit=crop",
    alt: "Kahve molası",
    caption: "Beraber kahve",
    link: "https://wa.me/905551234567",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1460978812857-470ed1c77af0?w=600&h=750&fit=crop",
    alt: "Dans anı",
    caption: "Seninle dans",
    link: "https://t.me/username",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen relative">
      <FloatingHearts />
      
      {/* Hero Section */}
      <header className="relative z-10 pt-16 pb-12 md:pt-24 md:pb-16">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center gap-2 mb-6 animate-pulse">
            <Heart className="w-6 h-6 text-primary fill-primary" />
            <Heart className="w-8 h-8 text-primary fill-primary" />
            <Heart className="w-6 h-6 text-primary fill-primary" />
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 tracking-tight text-balance">
            Sevgilim ve Ben
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
            Her anımız bir hikaye, her bakışımız bir şiir...
            <br className="hidden md:block" />
            Seninle geçen her an, kalbimde sonsuza dek yaşayacak.
          </p>
          
          <div className="mt-8 flex items-center justify-center gap-2">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-border" />
            <Heart className="w-4 h-4 text-primary/50 fill-primary/50" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-border" />
          </div>
        </div>
      </header>

      {/* Gallery Section */}
      <main className="relative z-10 pb-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {memories.map((memory, index) => (
              <div
                key={memory.id}
                className="animate-fade-in"
                style={{
                  animationDelay: `${index * 100}ms`,
                  animationFillMode: "backwards",
                }}
              >
                <ImageCard
                  src={memory.src}
                  alt={memory.alt}
                  caption={memory.caption}
                  link={memory.link}
                />
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-12 border-t border-border/50">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center gap-1 mb-4">
            <Heart className="w-5 h-5 text-primary fill-primary animate-pulse" />
          </div>
          <p className="text-muted-foreground text-sm md:text-base max-w-md mx-auto text-pretty">
            Seni seviyorum, bugün, yarın ve sonsuza dek...
          </p>
          <p className="text-muted-foreground/60 text-xs mt-4">
            Bizim küçük dünyamız
          </p>
        </div>
      </footer>

      {/* Background gradient overlay */}
      <div className="fixed inset-0 bg-gradient-to-b from-primary/5 via-transparent to-accent/10 pointer-events-none z-0" />
    </div>
  )
}
