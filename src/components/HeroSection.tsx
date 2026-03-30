import { useEffect, useState } from "react";
import { MapPin, ArrowRight } from "lucide-react";

const slides = [
  {
    url: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1920&q=80",
    location: "Bali, Indonesia",
  },
  {
    url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80",
    location: "Korea Selatan",
  },
  {
    url: "https://images.unsplash.com/photo-1528164344705-47542687000d?w=1920&q=80",
    location: "Vietnam",
  },
  {
    url: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1920&q=80",
    location: "Jepang",
  },
];

const WA_LINK = "https://wa.me/6281538361071?text=Halo%20Buana%20Kencana,%20saya%20ingin%20tanya%20paket%20travel";

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((p) => (p + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative h-screen min-h-[600px] overflow-hidden">
      {/* Background slides */}
      {slides.map((s, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={s.url}
            alt={s.location}
            className="w-full h-full object-cover"
            loading={i === 0 ? "eager" : "lazy"}
          />
        </div>
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[hsl(var(--hero-overlay)/0.6)] via-[hsl(var(--hero-overlay)/0.4)] to-[hsl(var(--hero-overlay)/0.8)]" />

      {/* Content */}
      <div className="relative z-10 container h-full flex flex-col justify-center pt-20">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm border border-primary-foreground/20 rounded-full px-4 py-1.5 mb-6 animate-fade-in">
            <MapPin className="w-4 h-4 text-gold" />
            <span className="text-primary-foreground/90 text-sm font-medium">
              Buana Kencana Tours and Travel
            </span>
          </div>

          <h1 className="font-poppins font-extrabold text-4xl md:text-6xl lg:text-7xl text-primary-foreground leading-tight mb-4 animate-fade-in-up">
            Liburan Impian{" "}
            <span className="text-gold italic">Tanpa Ribet</span>
          </h1>

          <p className="text-primary-foreground/80 text-lg md:text-xl max-w-lg mb-8 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Private trip, open trip, domestik & internasional. Harga terjangkau & terpercaya sejak lama.
          </p>

          <div className="flex flex-wrap gap-4 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <a
              href="#paket"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3.5 rounded-full font-semibold text-base hover:opacity-90 transition-opacity shadow-lg"
            >
              Lihat Paket
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-7 py-3.5 rounded-full font-semibold text-base hover:opacity-90 transition-opacity shadow-lg"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat WhatsApp
            </a>
          </div>
        </div>

        {/* Stats bar */}
        <div className="absolute bottom-8 left-0 right-0">
          <div className="container">
            <div className="flex flex-wrap gap-8 md:gap-16 animate-fade-in" style={{ animationDelay: "0.6s" }}>
              {[
                { val: "500+", label: "Trip Sukses" },
                { val: "2000+", label: "Happy Traveler" },
                { val: "10+", label: "Tahun Pengalaman" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="font-poppins font-bold text-2xl md:text-3xl text-gold">{s.val}</div>
                  <div className="text-primary-foreground/60 text-sm">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Slide indicators */}
        <div className="absolute bottom-8 right-8 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                i === current ? "bg-gold w-8" : "bg-primary-foreground/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
