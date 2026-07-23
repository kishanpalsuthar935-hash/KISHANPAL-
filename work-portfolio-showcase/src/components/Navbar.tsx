import React from 'react';
import { Camera, Plus, User, Globe, PhoneCall, Share2 } from 'lucide-react';
import { Language } from '../types/portfolio';
import { getTranslation } from '../utils/translations';

interface NavbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenAddModal: () => void;
  onOpenProfileModal: () => void;
  phone: string;
  whatsapp: string;
  businessName: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  language,
  onLanguageChange,
  onOpenAddModal,
  onOpenProfileModal,
  whatsapp,
  businessName,
}) => {
  const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

  const handleSharePortfolio = () => {
    const shareText = `Check out my work portfolio on ${businessName}!`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + window.location.href)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo & Business Name */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-600 flex items-center justify-center text-slate-950 font-bold shadow-md shadow-amber-500/20">
            <Camera className="w-5 h-5 text-slate-950" />
          </div>
          <div>
            <h1 className="font-bold text-lg sm:text-xl text-slate-100 tracking-tight leading-none">
              {businessName || t('appTitle')}
            </h1>
            <p className="text-xs text-amber-400 font-medium">Work Portfolio & Showcase</p>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Switcher */}
          <div className="relative flex items-center bg-slate-800 rounded-lg p-1 border border-slate-700/80">
            <Globe className="w-3.5 h-3.5 text-slate-400 ml-1.5 hidden sm:block" />
            <select
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as Language)}
              className="bg-transparent text-xs text-slate-200 font-medium px-2 py-1 focus:outline-none cursor-pointer"
            >
              <option value="en" className="bg-slate-900 text-slate-100">English</option>
              <option value="hinglish" className="bg-slate-900 text-slate-100">Hinglish</option>
              <option value="hi" className="bg-slate-900 text-slate-100">हिंदी</option>
            </select>
          </div>

          {/* Share Portfolio */}
          <button
            onClick={handleSharePortfolio}
            title="Share Portfolio on WhatsApp"
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 text-xs font-semibold border border-emerald-500/30 transition-all cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share</span>
          </button>

          {/* Edit Profile */}
          <button
            onClick={onOpenProfileModal}
            title={t('editProfile')}
            className="p-2 sm:px-3 sm:py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <User className="w-4 h-4 text-amber-400" />
            <span className="hidden sm:inline">{t('editProfile')}</span>
          </button>

          {/* Add Work Primary Button */}
          <button
            onClick={onOpenAddModal}
            className="flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm shadow-md shadow-amber-500/20 transition-all active:scale-95 cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>{t('addWork')}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
