import { ArrowLeft, Clock, BookOpen, Users, Award, CheckCircle, Car, Video, FileText } from 'lucide-react';

interface CourseDetailPageProps {
  onClose: () => void;
}

export function CourseDetailPage({ onClose }: CourseDetailPageProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 lg:px-8 py-4">
          <button
            onClick={onClose}
            className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Orqaga qaytish</span>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-8 sm:py-12 lg:py-20 bg-gradient-to-br from-primary/10 via-background to-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-4 sm:space-y-6">
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-primary/10 border border-primary/30 rounded-full text-xs sm:text-sm text-primary">
                <Award className="w-3 h-3 sm:w-4 sm:h-4" />
                <span>Eng mashhur kurs</span>
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
                <span className="text-primary">B toifa</span> - Yengil avtomobillar
              </h1>
              
              <p className="text-base sm:text-lg text-muted-foreground">
                Professional haydovchilikni o'rganish uchun to'liq dastur. Nazariy bilimlar va amaliy ko'nikmalarni mukammal uyg'unlashtirib, sizni ishonchli haydovchiga aylantiramiz.
              </p>

              <div className="flex flex-wrap gap-4 sm:gap-6 pt-2 sm:pt-4">
                <div className="flex items-center gap-2 text-sm sm:text-base">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  <span>3 oy davom etadi</span>
                </div>
                <div className="flex items-center gap-2 text-sm sm:text-base">
                  <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  <span>40 ta dars</span>
                </div>
                <div className="flex items-center gap-2 text-sm sm:text-base">
                  <Users className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  <span>1500+ bitiruvchi</span>
                </div>
              </div>

              <button className="w-full sm:w-auto bg-gradient-to-r from-primary to-red-600 hover:from-primary/90 hover:to-red-600/90 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full transition-all shadow-lg shadow-primary/30 text-sm sm:text-base">
                Kursga yozilish
              </button>
            </div>

            <div className="relative">
              <div className="aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&h=600&fit=crop"
                  alt="Driving lesson"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 sm:-bottom-6 -right-4 sm:-right-6 bg-card border border-border rounded-2xl p-4 sm:p-6 shadow-xl">
                <div className="text-2xl sm:text-3xl text-primary mb-1">95%</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Muvaffaqiyat ko'rsatkichi</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Content */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Kurs haqida */}
              <div>
                <h2 className="text-2xl sm:text-3xl mb-4 sm:mb-6">Kurs haqida</h2>
                <div className="prose prose-lg max-w-none text-muted-foreground space-y-3 sm:space-y-4 text-sm sm:text-base">
                  <p>
                    B toifa haydovchilik guvohnomasi - bu eng keng tarqalgan va talab qilinadigan toifa. Ushbu kurs orqali siz yengil avtomobillarni boshqarishning barcha asoslarini o'rganasiz.
                  </p>
                  <p>
                    Bizning dasturimiz Davlat standartlariga to'liq mos keladi va zamonaviy o'qitish metodlaridan foydalanadi. Har bir o'quvchiga individual yondashuv va professional mentorlik ta'minlanadi.
                  </p>
                  <p>
                    Kurs davomida siz nafaqat haydovchilik ko'nikmalarini, balki yo'l harakati qoidalari, avtomobil texnikasi va favqulodda vaziyatlarda to'g'ri harakat qilishni ham o'rganasiz.
                  </p>
                </div>
              </div>

              {/* Nimalarni o'rganasiz */}
              <div>
                <h2 className="text-2xl sm:text-3xl mb-4 sm:mb-6">Nimalarni o'rganasiz?</h2>
                <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                  {[
                    'Yo\'l harakati qoidalari',
                    'Avtomobil tuzilishi va texnik xizmati',
                    'Haydovchilik asoslari',
                    'Shahar sharoitida haydash',
                    'Avtomobil parkida manevr qilish',
                    'Favqulodda vaziyatlarda harakat',
                    'Ekologik xavfsiz haydash',
                    'Imtihon topshirishga tayyorgarlik',
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 sm:p-4 bg-card border border-border rounded-xl text-sm sm:text-base">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Kurs tarkibi */}
              <div>
                <h2 className="text-2xl sm:text-3xl mb-4 sm:mb-6">Kurs tarkibi</h2>
                <div className="space-y-3 sm:space-y-4">
                  {[
                    {
                      icon: FileText,
                      title: 'Nazariy darslar',
                      desc: '20 soatlik nazariy mashg\'ulotlar - yo\'l harakati qoidalari, avtomobil texnikasi',
                      duration: '20 soat',
                    },
                    {
                      icon: Car,
                      title: 'Amaliy mashg\'ulotlar',
                      desc: '30 soatlik amaliy mashg\'ulotlar - individual mashg\'ulotlar professional instruktor bilan',
                      duration: '30 soat',
                    },
                    {
                      icon: Video,
                      title: 'Video darsliklar',
                      desc: 'Online video materiallar - istalgan vaqtda qayta ko\'rib chiqish imkoniyati',
                      duration: '24/7',
                    },
                    {
                      icon: BookOpen,
                      title: 'Test topshirish',
                      desc: 'Muntazam test va nazorat ishlar - bilimingizni sinab boring',
                      duration: 'Haftalik',
                    },
                  ].map((item, index) => (
                    <div key={index} className="bg-card border border-border rounded-xl p-4 sm:p-6 hover:border-primary/30 transition-all">
                      <div className="flex items-start gap-3 sm:gap-4">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                          <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-0 mb-2">
                            <h3 className="text-lg sm:text-xl">{item.title}</h3>
                            <span className="text-xs sm:text-sm text-primary">{item.duration}</span>
                          </div>
                          <p className="text-sm sm:text-base text-muted-foreground">{item.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Instruktorlar */}
              <div>
                <h2 className="text-2xl sm:text-3xl mb-4 sm:mb-6">Bizning instruktorlar</h2>
                <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                  {[
                    {
                      name: 'Jasur Aliyev',
                      role: 'Bosh instruktor',
                      experience: '15 yillik tajriba',
                      students: '500+ o\'quvchi',
                      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
                    },
                    {
                      name: 'Nodira Karimova',
                      role: 'Instruktor',
                      experience: '10 yillik tajriba',
                      students: '400+ o\'quvchi',
                      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
                    },
                  ].map((instructor, index) => (
                    <div key={index} className="bg-card border border-border rounded-xl p-4 sm:p-6">
                      <div className="flex items-start gap-3 sm:gap-4">
                        <img
                          src={instructor.image}
                          alt={instructor.name}
                          className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover flex-shrink-0"
                        />
                        <div className="min-w-0">
                          <h3 className="text-lg sm:text-xl mb-1">{instructor.name}</h3>
                          <p className="text-primary text-xs sm:text-sm mb-2 sm:mb-3">{instructor.role}</p>
                          <div className="space-y-1 text-xs sm:text-sm text-muted-foreground">
                            <div>📚 {instructor.experience}</div>
                            <div>👥 {instructor.students}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="lg:sticky lg:top-24 space-y-6">
                {/* Narx kartasi */}
                <div className="bg-gradient-to-br from-primary/10 to-background border border-primary/30 rounded-2xl p-5 sm:p-6">
                  <div className="text-center mb-4 sm:mb-6">
                    <div className="text-xs sm:text-sm text-muted-foreground mb-2">Kurs narxi</div>
                    <div className="text-3xl sm:text-4xl text-primary mb-1">1,500,000</div>
                    <div className="text-xs sm:text-sm text-muted-foreground">so'm</div>
                  </div>

                  <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
                    <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm">
                      <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0" />
                      <span>40 ta dars (nazariya + amaliyot)</span>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm">
                      <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0" />
                      <span>3 oylik dastur</span>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm">
                      <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0" />
                      <span>Sertifikat beriladi</span>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm">
                      <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0" />
                      <span>Imtihonga tayyorgarlik</span>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm">
                      <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0" />
                      <span>Video darsliklar</span>
                    </div>
                  </div>

                  <button className="w-full bg-gradient-to-r from-primary to-red-600 hover:from-primary/90 hover:to-red-600/90 text-white py-3 sm:py-4 rounded-full transition-all shadow-lg text-sm sm:text-base">
                    Ro'yxatdan o'tish
                  </button>
                </div>

                {/* Qo'shimcha ma'lumot */}
                <div className="bg-card border border-border rounded-2xl p-5 sm:p-6">
                  <h3 className="text-lg sm:text-xl mb-3 sm:mb-4">Yana savollar bormi?</h3>
                  <p className="text-muted-foreground text-xs sm:text-sm mb-3 sm:mb-4">
                    Kurs haqida qo'shimcha ma'lumot olish uchun biz bilan bog'laning
                  </p>
                  <div className="space-y-2 sm:space-y-3">
                    <a href="tel:+998901234567" className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm hover:text-primary transition-colors">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 text-base sm:text-lg">
                        📞
                      </div>
                      <span>+998 90 123 45 67</span>
                    </a>
                    <a href="https://t.me/avtolider" className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm hover:text-primary transition-colors">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 text-base sm:text-lg">
                        ✈️
                      </div>
                      <span>Telegram orqali</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}