import { Instagram, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background/80 py-12">
      <div className="container">
        <div className="grid sm:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-poppins font-bold text-xl text-background mb-3">
              Buana<span className="text-gold">Kencana</span>
            </h3>
            <p className="text-sm leading-relaxed">
              Travel agency profesional & terpercaya. Open Trip, Private Trip, domestik & internasional.
            </p>
          </div>
          <div>
            <h4 className="font-poppins font-semibold text-background mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {["Home", "Paket", "Galeri", "Testimoni", "Tentang", "Kontak"].map((l) => (
                <li key={l}>
                  <a href={`#${l.toLowerCase()}`} className="hover:text-gold transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-poppins font-semibold text-background mb-3">Ikuti Kami</h4>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/buanakencana"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/6281538361071"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-accent transition-colors"
              >
                <Phone className="w-5 h-5" />
              </a>
              <a
                href="mailto:Buanakenacanatour@gmail.com"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-secondary transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-background/10 pt-6 text-center text-sm">
          © {new Date().getFullYear()} Buana Kencana Tours and Travel. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
