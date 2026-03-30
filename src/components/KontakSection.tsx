import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function KontakSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="kontak" className="py-20 md:py-28">
      <div className="container" ref={ref}>
        <div className="text-center mb-14">
          <span className="inline-block bg-primary/10 text-primary font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            📍 Kontak
          </span>
          <h2 className="font-poppins font-bold text-3xl md:text-4xl text-foreground mb-3">
            Hubungi Kami
          </h2>
        </div>

        <div className={`grid md:grid-cols-2 gap-8 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          {/* Info */}
          <div className="space-y-6">
            {[
              { icon: MapPin, label: "Alamat Kantor", value: "Jakarta, Indonesia" },
              { icon: Phone, label: "Telepon", value: "(021) 7292111 / 0815 3836 107" },
              { icon: Mail, label: "Email", value: "Buanakenacanatour@gmail.com" },
              { icon: Clock, label: "Jam Operasional", value: "Senin - Sabtu, 09:00 - 18:00 WIB" },
            ].map((c, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <c.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">{c.label}</div>
                  <div className="text-muted-foreground text-sm">{c.value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-lg border border-border h-72 md:h-auto">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.119158286941!2d106.7808857!3d-6.2480252!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f11a94db5e2f%3A0xe5cef5af01282d88!2sBuana%20Kencana%20Tours%20%26%20Travel!5e0!3m2!1sen!2sid!4v1774802179981!5m2!1sen!2sid" 
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 288 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi Buana Kencana"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
