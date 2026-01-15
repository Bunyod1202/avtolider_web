import { X, ArrowLeft } from 'lucide-react';
import { useState } from 'react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (userData: { name: string; phone: string; email: string }) => void;
}

export function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const [step, setStep] = useState<'phone' | 'verify' | 'register'>('phone');
  const [phone, setPhone] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });
  
  const [generatedCode, setGeneratedCode] = useState('');
  const [isExistingUser, setIsExistingUser] = useState(false);

  if (!isOpen) return null;

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Generate random 6-digit code
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedCode(code);
    
    // Check if user exists (for demo, we'll use localStorage)
    const existingUsers = JSON.parse(localStorage.getItem('avtolider_users') || '[]');
    const existingUser = existingUsers.find((u: any) => u.phone === phone);
    
    if (existingUser) {
      setIsExistingUser(true);
      setFormData({ name: existingUser.name, email: existingUser.email });
    } else {
      setIsExistingUser(false);
    }
    
    // Show alert with code (in real app, this would be sent via Telegram bot)
    alert(`SMS kod yuborildi: ${code}\n\n(Demo: Bu kod haqiqiy SMS orqali emas, console-da ko'rinadi)`);
    console.log('Verification code:', code);
    
    setStep('verify');
  };

  const handleVerifyCode = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (verificationCode === generatedCode) {
      if (isExistingUser) {
        // Existing user - log them in
        onSuccess({
          name: formData.name,
          phone: phone,
          email: formData.email,
        });
        resetAndClose();
      } else {
        // New user - show registration form
        setStep('register');
      }
    } else {
      alert('Noto\'g\'ri kod! Qaytadan urinib ko\'ring.');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Save user to localStorage
    const existingUsers = JSON.parse(localStorage.getItem('avtolider_users') || '[]');
    const newUser = {
      name: formData.name,
      phone: phone,
      email: formData.email,
    };
    existingUsers.push(newUser);
    localStorage.setItem('avtolider_users', JSON.stringify(existingUsers));
    
    // Success
    onSuccess(newUser);
    resetAndClose();
  };

  const resetAndClose = () => {
    setStep('phone');
    setPhone('');
    setVerificationCode('');
    setFormData({ name: '', email: '' });
    setGeneratedCode('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-card to-card/80 border border-white/10 rounded-3xl max-w-md w-full p-8 relative animate-scaleIn">
        {/* Close button */}
        <button 
          onClick={resetAndClose}
          className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors hover:rotate-90 duration-300"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Back button for verify and register steps */}
        {(step === 'verify' || step === 'register') && (
          <button 
            onClick={() => setStep(step === 'register' ? 'verify' : 'phone')}
            className="absolute top-4 left-4 w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        )}

        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl mb-2">
            {step === 'phone' && "Ro'yxatdan o'tish"}
            {step === 'verify' && "Tasdiqlash"}
            {step === 'register' && "Ma'lumotlaringiz"}
          </h2>
          <p className="text-muted-foreground">
            {step === 'phone' && "Telefon raqamingizni kiriting"}
            {step === 'verify' && `${phone} raqamiga yuborilgan kodni kiriting`}
            {step === 'register' && "Qo'shimcha ma'lumotlarni to'ldiring"}
          </p>
        </div>

        {/* Phone Step */}
        {step === 'phone' && (
          <form onSubmit={handlePhoneSubmit} className="space-y-6">
            <div>
              <label className="block mb-2 text-sm">Telefon raqam *</label>
              <input 
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+998 90 123 45 67"
                required
                pattern="[+]998[0-9]{9}"
                className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-white/10 focus:outline-none focus:border-primary/50 transition-colors"
              />
              <p className="text-xs text-muted-foreground mt-2">
                Format: +998901234567
              </p>
            </div>

            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-primary to-red-600 hover:from-primary/90 hover:to-red-600/90 text-white py-4 rounded-full transition-all"
            >
              SMS kod yuborish
            </button>

            <p className="text-xs text-center text-muted-foreground">
              Telegram bot orqali SMS kod yuboriladi
            </p>
          </form>
        )}

        {/* Verification Step */}
        {step === 'verify' && (
          <form onSubmit={handleVerifyCode} className="space-y-6">
            <div>
              <label className="block mb-2 text-sm">Tasdiqlash kodi *</label>
              <input 
                type="text"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                placeholder="6 xonali kod"
                required
                maxLength={6}
                pattern="[0-9]{6}"
                className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-white/10 focus:outline-none focus:border-primary/50 transition-colors text-center text-2xl tracking-widest"
              />
              <p className="text-xs text-muted-foreground mt-2 text-center">
                Telegram botdan kelgan 6 xonali kodni kiriting
              </p>
            </div>

            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-primary to-red-600 hover:from-primary/90 hover:to-red-600/90 text-white py-4 rounded-full transition-all"
            >
              Tasdiqlash
            </button>

            <button 
              type="button"
              onClick={() => handlePhoneSubmit({ preventDefault: () => {} } as any)}
              className="w-full text-sm text-primary hover:underline"
            >
              Kodni qayta yuborish
            </button>
          </form>
        )}

        {/* Registration Step */}
        {step === 'register' && (
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block mb-2 text-sm">Ism Familiya *</label>
              <input 
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="To'liq ismingiz"
                required
                className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-white/10 focus:outline-none focus:border-primary/50 transition-colors"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm">Email</label>
              <input 
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="email@example.com"
                className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-white/10 focus:outline-none focus:border-primary/50 transition-colors"
              />
            </div>

            <div className="bg-primary/10 border border-primary/30 rounded-xl p-4">
              <p className="text-sm">
                📱 Telefon: <span className="text-primary">{phone}</span>
              </p>
            </div>

            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-primary to-red-600 hover:from-primary/90 hover:to-red-600/90 text-white py-4 rounded-full transition-all mt-6"
            >
              Ro'yxatdan o'tish
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
