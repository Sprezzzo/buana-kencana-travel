import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { MapPin } from "lucide-react";

const gallery = [
  { url: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80", loc: "Bali" },
  { url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80", loc: "Korea" },
  { url: "https://images.unsplash.com/photo-1528164344705-47542687000d?w=600&q=80", loc: "Vietnam" },
  { url: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80", loc: "Jepang" },
  { url: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=600&q=80", loc: "Zhangjiajie" },
  { url: "https://images.unsplash.com/photo-1474181628-e28837a75820?w=600&q=80", loc: "Chongqing" },
  { url: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=600&q=80", loc: "Labuan Bajo" },
  { url: "https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=600&q=80", loc: "Bromo" },
  { url: "https://images.unsplash.com/photo-1504214208698-ea1916a2195a?w=600&q=80", loc: "Gili Trawangan" },
];

export default function GaleriSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="galeri" className="py-20 md:py-28">
      <div className="container" ref={ref}>
        <div className="text-center mb-14">
          <span className="inline-block bg-secondary/10 text-secondary font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            📸 Momen Indah
          </span>
          <h2 className="font-poppins font-bold text-3xl md:text-4xl text-foreground mb-3">
            Galeri Perjalanan
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Kumpulan momen tak terlupakan dari perjalanan seru tamu-tamu kami.
          </p>
        </div>

        <div className={`grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          {gallery.map((g, i) => (
            <div
              key={i}
              className="group relative aspect-square overflow-hidden rounded-xl cursor-pointer"
            >
              <img
                src={g.url}
                alt={g.loc}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100">
                <span className="flex items-center gap-1.5 text-white font-semibold text-sm">
                  <MapPin className="w-4 h-4" />
                  {g.loc}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
