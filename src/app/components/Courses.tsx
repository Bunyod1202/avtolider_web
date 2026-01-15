import { GraduationCap, Car, Users, Clock } from "lucide-react";
import { useEffect, useState, useRef } from "react";

const testimonials = [
  {
    name: "Akmal Rahimov",
    role: "Talaba",
    text: "Avtolider bilan haydovchilik huquqi olish juda oson va qulay bo'ldi. Instruktorlar juda professional va sabr-toqatli!",
    rating: 5,
  },
  {
    name: "Dilnoza Karimova",
    role: "Biznesmen",
    text: "Men intensiv kursni tanladim va 1.5 oyda guvohnoma oldim. Juda ham yaxshi tajriba!",
    rating: 5,
  },
  {
    name: "Javohir Aliyev",
    role: "O'qituvchi",
    text: "Zamonaviy avtomobillar, professional o'qituvchilar va qulay jadval - hammasi zo'r!",
    rating: 5,
  },
];

// Counter animation component
function AnimatedCounter({
  target,
  duration = 2000,
}: {
  target: number;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 },
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number | null = null;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1,
      );

      setCount(Math.floor(progress * target));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, target, duration]);

  return (
    <div ref={ref}>
      {count}
      {target > 100 ? "+" : "%"}
    </div>
  );
}

export function Courses({ onCourseClick }: { onCourseClick?: () => void }) {
  return (
    <section className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Stats */}
        <div className="text-center mb-12 animate-fadeInUp">
          <h2 className="text-3xl md:text-5xl mb-4">
            Bizning{" "}
            <span className="text-primary"> yutuqlarimiz</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-20">
          <div className="bg-card border border-white/10 rounded-2xl p-8 text-center animate-scaleIn hover:scale-105 transition-transform">
            <GraduationCap className="w-12 h-12 text-primary mx-auto mb-4" />
            <div className="text-4xl mb-2">
              <AnimatedCounter target={5000} />
            </div>
            <div className="text-muted-foreground">
              Muvaffaqiyatli bitiruvchilar
            </div>
          </div>
          <div className="bg-card border border-white/10 rounded-2xl p-8 text-center animate-scaleIn delay-100 hover:scale-105 transition-transform">
            <Car className="w-12 h-12 text-primary mx-auto mb-4" />
            <div className="text-4xl mb-2">
              <AnimatedCounter target={15} />
            </div>
            <div className="text-muted-foreground">
              Yillik tajriba
            </div>
          </div>
          <div className="bg-card border border-white/10 rounded-2xl p-8 text-center animate-scaleIn delay-200 hover:scale-105 transition-transform">
            <Users className="w-12 h-12 text-primary mx-auto mb-4" />
            <div className="text-4xl mb-2">
              <AnimatedCounter target={98} />
            </div>
            <div className="text-muted-foreground">
              Imtihondan o'tish ko'rsatkichi
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="text-center mb-12 animate-fadeInUp">
          <h2 className="text-3xl md:text-5xl mb-4">
            Bizning{" "}
            <span className="text-primary">
              bitiruvchilarimiz
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Minglab odamlar Avtolider bilan professional
            haydovchi bo'lishdi
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all animate-fadeInUp hover:scale-105"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-primary fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-muted-foreground mb-6">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                  <span className="text-sm">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="font-medium">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}