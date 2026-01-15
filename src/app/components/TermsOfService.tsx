import { ArrowLeft } from 'lucide-react';

interface TermsOfServiceProps {
  onClose: () => void;
}

export function TermsOfService({ onClose }: TermsOfServiceProps) {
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
          <h1 className="text-4xl lg:text-5xl mb-4">Foydalanish shartlari</h1>
          <p className="text-muted-foreground mb-8">Oxirgi yangilanish: 2024-yil</p>

          <div className="space-y-8">
            <section>
              <h2 className="text-2xl mb-4">1. Umumiy qoidalar</h2>
              <p className="text-muted-foreground leading-relaxed">
                Ushbu Foydalanish shartlari Avtolider avtomaktabi veb-sayti va xizmatlaridan foydalanish 
                qoidalarini belgilaydi. Saytdan foydalanish orqali siz ushbu shartlarga rozilik bildirasiz. 
                Agar siz shartlar bilan rozi bo'lmasangiz, iltimos, saytdan foydalanmang.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-4">2. Xizmatlar tavsifi</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Avtolider quyidagi xizmatlarni taqdim etadi:
              </p>
              <ul className="space-y-3 text-muted-foreground ml-6">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Avtomobil haydashni o'rgatish (B, C toifalar)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Nazariy va amaliy mashg'ulotlar</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Imtihonga tayyorgarlik</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Online platformada o'qish materiallari va testlar</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Individual va guruh darslari</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl mb-4">3. Ro'yxatdan o'tish va hisob</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Xizmatlardan to'liq foydalanish uchun siz ro'yxatdan o'tishingiz kerak. Ro'yxatdan o'tish jarayonida:
              </p>
              <ul className="space-y-3 text-muted-foreground ml-6">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>To'g'ri va haqiqiy ma'lumotlarni taqdim etish majburiyatingiz bor</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Login va parolingizni maxfiy saqlash mas'uliyati sizda</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Hisobingizda sodir bo'lgan barcha harakatlar uchun mas'ulsiz</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Ruxsatsiz kirishdan xabardor bo'lsangiz, darhol bizga xabar bering</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl mb-4">4. To'lovlar va qaytarish</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl mb-2 text-primary">4.1. To'lov shartlari</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Barcha to'lovlar O'zbekiston Respublikasi so'mida amalga oshiriladi. To'lov plastik karta, 
                    naqd pul yoki bank o'tkazmalari orqali qabul qilinadi. Kurs narxlari kelishiladi va 
                    tanlangan dasturga bog'liq.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl mb-2 text-primary">4.2. Qaytarish siyosati</h3>
                  <ul className="space-y-3 text-muted-foreground ml-6">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Darslar boshlanishidan oldin to'liq qaytarish mumkin (5% komissiya hisoblanadi)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Darslar boshlangandan keyin faqat qolgan darslar uchun qaytariladi</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Chegirmali narxlarda qaytarish amalga oshirilmaydi</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Qaytarish uchun yozma ariza talab qilinadi</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl mb-4">5. O'quvchi majburiyatlari</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                O'quvchi sifatida siz quyidagilarga majbursiz:
              </p>
              <ul className="space-y-3 text-muted-foreground ml-6">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Darslarga o'z vaqtida va muntazam qatnashish</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Instruktor va boshqa o'quvchilarga hurmat bilan munosabatda bo'lish</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Xavfsizlik qoidalariga rioya qilish</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Avtomaktab mulkini ehtiyotkorlik bilan ishlatish</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Darslardan oldindan xabardor qilib qolish</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Kerakli hujjatlarni taqdim etish (pasport, tibbiy ma'lumotnoma)</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl mb-4">6. Avtomaktab huquqlari</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Avtolider quyidagi hollarda o'quvchini chetlashtirish huquqiga ega:
              </p>
              <ul className="space-y-3 text-muted-foreground ml-6">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Ichki tartib qoidalarini muntazam buzish</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>To'lovlarni o'z vaqtida amalga oshirmaslik</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Xavfsizlik qoidalarini buzish</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Noto'g'ri ma'lumotlar taqdim etish</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Boshqa o'quvchilar yoki xodimlarga nisbatan nomaqbul xatti-harakatlar</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl mb-4">7. Mas'uliyat cheklovi</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Avtolider quyidagilar uchun mas'uliyat olmaydi:
              </p>
              <ul className="space-y-3 text-muted-foreground ml-6">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>O'quvchining imtihondan o'tmasligi (agar barcha darslar o'tilgan bo'lsa)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Shaxsiy buyumlarning yo'qolishi yoki zararlanishi</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>O'quvchining o'z xatoligi natijasida yuzaga kelgan zararlar</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Fors-major holatlari (tabiiy ofatlar, pandemiyalar va h.k.)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Uchinchi shaxslar tomonidan keltirilgan zarar</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl mb-4">8. Intellektual mulk</h2>
              <p className="text-muted-foreground leading-relaxed">
                Saytdagi barcha kontent (matnlar, rasmlar, videolar, logotiplar) Avtolider mulki hisoblanadi 
                va mualliflik huquqi bilan himoyalangan. Ruxsatsiz ko'paytirish, tarqatish yoki tijoriy 
                maqsadlarda foydalanish qat'iyan man etiladi.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-4">9. Darslar jadvali va bekor qilish</h2>
              <div className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Darslar jadvali o'quvchi va instruktor o'rtasida kelishiladi. Darsni bekor qilish uchun:
                </p>
                <ul className="space-y-3 text-muted-foreground ml-6">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Kamida 24 soat oldindan xabar berish kerak</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>O'z vaqtida xabar berilmasa, dars o'tilgan hisoblanadi</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Kasallik holatlari uchun tibbiy ma'lumotnoma talab qilinadi</span>
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl mb-4">10. Nizolarni hal qilish</h2>
              <p className="text-muted-foreground leading-relaxed">
                Barcha nizolar muzokaralar yo'li bilan hal qilinishiga harakat qilinadi. Kelishuvga erishilmasa, 
                nizo O'zbekiston Respublikasi qonunchiligiga muvofiq sudda hal etiladi.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-4">11. Shartlardagi o'zgarishlar</h2>
              <p className="text-muted-foreground leading-relaxed">
                Avtolider Foydalanish shartlarini istalgan vaqtda o'zgartirish huquqini o'zida saqlab qoladi. 
                O'zgarishlar ushbu sahifada e'lon qilinadi va kuchga kirish sanasi ko'rsatiladi. 
                Muhim o'zgarishlar haqida ro'yxatdan o'tgan o'quvchilar email orqali xabardor qilinadi.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-4">12. Bog'lanish ma'lumotlari</h2>
              <div className="bg-secondary/30 border border-white/10 rounded-xl p-6">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Foydalanish shartlari yoki xizmatlar haqida savollaringiz bo'lsa, biz bilan bog'laning:
                </p>
                <div className="space-y-2 text-muted-foreground">
                  <p><span className="text-primary">Email:</span> info@avtolider.uz</p>
                  <p><span className="text-primary">Telefon:</span> +998 90 123 45 67</p>
                  <p><span className="text-primary">Manzil:</span> Toshkent sh., Yunusobod t., Amir Temur ko'chasi 123</p>
                  <p><span className="text-primary">Ish vaqti:</span> Dushanba-Shanba: 8:00-20:00</p>
                </div>
              </div>
            </section>

            <div className="mt-12 p-6 bg-primary/10 border border-primary/30 rounded-xl">
              <p className="text-sm text-muted-foreground leading-relaxed">
                <span className="text-primary font-semibold">Eslatma:</span> Ushbu Foydalanish shartlarini 
                qabul qilish orqali siz O'zbekiston Respublikasi qonunchiligiga rioya qilishga va 
                Avtolider avtomaktabi qoidalariga amal qilishga rozilik bildirasiz.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
