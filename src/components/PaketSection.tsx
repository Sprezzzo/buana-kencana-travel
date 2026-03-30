import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { MapPin, Calendar, Users, ArrowRight } from "lucide-react";

const WA_LINK = "https://wa.me/6281538361071?text=Halo%20Buana%20Kencana,%20saya%20ingin%20booking%20paket%20";

const paketList = [
  {
    title: "3 Countries — Singapore, Malaysia & Thailand",
    img: "https://images.unsplash.com/photo-1565967511849-76a60a516170?w=800&q=75",
    duration: "7D6N",
    type: "Open Trip",
    price: "Rp 8.500.000",
    badge: "Best Seller",
    pax: "Min 15 pax",
    features: ["Tiket Pesawat PP", "Hotel Bintang 3-4", "Guide Profesional", "Makan 3x/hari"],
    link: "https://drive.google.com/drive/folders/1qHdJGxUUOJIySMZePDTROHYjoHCuJ9GK",
  },
  {
    title: "Australia",
    img: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=800&q=75",
    duration: "7D5N",
    type: "Open Trip",
    price: "Rp 15.900.000",
    badge: "Premium",
    pax: "Per pax",
    features: ["Tiket Pesawat PP", "Hotel Bintang 4", "City Tour Lengkap", "Travel Insurance"],
    link: "https://drive.google.com/drive/folders/1I66oNWbPhXy3V8rGQKahGo8YlR8ucPCB",
  },
  {
    title: "China",
    img: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800&q=75",
    duration: "9D7N",
    type: "Open Trip",
    price: "Rp 7.999.000",
    badge: "Free Glass Bridge",
    pax: "Per pax",
    features: ["Tiket Pesawat PP", "Hotel Bintang 4", "Guide Bahasa Indonesia", "Free Excursion"],
    link: "https://drive.google.com/drive/folders/144hb7iJdcqzq980r-XAQkOjcAW3hz7vi",
  },
  {
    title: "Hongkong, Shenzhen, Zhuhai & Macau",
    img: "https://images.unsplash.com/photo-1536599018102-9f803c140fc1?w=800&q=75",
    duration: "6D4N",
    type: "Open Trip",
    price: "Rp 9.800.000",
    badge: "Promo",
    pax: "Per pax",
    features: ["Tiket Pesawat PP", "Hotel Bintang 4", "Makan 3x/hari", "City Tour Lengkap"],
    link: "https://drive.google.com/drive/folders/1BnTiwFYFPSETRtzVZhu2ch1Huo0lcy1M",
  },
  {
    title: "Jepang",
    img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=75",
    duration: "7D5N",
    type: "Open Trip",
    price: "Rp 14.500.000",
    badge: "Best Seller",
    pax: "Per pax",
    features: ["Tiket Pesawat PP", "Hotel Bintang 4", "JR Pass Included", "Guide Profesional"],
    link: "https://drive.google.com/drive/folders/11XZAd_2HjMfe0dKwGnPSJUCQVJpEC1iH",
  },
  {
    title: "Korea Selatan",
    img: "https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=800&q=75",
    duration: "7D6N",
    type: "Open Trip",
    price: "Rp 9.300.000",
    badge: "Promo",
    pax: "All In",
    features: ["Free Visa Group", "Travel Insurance", "Trinity Airways", "Itinerary Lengkap"],
    link: "https://drive.google.com/drive/folders/1Apj72-Iv_7aiA0iMwV7X_i8DqMz1YW_u",
  },
  {
    title: "Thailand",
    img: "https://images.unsplash.com/photo-1528181304800-259b08848526?w=800&q=75",
    duration: "5D4N",
    type: "Open Trip",
    price: "Rp 6.500.000",
    badge: null,
    pax: "Per pax",
    features: ["Tiket Pesawat PP", "Hotel Bintang 3-4", "Makan 3x/hari", "City Tour Bangkok"],
    link: "https://drive.google.com/drive/folders/18J09K5L-OMojacsSOa-IGmBhpxp_iS0b",
  },
  {
    title: "Wonderful Hanoi & Fansipan",
    img: "https://images.unsplash.com/photo-1528164344705-47542687000d?w=800&q=75",
    duration: "6D4N",
    type: "Open Trip",
    price: "Rp 11.780.000",
    badge: "Best Seller",
    pax: "Min 15 pax",
    features: ["Tiket Pesawat PP", "Hotel Bintang 3-4", "Guide Profesional", "Makan 3x/hari"],
    link: "https://drive.google.com/drive/folders/1dPdjTeksGcI3VY1r9P2h4Db1zoZUGHAP",
  },
];

function BadgeColor(badge: string) {
  if (badge === "Best Seller") return "bg-secondary text-secondary-foreground";
  if (badge === "Promo" || badge === "Crazy Sale") return "bg-destructive text-destructive-foreground";
  if (badge === "Honeymoon") return "bg-pink-500 text-white";
  return "bg-primary text-primary-foreground";
}

export default function PaketSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="paket" className="py-20 md:py-28 bg-muted/50">
      <div className="container" ref={ref}>
        <div className="text-center mb-14">
          <span className="inline-block bg-primary/10 text-primary font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            ✈️ Penawaran Spesial
          </span>
          <h2 className="font-poppins font-bold text-3xl md:text-4xl text-foreground mb-3">
            Paket Trip Kami
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Pilihan paket wisata domestik & internasional dengan harga terbaik. Open Trip maupun Private Trip tersedia.
          </p>
        </div>

        <div className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-6 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          {paketList.map((p, i) => (
            <div
              key={i}
              className="group bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-border"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                {p.badge && (
                  <span className={`absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full ${BadgeColor(p.badge)}`}>
                    {p.badge}
                  </span>
                )}
                <span className="absolute top-3 right-3 bg-card/90 backdrop-blur-sm text-foreground text-xs font-semibold px-3 py-1 rounded-full">
                  {p.type}
                </span>
                <div className="absolute bottom-3 left-3 flex items-center gap-3 text-white text-xs">
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{p.duration}</span>
                  <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{p.pax}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-poppins font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                  {p.title}
                </h3>
                <ul className="space-y-1 mb-4">
                  {p.features.map((f, j) => (
                    <li key={j} className="text-muted-foreground text-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between pt-3 border-t border-border gap-3">
                  <div className="min-w-0">
                    <span className="text-xs text-muted-foreground">Mulai dari</span>
                    <div className="font-poppins font-bold text-base text-primary whitespace-nowrap">{p.price}</div>
                  </div>
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                  >
                    Learn More <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
