import { useState, useRef } from 'react';
import { Edit2, Save, X, Camera, Phone, Mail, Calendar, Crown } from 'lucide-react';

interface ProfileSectionProps {
  user: {
    name: string;
    phone: string;
    email: string;
  };
}

export function ProfileSection({ user }: ProfileSectionProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [profileImage, setProfileImage] = useState<string>(() => {
    return localStorage.getItem(`profile_image_${user.phone}`) || '';
  });
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageData = reader.result as string;
        setProfileImage(imageData);
        localStorage.setItem(`profile_image_${user.phone}`, imageData);
        // Trigger page reload to update header
        window.dispatchEvent(new Event('storage'));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    // Save profile data to localStorage
    const users = JSON.parse(localStorage.getItem('avtolider_users') || '[]');
    const updatedUsers = users.map((u: any) => 
      u.phone === user.phone 
        ? { ...u, name: formData.name, email: formData.email }
        : u
    );
    localStorage.setItem('avtolider_users', JSON.stringify(updatedUsers));
    
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      name: user.name,
      email: user.email,
    });
    setIsEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Profile Header */}
      <div className="bg-gradient-to-br from-primary/10 to-background border border-primary/20 rounded-2xl p-6 sm:p-8 mb-6">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          {/* Profile Image */}
          <div className="relative group">
            {profileImage ? (
              <img 
                src={profileImage} 
                alt={formData.name}
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover border-4 border-primary/30"
              />
            ) : (
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-primary to-red-600 flex items-center justify-center text-white text-4xl sm:text-5xl border-4 border-primary/30">
                {formData.name.charAt(0).toUpperCase()}
              </div>
            )}
            
            <button
              onClick={() => fileInputRef.current?.click()}
              className="absolute bottom-0 right-0 w-10 h-10 bg-primary hover:bg-primary/90 rounded-full flex items-center justify-center transition-all shadow-lg group-hover:scale-110"
            >
              <Camera className="w-5 h-5 text-white" />
            </button>
            
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </div>

          {/* Profile Info */}
          <div className="flex-1 text-center sm:text-left">
            <h2 className="text-2xl sm:text-3xl mb-2">{formData.name}</h2>
            <p className="text-muted-foreground mb-4">{user.phone}</p>
            
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <div className="px-4 py-1.5 bg-gradient-to-r from-primary/20 to-primary/10 border border-primary/30 rounded-full text-sm flex items-center gap-2">
                <Crown className="w-4 h-4 text-primary" />
                <span className="text-primary">Free</span>
              </div>
              <div className="text-sm text-muted-foreground">
                Member since 2024
              </div>
            </div>
          </div>

          {/* Edit/Save Button */}
          <div>
            {isEditing ? (
              <div className="flex gap-2">
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-gradient-to-r from-primary to-red-600 hover:from-primary/90 hover:to-red-600/90 text-white rounded-full flex items-center gap-2 transition-all"
                >
                  <Save className="w-4 h-4" />
                  <span className="hidden sm:inline">Saqlash</span>
                </button>
                <button
                  onClick={handleCancel}
                  className="px-4 py-2 bg-muted hover:bg-muted/80 rounded-full flex items-center gap-2 transition-all"
                >
                  <X className="w-4 h-4" />
                  <span className="hidden sm:inline">Bekor qilish</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 bg-primary/10 hover:bg-primary/20 border border-primary/30 text-primary rounded-full flex items-center gap-2 transition-all"
              >
                <Edit2 className="w-4 h-4" />
                <span className="hidden sm:inline">Tahrirlash</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Profile Details */}
      <div className="bg-card border border-border rounded-2xl p-6 sm:p-8">
        <h3 className="text-xl sm:text-2xl mb-6">Shaxsiy ma'lumotlar</h3>
        
        <div className="space-y-6">
          {/* Full Name */}
          <div>
            <label className="block text-sm text-muted-foreground mb-2">To'liq ism</label>
            {isEditing ? (
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-muted border border-border focus:outline-none focus:border-primary/50 transition-colors"
              />
            ) : (
              <div className="px-4 py-3 bg-muted rounded-xl border border-border">
                {formData.name}
              </div>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm text-muted-foreground mb-2">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Telefon raqam
              </div>
            </label>
            <div className="px-4 py-3 bg-muted rounded-xl border border-border text-muted-foreground">
              {user.phone} (o'zgartirib bo'lmaydi)
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm text-muted-foreground mb-2">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email
              </div>
            </label>
            {isEditing ? (
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="email@example.com"
                className="w-full px-4 py-3 rounded-xl bg-muted border border-border focus:outline-none focus:border-primary/50 transition-colors"
              />
            ) : (
              <div className="px-4 py-3 bg-muted rounded-xl border border-border">
                {formData.email || 'Email qo\'shilmagan'}
              </div>
            )}
          </div>

          {/* Member Since */}
          <div>
            <label className="block text-sm text-muted-foreground mb-2">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                A'zo bo'lgan sana
              </div>
            </label>
            <div className="px-4 py-3 bg-muted rounded-xl border border-border">
              2024 yil, Yanvar
            </div>
          </div>
        </div>
      </div>

      {/* Subscription Info */}
      <div className="mt-6 bg-gradient-to-br from-card to-card/50 border border-border rounded-2xl p-6 sm:p-8">
        <h3 className="text-xl sm:text-2xl mb-6">Obuna ma'lumotlari</h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-muted/50 rounded-xl border border-border">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Crown className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="font-medium">Free</div>
                <div className="text-sm text-muted-foreground">Hozirgi rejangiz</div>
              </div>
            </div>
            <button className="px-4 py-2 bg-gradient-to-r from-primary to-red-600 hover:from-primary/90 hover:to-red-600/90 text-white rounded-full text-sm transition-all">
              Premium ga o'tish
            </button>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-4 bg-muted/50 rounded-xl border border-border">
              <div className="text-sm text-muted-foreground mb-1">Mavzular</div>
              <div className="text-lg">0 / ∞</div>
            </div>
            <div className="p-4 bg-muted/50 rounded-xl border border-border">
              <div className="text-sm text-muted-foreground mb-1">Testlar</div>
              <div className="text-lg">Cheksiz</div>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Account */}
      <div className="mt-6 bg-red-500/10 border border-red-500/30 rounded-2xl p-6">
        <h3 className="text-lg text-red-500 mb-2">Hisobni o'chirish</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Hisobingizni o'chirsangiz, barcha ma'lumotlaringiz yo'qoladi va qayta tiklab bo'lmaydi.
        </p>
        <button className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 text-red-500 rounded-full text-sm transition-all">
          Hisobni o'chirish
        </button>
      </div>
    </div>
  );
}
