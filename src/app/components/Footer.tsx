import {
  Facebook,
  Instagram,
  Send,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import logoImage from "figma:asset/07e6d8806d96d549b3042510794da39ca8b27c8d.png";

interface FooterProps {
  onPrivacyClick?: () => void;
  onTermsClick?: () => void;
}

export function Footer({
  onPrivacyClick,
  onTermsClick,
}: FooterProps) {
  return (
    <footer className="bg-background border-t border-white/10">
      <div className="container mx-auto px-4 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-8 lg:mb-12">
          {/* Logo and description */}
          <div className="lg:col-span-1">
            <img
              src="https://i.postimg.cc/RZ4hfXqM/Component-2.png"
              alt="Avtolider"
              className="h-10 sm:h-12 mb-3 sm:mb-4"
            />
            <p className="text-muted-foreground text-xs sm:text-sm mb-4 sm:mb-6">
              Professional haydovchilik ta'limini oling.
              O'zbekistondagi ishonchli avtomaktab.
            </p>
            <div className="flex gap-2 sm:gap-3">
              <a
                href="#"
                className="w-9 h-9 sm:w-10 sm:h-10 bg-white/5 hover:bg-primary/20 border border-white/10 hover:border-primary/30 rounded-xl flex items-center justify-center transition-all group"
              >
                <Facebook className="w-4 h-4 sm:w-5 sm:h-5 dark:text-foreground text-primary group-hover:text-primary" />
              </a>
              <a
                href="#"
                className="w-9 h-9 sm:w-10 sm:h-10 bg-white/5 hover:bg-primary/20 border border-white/10 hover:border-primary/30 rounded-xl flex items-center justify-center transition-all group"
              >
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5 dark:text-foreground text-primary group-hover:text-primary" />
              </a>
              <a
                href="#"
                className="w-9 h-9 sm:w-10 sm:h-10 bg-white/5 hover:bg-primary/20 border border-white/10 hover:border-primary/30 rounded-xl flex items-center justify-center transition-all group"
              >
                <Send className="w-4 h-4 sm:w-5 sm:h-5 dark:text-foreground text-primary group-hover:text-primary" />
              </a>
              <a
                href="#"
                className="w-9 h-9 sm:w-10 sm:h-10 bg-white/5 hover:bg-primary/20 border border-white/10 hover:border-primary/30 rounded-xl flex items-center justify-center transition-all group"
              >
                <Youtube className="w-4 h-4 sm:w-5 sm:h-5 dark:text-foreground text-primary group-hover:text-primary" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-3 sm:mb-4 text-sm sm:text-base">Tezkor havolalar</h4>
            <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
              <li>
                <a
                  href="#home"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Bosh sahifa
                </a>
              </li>
              <li>
                <a
                  href="#home"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Kurslar
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Biz haqimizda
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Aloqa
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-3 sm:mb-4 text-sm sm:text-base">Kurslar</h4>
            <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-muted-foreground">
              <li>B toifa</li>
              <li>Intensiv kurs</li>
              <li>VIP individual</li>
              <li>Qayta tayyorlov</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-3 sm:mb-4 text-sm sm:text-base">Aloqa</h4>
            <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm">
              <div className="flex items-start gap-2 sm:gap-3">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0 mt-0.5" />
                <div className="text-muted-foreground">
                  +998 90 123 45 67
                </div>
              </div>
              <div className="flex items-start gap-2 sm:gap-3">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0 mt-0.5" />
                <div className="text-muted-foreground">
                  info@avtolider.uz
                </div>
              </div>
              <div className="flex items-start gap-2 sm:gap-3">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0 mt-0.5" />
                <div className="text-muted-foreground">
                  Toshkent sh., Yunusobod t.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
          <p className="text-center sm:text-left">
            &copy; 2024 Avtolider. Barcha huquqlar himoyalangan.
          </p>
          <div className="flex gap-4 sm:gap-6">
            <button
              onClick={(e) => {
                e.preventDefault();
                onPrivacyClick?.();
              }}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              Maxfiylik siyosati
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                onTermsClick?.();
              }}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              Foydalanish shartlari
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}