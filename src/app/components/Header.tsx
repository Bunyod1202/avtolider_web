import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageSelector } from "./LanguageSelector";
import { useLanguage } from "../contexts/LanguageContext";

interface HeaderProps {
  onRegisterClick?: () => void;
}

export function Header({ onRegisterClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="bg-background border-b border-border sticky top-0 z-50 backdrop-blur-sm bg-background/95">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center">
            <img
              src="https://i.postimg.cc/RZ4hfXqM/Component-2.png"
              alt="Avtolider"
              className="h-12 md:h-12"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 text-sm">
            <button
              onClick={() => scrollToSection("home")}
              className="text-foreground hover:text-primary transition-colors"
            >
              {t.nav.courses}
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-foreground hover:text-primary transition-colors"
            >
              {t.nav.about}
            </button>
            <button
              onClick={() => scrollToSection("process")}
              className="text-foreground hover:text-primary transition-colors"
            >
              {t.nav.learningProcess}
            </button>
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-3">
            <LanguageSelector />
            <ThemeToggle />
            <button
              onClick={onRegisterClick}
              className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-full transition-all"
            >
              {t.nav.register}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <LanguageSelector />
            <ThemeToggle />
            <button
              className="p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="lg:hidden pb-4 flex flex-col gap-3 border-t border-white/10 pt-4">
            <button
              onClick={() => scrollToSection("home")}
              className="hover:text-primary transition-colors py-2 text-left"
            >
              {t.nav.courses}
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="hover:text-primary transition-colors py-2 text-left"
            >
              {t.nav.about}
            </button>
            <button
              onClick={() => scrollToSection("process")}
              className="hover:text-primary transition-colors py-2 text-left"
            >
              {t.nav.learningProcess}
            </button>
            <button
              onClick={onRegisterClick}
              className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-full transition-all mt-2"
            >
              {t.nav.register}
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}