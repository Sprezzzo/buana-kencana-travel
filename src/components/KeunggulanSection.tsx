import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Shield, DollarSign, Heart, Users } from "lucide-react";

const items = [
  {
    icon: Shield,
    title: "Terpercaya & Berpengalaman",
    desc: "Lebih dari 10 tahun melayani ribuan wisatawan domestik dan internasional.",
  },
  {
    icon: DollarSign,
    title: "Harga Transparan",
    desc: "Tanpa biaya tersembunyi. Harga yang Anda lihat adalah harga yang Anda bayar.",
  },
  {
    icon: Heart,
    title: "Aman & Nyaman",
    desc: "Armada transportasi terjamin, akomodasi terbaik, dan asuransi perjalanan.",
  },
  {
    icon: Users,
    title: "Tim Profesional & Ramah",
    desc: "Guide berpengalaman, customer service responsif 24/7 via WhatsApp.",
  },
];

export default function KeunggulanSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-20 md:py-28">
      <div className="container" ref={ref}>
        <div className="text-center mb-14">
          <span className="inline-block bg-primary/10 text-primary font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            🏆 Keunggulan
          </span>
          <h2 className="font-poppins font-bold text-3xl md:text-4xl text-foreground mb-3">
            Mengapa Pilih Kami?
          </h2>
        </div>

        <div className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-6 ${isVisible ? "" : "opacity-0"}`}>
          {items.map((item, i) => (
            <div
              key={i}
              className={`text-center p-6 rounded-2xl bg-card border border-border shadow-sm hover:shadow-md transition-all hover:-translate-y-1 ${
                isVisible ? "animate-fade-in-up" : ""
              }`}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center">
                <item.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-poppins font-semibold text-foreground mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
