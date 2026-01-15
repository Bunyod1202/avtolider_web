import { Shield, Award, Users, CheckCircle2 } from 'lucide-react';

const features = [
  {
    title: "Tajriba va litsenziya",
    description: "Ko'p yillik tajribaga ega, rasmiy litsenziyalangan o'quv markazi. Barcha guvohnomalar va sertifikatlar davlat tomonidan tan olingan.",
  },
  {
    title: "Qulay joylashuv",
    description: "Shahar markazida yaqin, shahar bo'ylab filiallar va o'quv mashinalari. Uyingizdan yaqin joyda mashq'qilar.",
  },
  {
    title: "Real yo'l sharoitlari",
    description: "Mashq'ulotlar tizganliklar, murakkab chorrahalar va xavfli haydashnish bo'yicha. Haqiqiy imtihon tarixlari va psixologik tayyorgarlik.",
  },
  {
    title: "Onlayn nazariya",
    description: "Darslarga kela olmagan kunlaringiz uchun yordam keling videodarslar va onlayn testlar. Kunlanizga mos online yordam beramiz.",
  }
];

const whyUs = [
  {
    icon: Shield,
    title: "Ro'yxatdan o'tish va bepul maslahat",
    description: "Aloqa ma'lumotlaringiz orqali kurslar, narxlar va jadval bo'yicha batafsil ma'lumot beramiz."
  },
  {
    icon: Users,
    title: "Nazariy darslar",
    description: "Yo'l qoidalari, belglar, jarimalar va xavfsiz haydashish yo'l-yo'riq oddiylaringizni qoldiramiz."
  },
  {
    icon: Award,
    title: "Amaliy mashq'ulotlar",
    description: "Avtomaktab mashinalarida yo'lga chiqish, avval saytlarda so'ng haqiqiy shahar qismlarida mashq qilasiz."
  },
  {
    icon: CheckCircle2,
    title: "Imtihonga tayyorlash",
    description: "Reat sinov, imtihon marshrutlari bo'yicha mashq qilish va psixologik tayyorgarlik."
  }
];

export function About() {
  return (
    <>
      {/* Why Choose Section */}
      <section id="about" className="py-20 lg:py-32 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16 animate-fadeInUp">
            <h2 className="text-3xl md:text-5xl mb-4">Nima uchun aynan biz?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Avtolider – bu faqat o'quv markazi emas, bu sizning hayotingizdagi muhim qadamga yo'ldoshingiz.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map((item, index) => (
              <div 
                key={index}
                className={`bg-card border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all group animate-scaleIn hover:scale-105`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <h3 className="text-xl mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl lg:text-6xl mb-6">
              O'QISH JARAYONI <span className="text-primary">QANDAY?</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-card border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all h-full">
                  {/* Number Badge */}
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-4">
                    <span className="text-xl text-white dark:text-white">{index + 1}</span>
                  </div>
                  
                  <item.icon className="w-8 h-8 text-primary mb-4" />
                  <h3 className="text-lg mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border border-primary/20 rounded-3xl p-8 lg:p-12">
            <h3 className="text-2xl lg:text-4xl mb-4">
              Avtomaktab mashinalarida yo'lga chiqing, avval maydonda, 
              so'ng turli sharoitlarda mashq qilasiz.
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Malaka va tajribali Instruktor bilan ahamiyati qulay vaqt taniab beramiz.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full transition-all">
                Hoziroq boshlang
              </button>
              <button className="border border-border hover:border-primary/50 hover:bg-primary/5 px-8 py-4 rounded-full transition-all">
                Batafsil ma'lumot
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}