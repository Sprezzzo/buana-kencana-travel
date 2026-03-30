import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { CheckCircle } from "lucide-react";

export default function TentangSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="tentang" className="py-20 md:py-28 bg-muted/50">
      <div className="container" ref={ref}>
        <div className={`grid md:grid-cols-2 gap-12 items-center ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          {/* Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80"
              alt="Tentang Buana Kencana"
              className="rounded-2xl shadow-xl w-full object-cover h-80 md:h-96"
              loading="lazy"
            />
            <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground font-poppins font-bold text-lg px-6 py-3 rounded-xl shadow-lg">
              10+ Tahun
            </div>
          </div>

          {/* Text */}
          <div>
            <span className="inline-block bg-secondary/10 text-secondary font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
              🌍 Tentang Kami
            </span>
            <h2 className="font-poppins font-bold text-3xl md:text-4xl text-foreground mb-4">
              Buana Kencana Tours & Travel
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Kami adalah travel agency profesional yang telah melayani ribuan wisatawan dengan dedikasi tinggi. 
              Dengan pengalaman lebih dari satu dekade, kami menyediakan paket wisata domestik dan internasional 
              yang dirancang khusus untuk memberikan pengalaman liburan terbaik.
            </p>
            <ul className="space-y-3">
              {[
                "Trip domestik & internasional lengkap",
                "Open Trip & Private Trip tersedia",
                "Customer service responsif via WhatsApp",
                "Harga kompetitif & tanpa biaya tersembunyi",
              ].map((t, i) => (
                <li key={i} className="flex items-center gap-3 text-foreground">
                  <CheckCircle className="w-5 h-5 text-accent shrink-0" />
                  <span className="text-sm">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
