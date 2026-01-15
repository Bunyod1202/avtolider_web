import { X, Check, CreditCard, Wallet } from 'lucide-react';
import { useState } from 'react';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function SubscriptionModal({ isOpen, onClose, onSuccess }: SubscriptionModalProps) {
  const [selectedPlan, setSelectedPlan] = useState<'weekly' | 'biweekly' | 'monthly'>('biweekly');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'payme'>('card');
  const [showPayment, setShowPayment] = useState(false);
  const [cardData, setCardData] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  });
  const [paymePhone, setPaymePhone] = useState('');

  if (!isOpen) return null;

  const plans = {
    weekly: {
      price: '25,000',
      duration: '1 hafta',
      features: [
        'Barcha mavzularga kirish',
        'Cheksiz testlar',
        'Video darsliklar',
        'Imtihon tayyorgarligi',
      ]
    },
    biweekly: {
      price: '40,000',
      duration: '2 hafta',
      save: '10,000 so\'m tejash',
      features: [
        'Barcha mavzularga kirish',
        'Cheksiz testlar',
        'Video darsliklar',
        'Imtihon tayyorgarligi',
        'Natijalar tahlili',
        'Email qo\'llab-quvvatlash'
      ]
    },
    monthly: {
      price: '60,000',
      duration: '3 hafta',
      save: '15,000 so\'m tejash',
      features: [
        'Barcha mavzularga kirish',
        'Cheksiz testlar',
        'Video darsliklar',
        'Imtihon tayyorgarligi',
        'Natijalar tahlili',
        'Shaxsiy mentor',
        '24/7 yordam'
      ]
    }
  };

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate payment processing
    setTimeout(() => {
      onSuccess();
      setShowPayment(false);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-gradient-to-br from-card to-card/80 border border-white/10 rounded-3xl max-w-5xl w-full p-4 sm:p-6 md:p-8 relative my-8 animate-scaleIn max-h-[95vh] overflow-y-auto">
        {/* Close button */}
        <button 
          onClick={onClose}
          className="absolute top-2 right-2 sm:top-4 sm:right-4 w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors hover:rotate-90 duration-300 z-10"
        >
          <X className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {!showPayment ? (
          <>
            {/* Header */}
            <div className="text-center mb-6 sm:mb-8">
              <h2 className="text-2xl sm:text-3xl md:text-4xl mb-2">Obuna tanlang</h2>
              <p className="text-muted-foreground text-sm sm:text-base">
                Premium imkoniyatlardan foydalanish uchun obuna sotib oling
              </p>
            </div>

            {/* Plans */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
              {/* Weekly Plan */}
              <div 
                onClick={() => setSelectedPlan('weekly')}
                className={`cursor-pointer border rounded-2xl p-4 sm:p-6 transition-all ${
                  selectedPlan === 'weekly' 
                    ? 'border-primary bg-gradient-to-br from-primary/10 to-transparent md:scale-105' 
                    : 'border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl mb-1">1 Haftalik</h3>
                    <p className="text-muted-foreground text-xs sm:text-sm">{plans.weekly.duration}</p>
                  </div>
                  {selectedPlan === 'weekly' && (
                    <div className="w-5 h-5 sm:w-6 sm:h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 sm:w-4 sm:h-4 text-white dark:text-white" />
                    </div>
                  )}
                </div>
                <div className="mb-4 sm:mb-6">
                  <span className="text-2xl sm:text-3xl md:text-4xl">{plans.weekly.price}</span>
                  <span className="text-muted-foreground text-sm sm:text-base"> so'm</span>
                </div>
                <ul className="space-y-2 sm:space-y-3">
                  {plans.weekly.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-xs sm:text-sm">
                      <Check className="w-3 h-3 sm:w-4 sm:h-4 text-primary flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Biweekly Plan */}
              <div 
                onClick={() => setSelectedPlan('biweekly')}
                className={`cursor-pointer border rounded-2xl p-4 sm:p-6 transition-all relative ${
                  selectedPlan === 'biweekly' 
                    ? 'border-primary bg-gradient-to-br from-primary/10 to-transparent md:scale-105' 
                    : 'border-white/10 hover:border-white/20'
                }`}
              >
                {/* Best Value Badge */}
                <div className="absolute -top-2 sm:-top-3 right-4 sm:right-6 bg-gradient-to-r from-primary to-red-600 text-white px-3 sm:px-4 py-1 rounded-full text-xs whitespace-nowrap">
                  Mashhur
                </div>
                
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl mb-1">2 Haftalik</h3>
                    <p className="text-muted-foreground text-xs sm:text-sm">{plans.biweekly.duration}</p>
                  </div>
                  {selectedPlan === 'biweekly' && (
                    <div className="w-5 h-5 sm:w-6 sm:h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 sm:w-4 sm:h-4 text-white dark:text-white" />
                    </div>
                  )}
                </div>
                <div className="mb-2">
                  <span className="text-2xl sm:text-3xl md:text-4xl">{plans.biweekly.price}</span>
                  <span className="text-muted-foreground text-sm sm:text-base"> so'm</span>
                </div>
                <p className="text-xs sm:text-sm text-primary mb-4 sm:mb-6">{plans.biweekly.save}</p>
                <ul className="space-y-2 sm:space-y-3">
                  {plans.biweekly.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-xs sm:text-sm">
                      <Check className="w-3 h-3 sm:w-4 sm:h-4 text-primary flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Monthly Plan */}
              <div 
                onClick={() => setSelectedPlan('monthly')}
                className={`cursor-pointer border rounded-2xl p-4 sm:p-6 transition-all relative ${
                  selectedPlan === 'monthly' 
                    ? 'border-primary bg-gradient-to-br from-primary/10 to-transparent md:scale-105' 
                    : 'border-white/10 hover:border-white/20'
                }`}
              >
                {/* Premium Badge */}
                <div className="absolute -top-2 sm:-top-3 right-4 sm:right-6 bg-gradient-to-r from-yellow-600 to-yellow-500 text-white px-3 sm:px-4 py-1 rounded-full text-xs whitespace-nowrap">
                  Premium
                </div>
                
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl mb-1">3 Haftalik</h3>
                    <p className="text-muted-foreground text-xs sm:text-sm">{plans.monthly.duration}</p>
                  </div>
                  {selectedPlan === 'monthly' && (
                    <div className="w-5 h-5 sm:w-6 sm:h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 sm:w-4 sm:h-4 text-white dark:text-white" />
                    </div>
                  )}
                </div>
                <div className="mb-2">
                  <span className="text-2xl sm:text-3xl md:text-4xl">{plans.monthly.price}</span>
                  <span className="text-muted-foreground text-sm sm:text-base"> so'm</span>
                </div>
                <p className="text-xs sm:text-sm text-primary mb-4 sm:mb-6">{plans.monthly.save}</p>
                <ul className="space-y-2 sm:space-y-3">
                  {plans.monthly.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-xs sm:text-sm">
                      <Check className="w-3 h-3 sm:w-4 sm:h-4 text-primary flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Continue Button */}
            <button 
              onClick={() => setShowPayment(true)}
              className="w-full bg-gradient-to-r from-primary to-red-600 hover:from-primary/90 hover:to-red-600/90 text-white py-3 sm:py-4 rounded-full transition-all shadow-lg shadow-primary/50 text-sm sm:text-base"
            >
              Davom etish
            </button>
          </>
        ) : (
          <>
            {/* Payment Method Selection */}
            <div className="text-center mb-6 sm:mb-8">
              <h2 className="text-2xl sm:text-3xl mb-2">To'lov usulini tanlang</h2>
              <p className="text-muted-foreground text-sm sm:text-base">
                Qulay to'lov usulini tanlang
              </p>
            </div>

            {/* Payment Method Tabs */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 sm:mb-8 max-w-md mx-auto">
              <button
                onClick={() => setPaymentMethod('card')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 sm:py-4 px-4 sm:px-6 rounded-xl border transition-all text-sm sm:text-base ${
                  paymentMethod === 'card'
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-white/10 hover:border-white/20'
                }`}
              >
                <CreditCard className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Karta orqali</span>
              </button>
              <button
                onClick={() => setPaymentMethod('payme')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 sm:py-4 px-4 sm:px-6 rounded-xl border transition-all text-sm sm:text-base ${
                  paymentMethod === 'payme'
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-white/10 hover:border-white/20'
                }`}
              >
                <Wallet className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Payme</span>
              </button>
            </div>

            {/* Payment Forms */}
            {paymentMethod === 'card' ? (
              <form onSubmit={handlePayment} className="space-y-4 sm:space-y-6 max-w-md mx-auto">
                <div>
                  <label className="block mb-2 text-xs sm:text-sm">Karta raqami *</label>
                  <input 
                    type="text"
                    value={cardData.number}
                    onChange={(e) => setCardData({...cardData, number: e.target.value})}
                    placeholder="8600 1234 5678 9012"
                    maxLength={19}
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-secondary/50 border border-white/10 focus:outline-none focus:border-primary/50 transition-colors text-sm sm:text-base"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="block mb-2 text-xs sm:text-sm">Amal qilish muddati *</label>
                    <input 
                      type="text"
                      value={cardData.expiry}
                      onChange={(e) => setCardData({...cardData, expiry: e.target.value})}
                      placeholder="MM/YY"
                      maxLength={5}
                      required
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-secondary/50 border border-white/10 focus:outline-none focus:border-primary/50 transition-colors text-sm sm:text-base"
                    />
                  </div>
                  <div>
                    <label className="block mb-2 text-xs sm:text-sm">CVV *</label>
                    <input 
                      type="text"
                      value={cardData.cvv}
                      onChange={(e) => setCardData({...cardData, cvv: e.target.value})}
                      placeholder="123"
                      maxLength={3}
                      required
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-secondary/50 border border-white/10 focus:outline-none focus:border-primary/50 transition-colors text-sm sm:text-base"
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-2 text-xs sm:text-sm">Karta egasining ismi *</label>
                  <input 
                    type="text"
                    value={cardData.name}
                    onChange={(e) => setCardData({...cardData, name: e.target.value})}
                    placeholder="ABDULLAYEV AKMAL"
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-secondary/50 border border-white/10 focus:outline-none focus:border-primary/50 transition-colors text-sm sm:text-base"
                  />
                </div>

                {/* Summary */}
                <div className="bg-secondary/30 rounded-xl p-3 sm:p-4 border border-white/10">
                  <div className="flex items-center justify-between mb-2 text-sm sm:text-base">
                    <span className="text-muted-foreground">Reja:</span>
                    <span>
                      {selectedPlan === 'weekly' ? '1 Haftalik' : selectedPlan === 'biweekly' ? '2 Haftalik' : '3 Haftalik'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-lg sm:text-xl">
                    <span>Jami:</span>
                    <span className="text-primary">
                      {plans[selectedPlan].price} so'm
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <button 
                    type="button"
                    onClick={() => setShowPayment(false)}
                    className="flex-1 border border-white/20 hover:border-primary/50 text-white py-3 sm:py-4 rounded-full transition-all text-sm sm:text-base"
                  >
                    Ortga
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-primary to-red-600 hover:from-primary/90 hover:to-red-600/90 text-white py-3 sm:py-4 rounded-full transition-all shadow-lg shadow-primary/50 text-sm sm:text-base"
                  >
                    To'lash
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handlePayment} className="space-y-4 sm:space-y-6 max-w-md mx-auto">
                <div className="text-center mb-6 sm:mb-8">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-2xl flex items-center justify-center border border-blue-500/30">
                    <Wallet className="w-10 h-10 sm:w-12 sm:h-12 text-blue-500" />
                  </div>
                  <h3 className="text-lg sm:text-xl mb-2">Payme orqali to'lov</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Telefon raqamingizni kiriting
                  </p>
                </div>

                <div>
                  <label className="block mb-2 text-xs sm:text-sm">Telefon raqam *</label>
                  <input 
                    type="tel"
                    value={paymePhone}
                    onChange={(e) => setPaymePhone(e.target.value)}
                    placeholder="+998 90 123 45 67"
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-secondary/50 border border-white/10 focus:outline-none focus:border-primary/50 transition-colors text-sm sm:text-base"
                  />
                  <p className="text-xs text-muted-foreground mt-2">
                    Payme ilovasida ro'yxatdan o'tgan telefon raqamingiz
                  </p>
                </div>

                {/* Summary */}
                <div className="bg-secondary/30 rounded-xl p-3 sm:p-4 border border-white/10">
                  <div className="flex items-center justify-between mb-2 text-sm sm:text-base">
                    <span className="text-muted-foreground">Reja:</span>
                    <span>
                      {selectedPlan === 'weekly' ? '1 Haftalik' : selectedPlan === 'biweekly' ? '2 Haftalik' : '3 Haftalik'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-lg sm:text-xl">
                    <span>Jami:</span>
                    <span className="text-primary">
                      {plans[selectedPlan].price} so'm
                    </span>
                  </div>
                </div>

                <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-3 sm:p-4">
                  <p className="text-xs sm:text-sm text-blue-400">
                    ℹ️ To'lovni tasdiqlash uchun Payme ilovasiga SMS kod yuboriladi
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <button 
                    type="button"
                    onClick={() => setShowPayment(false)}
                    className="flex-1 border border-white/20 hover:border-primary/50 text-white py-3 sm:py-4 rounded-full transition-all text-sm sm:text-base"
                  >
                    Ortga
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-600/90 hover:to-blue-500/90 text-white py-3 sm:py-4 rounded-full transition-all shadow-lg shadow-blue-500/50 text-sm sm:text-base"
                  >
                    Payme orqali to'lash
                  </button>
                </div>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
}