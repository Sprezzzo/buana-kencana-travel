import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rina Susanti",
    city: "Jakarta",
    text: "Trip ke Vietnam sangat memuaskan! Semua terorganisir dengan baik, guide ramah, dan hotel bersih. Pasti booking lagi!",
    rating: 5,
  },
  {
    name: "Budi Prasetyo",
    city: "Surabaya",
    text: "Paket Korea 7 hari benar-benar worth it. Semua tempat wisata terjangkau, makanan enak, dan harganya paling murah dibanding agen lain.",
    rating: 5,
  },
  {
    name: "Maya Putri",
    city: "Bandung",
    text: "Private trip Bali buat honeymoon kami sempurna! Itinerary custom, driver ramah, dan hotel yang dipilihkan keren banget. Highly recommended!",
    rating: 5,
  },
  {
    name: "Ahmad Fauzi",
    city: "Bekasi",
    text: "Sudah 3x ikut open trip bareng Buana Kencana. Pelayanan konsisten bagus, harga transparan, dan selalu on time.",
    rating: 5,
  },
];

export default function TestimoniSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="testimoni" className="py-20 md:py-28 bg-muted/50">
      <div className="container" ref={ref}>
        <div className="text-center mb-14">
          <span className="inline-block bg-accent/10 text-accent font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            ⭐ Testimoni
          </span>
          <h2 className="font-poppins font-bold text-3xl md:text-4xl text-foreground mb-3">
            Kata Mereka
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Kepuasan pelanggan adalah prioritas utama kami.
          </p>
        </div>

        <div className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-6 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-card rounded-2xl p-6 shadow-md border border-border hover:shadow-lg transition-shadow"
            >
              <Quote className="w-8 h-8 text-primary/20 mb-3" />
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">"{t.text}"</p>
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-poppins font-bold text-primary">
                  {t.name[0]}
                </div>
                <div>
                  <div className="font-semibold text-sm text-foreground">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.city}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
