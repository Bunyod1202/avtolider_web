import { ArrowRight, Car, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";

interface HeroProps {
  onCourseClick?: () => void;
}

export function Hero({ onCourseClick }: HeroProps) {
  const [isDark, setIsDark] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    // Check current theme
    const checkTheme = () => {
      setIsDark(
        document.documentElement.classList.contains("dark"),
      );
    };

    checkTheme();

    // Listen for theme changes
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="home"
      className="relative py-12 sm:py-16 lg:py-24 overflow-hidden"
    >
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-background"></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-transparent"></div>

      {/* Animated gradient orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.02)_1px,transparent_1px)] bg-[size:64px_64px]"></div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 sm:space-y-8">
            {/* Tags with gradient */}
            <div className="flex flex-wrap gap-2 sm:gap-3 animate-fadeInLeft">
              <span className="px-3 sm:px-4 py-1 sm:py-1.5 bg-gradient-to-r from-primary/20 to-primary/10 rounded-full text-xs sm:text-sm border border-primary/30 inline-flex items-center gap-1.5 sm:gap-2 backdrop-blur-sm">
                <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
                Zamonaviy avtomaktab
              </span>
              <span className="px-3 sm:px-4 py-1 sm:py-1.5 bg-secondary/50 rounded-full text-xs sm:text-sm border border-white/10 backdrop-blur-sm">
                Professional o'qituvchilar
              </span>
            </div>

            {/* Main Title with gradient text */}
            <div className="space-y-3 sm:space-y-4 animate-fadeInLeft delay-100">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl leading-tight">
                <span className="bg-gradient-to-r from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent">
                  PROFESSIONAL
                </span>
                <br />
                <span className="bg-gradient-to-r from-primary via-red-500 to-primary bg-clip-text text-transparent">
                  AVTO
                </span>

                <span className="bg-gradient-to-r from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent">
                  TA'LIM
                </span>
              </h1>
              <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm">
                <span className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-primary to-red-600 rounded-full relative overflow-hidden">
                  <span className="relative z-10 text-white dark:text-white">
                    AVTOLIDER - ISHONCHLI TANLOV
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-muted-foreground text-base sm:text-lg max-w-xl leading-relaxed animate-fadeInLeft delay-200">
              Avtolider avtomaktabi sizni nazariya va amaliyot
              bo'yicha tayorlaydi, imtihonlardan bemalol
              o'tishingizga va{" "}
              <span className="text-primary">
                professional haydovchi
              </span>{" "}
              bo'lishingizga yordam beradi.
            </p>

            {/* CTA Buttons with gradient */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 animate-fadeInLeft delay-300">
              <button 
                onClick={onCourseClick}
                className="bg-gradient-to-r from-primary to-red-600 hover:from-primary/90 hover:to-red-600/90 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full flex items-center justify-center gap-2 transition-all group shadow-lg shadow-primary/50 hover:shadow-primary/70 hover:scale-105 text-sm sm:text-base"
              >
                KURSGA YOZILISH
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border border-border hover:border-primary/50 hover:bg-primary/5 text-foreground px-6 sm:px-8 py-3 sm:py-4 rounded-full transition-all backdrop-blur-sm hover:scale-105 text-sm sm:text-base">
                Telegram orqali savol berish
              </button>
            </div>

            {/* Stats with gradient cards */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-6 sm:pt-8">
              <div className="bg-gradient-to-br from-card/80 to-card/40 border border-white/10 rounded-xl sm:rounded-2xl p-3 sm:p-4 backdrop-blur-sm hover:border-primary/30 transition-all animate-fadeInUp delay-300 hover:scale-105">
                <div className="text-2xl sm:text-3xl mb-1 bg-gradient-to-r from-primary to-red-500 bg-clip-text text-transparent">
                  1500+
                </div>
                <div className="text-xs text-muted-foreground">
                  Muvaffaqiyatli bitiruvchilar
                </div>
              </div>
              <div className="bg-gradient-to-br from-card/80 to-card/40 border border-white/10 rounded-xl sm:rounded-2xl p-3 sm:p-4 backdrop-blur-sm hover:border-primary/30 transition-all animate-fadeInUp delay-400 hover:scale-105">
                <div className="text-2xl sm:text-3xl mb-1 bg-gradient-to-r from-primary to-red-500 bg-clip-text text-transparent">
                  95%
                </div>
                <div className="text-xs text-muted-foreground">
                  Birinchi imtihon
                </div>
              </div>
              <div className="bg-gradient-to-br from-card/80 to-card/40 border border-white/10 rounded-xl sm:rounded-2xl p-3 sm:p-4 backdrop-blur-sm hover:border-primary/30 transition-all animate-fadeInUp delay-500 hover:scale-105">
                <div className="text-2xl sm:text-3xl mb-1 bg-gradient-to-r from-primary to-red-500 bg-clip-text text-transparent">
                  B / C
                </div>
                <div className="text-xs text-muted-foreground">
                  Toifalar
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - 3D Car and Courses */}
          <div className="lg:mt-0 relative animate-fadeInRight delay-200">
            {/* 3D Car Image with effects - ENLARGED */}
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent blur-3xl animate-pulse"></div>
              <div className="relative animate-float">
                <img
                  src={
                    isDark
                      ? "https://i.postimg.cc/2jFxqWWL/qqee.png"
                      : "https://i.postimg.cc/9fbytJsy/Chat-GPT-Image-31-dek-2025-g-06-52-08-removebg-preview-(1).png"
                  }
                  alt="3D Car"
                  className="w-full h-auto scale-110 rounded-3xl hover:scale-115 transition-all duration-500"
                />

                {/* Floating badge */}
                <div className="absolute -top-4 -right-4 bg-gradient-to-br from-primary to-red-600 text-white px-6 py-3 rounded-2xl shadow-xl transform rotate-3 hover:rotate-0 transition-transform animate-bounce-smooth">
                  <div className="text-xs opacity-90">
                    Zamonaviy
                  </div>
                  <div className="text-lg">Avtomobillar</div>
                </div>
              </div>
            </div>

            {/* Courses Card with gradient */}
            {/* <div className="bg-gradient-to-br from-card/90 to-card/50 border border-white/10 rounded-3xl p-6 space-y-6 backdrop-blur-xl shadow-2xl">
              * Header *
              <div className="flex items-center justify-between">
                <h3 className="text-xl">ASOSIY KURSLAR</h3>
                <button className="px-4 py-2 bg-gradient-to-r from-primary/20 to-primary/10 border border-primary/30 text-primary rounded-full text-sm backdrop-blur-sm">
                  Bo'lib to'lash
                </button>
              </div>

              * Course Items *
              <div className="space-y-4">
                * Course 1 *
                <div className="bg-gradient-to-br from-secondary/50 to-secondary/30 border border-white/10 rounded-2xl p-5 hover:border-primary/30 transition-all cursor-pointer group backdrop-blur-sm">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="mb-2 group-hover:text-primary transition-colors">
                        B toifa – yengil avtomobillar
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        2-3 oy • 30 dars nazariya + amaliyot
                      </p>
                    </div>
                    <div className="px-4 py-2 bg-gradient-to-br from-primary to-red-600 rounded-xl text-sm ml-4 flex-shrink-0 shadow-lg">
                      <div className="text-xs opacity-80">
                        NARX:
                      </div>
                      <div>KELISHILADI</div>
                    </div>
                  </div>
                </div>

                * Course 2 *
                <div className="bg-gradient-to-br from-secondary/50 to-secondary/30 border border-white/10 rounded-2xl p-5 hover:border-primary/30 transition-all cursor-pointer group backdrop-blur-sm">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="mb-2 group-hover:text-primary transition-colors">
                        Intensiv kurs
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Tezkor tayyorgarlik + shahar bo'ylab
                        amaliyot
                      </p>
                    </div>
                    <div className="px-4 py-2 bg-gradient-to-br from-primary to-red-600 rounded-xl text-sm ml-4 flex-shrink-0 shadow-lg">
                      <div className="text-xs opacity-80">
                        VIP
                      </div>
                      <div>INDIVIDUAL</div>
                    </div>
                  </div>
                </div>

                * Course 3 *
                <div className="bg-gradient-to-br from-secondary/50 to-secondary/30 border border-white/10 rounded-2xl p-5 hover:border-primary/30 transition-all cursor-pointer group backdrop-blur-sm">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="mb-2 group-hover:text-primary transition-colors">
                        Qayta tayyorlov
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Uzoq vaqt haydamagan haydovchilar uchun
                      </p>
                    </div>
                    <div className="px-4 py-2 bg-gradient-to-br from-primary to-red-600 rounded-xl text-sm ml-4 flex-shrink-0 shadow-lg">
                      <div>KELISHILADI</div>
                    </div>
                  </div>
                </div>
              </div> 

              * Info Box with gradient border 
              <div className="relative bg-gradient-to-br from-secondary/30 to-secondary/10 rounded-xl p-4 backdrop-blur-sm">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-primary/20 rounded-xl"></div>
                <p className="text-sm text-muted-foreground relative z-10">
                  <span className="text-primary">
                    ⚡ Avtomobil yo'riqnoma!
                  </span>{" "}
                  Mashq'ulotlar avtomaktab mashinalarida. Qulay
                  jadval va professional instruktorlar.
                </p>
              </div>
            </div> */}
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
}