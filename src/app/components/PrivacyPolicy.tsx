import { ArrowLeft } from 'lucide-react';

interface PrivacyPolicyProps {
  onClose: () => void;
}

export function PrivacyPolicy({ onClose }: PrivacyPolicyProps) {
  return (
    <div className="min-h-screen bg-background py-20">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        <button 
          onClick={onClose}
          className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          Orqaga
        </button>

        <div className="bg-card border border-white/10 rounded-3xl p-8 lg:p-12">
          <h1 className="text-4xl lg:text-5xl mb-4">Maxfiylik siyosati</h1>
          <p className="text-muted-foreground mb-8">Oxirgi yangilanish: 2024-yil</p>

          <div className="space-y-8">
            <section>
              <h2 className="text-2xl mb-4">1. Umumiy ma'lumot</h2>
              <p className="text-muted-foreground leading-relaxed">
                Avtolider avtomaktabi sifatida biz sizning shaxsiy ma'lumotlaringizning maxfiyligini jiddiy qabul qilamiz. 
                Ushbu Maxfiylik siyosati bizning veb-saytimizdan foydalanganda qanday ma'lumotlar to'plashimiz, 
                ulardan qanday foydalanishimiz va sizning huquqlaringiz haqida tushuntiradi.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-4">2. To'planadigan ma'lumotlar</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Biz quyidagi turdagi shaxsiy ma'lumotlarni to'plashimiz mumkin:
              </p>
              <ul className="space-y-3 text-muted-foreground ml-6">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Ism, familiya va kontakt ma'lumotlari (telefon raqami, email manzili)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Tug'ilgan sana va pasport ma'lumotlari (ro'yxatdan o'tish uchun)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Manzil va yashash joyi haqida ma'lumotlar</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>To'lov ma'lumotlari (xavfsiz to'lov tizimi orqali)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>O'quv jarayonidagi natijalari va progress</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl mb-4">3. Ma'lumotlardan foydalanish</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Sizning ma'lumotlaringizdan quyidagi maqsadlarda foydalanamiz:
              </p>
              <ul className="space-y-3 text-muted-foreground ml-6">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>O'quv xizmatlarini taqdim etish va kurslarni tashkil etish</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Siz bilan aloqada bo'lish va yangiliklar haqida xabardor qilish</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>To'lovlarni qayta ishlash va hisoblarni yuritish</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Xizmat sifatini yaxshilash va statistik tahlil o'tkazish</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Qonuniy talablarni bajarish</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl mb-4">4. Ma'lumotlarni himoya qilish</h2>
              <p className="text-muted-foreground leading-relaxed">
                Biz sizning shaxsiy ma'lumotlaringizni himoya qilish uchun zamonaviy texnik va tashkiliy choralarni 
                qo'llaymiz. Ma'lumotlar shifrlangan ulanishlar orqali uzatiladi va xavfsiz serverlarda saqlanadi. 
                Faqat vakolatli xodimlar ma'lumotlarga kirish huquqiga ega.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-4">5. Ma'lumotlarni uchinchi shaxslarga berish</h2>
              <p className="text-muted-foreground leading-relaxed">
                Biz sizning ma'lumotlaringizni uchinchi shaxslarga sotmaymiz. Ma'lumotlar faqat quyidagi hollarda 
                bo'lishilishi mumkin:
              </p>
              <ul className="space-y-3 text-muted-foreground ml-6 mt-4">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Sizning roziligingiz bilan</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Qonun talabiga binoan (davlat organlarining rasmiy so'rovi bo'yicha)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Xizmat ko'rsatuvchi hamkorlar bilan (masalan, to'lov tizimi)</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl mb-4">6. Sizning huquqlaringiz</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Sizda quyidagi huquqlar mavjud:
              </p>
              <ul className="space-y-3 text-muted-foreground ml-6">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>O'zingiz haqidagi ma'lumotlarni ko'rish va nusxasini olish</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Noto'g'ri ma'lumotlarni tuzatishni so'rash</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Ma'lumotlarni o'chirishni talab qilish</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Reklama xabarlaridan voz kechish</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl mb-4">7. Cookies va tracking</h2>
              <p className="text-muted-foreground leading-relaxed">
                Veb-saytimiz cookies va shunga o'xshash texnologiyalardan foydalanadi. Bu sizning tajribangizni 
                yaxshilash, sayt statistikasini to'plash va marketingni optimallashtirish uchun zarur. 
                Siz brauzer sozlamalarida cookies-ni boshqarishingiz mumkin.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-4">8. Bolalar maxfiyligi</h2>
              <p className="text-muted-foreground leading-relaxed">
                18 yoshgacha bo'lgan o'quvchilar uchun ota-onalar yoki qonuniy vakillari roziligini talab qilamiz. 
                Biz bolalar ma'lumotlarini maxsus e'tibor bilan himoya qilamiz.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-4">9. Siyosatdagi o'zgarishlar</h2>
              <p className="text-muted-foreground leading-relaxed">
                Biz vaqti-vaqti bilan ushbu Maxfiylik siyosatini yangilashimiz mumkin. Barcha o'zgarishlar 
                ushbu sahifada e'lon qilinadi va kuchga kirish sanasi ko'rsatiladi. Muntazam ravishda tekshirib 
                turishingizni tavsiya etamiz.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-4">10. Biz bilan bog'lanish</h2>
              <div className="bg-secondary/30 border border-white/10 rounded-xl p-6">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Maxfiylik siyosati yoki shaxsiy ma'lumotlaringiz haqida savollaringiz bo'lsa, biz bilan bog'laning:
                </p>
                <div className="space-y-2 text-muted-foreground">
                  <p><span className="text-primary">Email:</span> info@avtolider.uz</p>
                  <p><span className="text-primary">Telefon:</span> +998 90 123 45 67</p>
                  <p><span className="text-primary">Manzil:</span> Toshkent sh., Yunusobod t., Amir Temur ko'chasi 123</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
