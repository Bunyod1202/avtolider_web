import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { useState } from 'react';

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Show success message after animation
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 3000);
    }, 2000);
  };

  return (
    <section id="contact" className="py-20 lg:py-32 bg-muted/50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left - Contact Form */}
          <div>
            <h2 className="text-3xl md:text-5xl mb-4">
              Biz bilan <span className="text-primary">bog'laning</span>
            </h2>
            <p className="text-muted-foreground mb-8">
              Savollaringiz bormi? Formani to'ldiring, biz tez orada aloqaga chiqamiz
            </p>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label className="block mb-2 text-sm">Ismingiz *</label>
                <input 
                  type="text"
                  placeholder="To'liq ismingizni kiriting"
                  className="w-full px-4 py-3 rounded-xl bg-card border border-white/10 focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm">Telefon raqam *</label>
                <input 
                  type="tel"
                  placeholder="+998 90 123 45 67"
                  className="w-full px-4 py-3 rounded-xl bg-card border border-white/10 focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm">Kurs turi</label>
                <div className="relative">
                  <select className="w-full px-4 py-3 rounded-xl bg-card border border-white/10 focus:outline-none focus:border-primary/50 transition-colors appearance-none pr-10">
                    <option>B toifa - yengil avtomobillar</option>
                    <option>Intensiv kurs</option>
                    <option>VIP individual kurs</option>
                    <option>Qayta tayyorlov</option>
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg className="w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              <div>
                <label className="block mb-2 text-sm text-foreground">Xabar (ixtiyoriy)</label>
                <textarea 
                  rows={4}
                  placeholder="Qo'shimcha ma'lumot yoki savollaringiz..."
                  className="w-full px-4 py-3 rounded-xl bg-card border border-white/10 focus:outline-none focus:border-primary/50 transition-colors resize-none text-foreground placeholder:text-muted-foreground"
                ></textarea>
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary hover:bg-primary/90 text-white py-4 rounded-full transition-all flex items-center justify-center gap-2 group relative overflow-hidden"
              >
                Yuborish
                <Send className={`w-5 h-5 transition-all duration-1000 ${
                  isSubmitting 
                    ? 'translate-x-[1000px] -translate-y-[1000px] rotate-45 opacity-0' 
                    : 'group-hover:translate-x-1'
                }`} />
              </button>
            </form>

            {/* Success Message */}
            {isSubmitted && (
              <div className="mt-4 text-sm text-green-500">
                Xabar muvaffaqiyatli yuborildi!
              </div>
            )}
          </div>

          {/* Right - Contact Info */}
          <div className="space-y-8">
            <div className="bg-card border border-white/10 rounded-2xl p-8">
              <h3 className="text-2xl mb-6">Aloqa ma'lumotlari</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="mb-1 opacity-70 text-sm">Manzil</div>
                    <div className="text-lg">
                      Toshkent shahar, Yunusobod tumani,<br />
                      Amir Temur ko'chasi 123
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="mb-1 opacity-70 text-sm">Telefon</div>
                    <div className="text-lg">
                      +998 90 123 45 67<br />
                      +998 91 234 56 78
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="mb-1 opacity-70 text-sm">Email</div>
                    <div className="text-lg">
                      info@avtolider.uz<br />
                      support@avtolider.uz
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="mb-1 opacity-70 text-sm">Ish vaqti</div>
                    <div className="text-lg">
                      Dushanba - Shanba: 8:00 - 20:00<br />
                      Yakshanba: 9:00 - 16:00
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map - Yandex Map */}
            <div className="bg-card border border-white/10 rounded-2xl overflow-hidden h-80">
              <iframe
                src="https://yandex.uz/map-widget/v1/?ll=69.240562%2C41.311151&z=12&l=map&pt=69.240562,41.311151,pm2rdm~69.260562,41.321151,pm2rdm~69.220562,41.301151,pm2rdm"
                width="100%"
                height="100%"
                frameBorder="0"
                allowFullScreen
                style={{ position: 'relative' }}
                title="Yandex Map - Avtolider Filiallar"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}