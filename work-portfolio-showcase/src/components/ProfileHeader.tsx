import React from 'react';
import { UserProfile, Language } from '../types/portfolio';
import { getTranslation } from '../utils/translations';
import {
  Phone,
  MessageSquare,
  MapPin,
  Briefcase,
  Star,
  Award,
  Edit3,
  Download,
  Upload,
  CheckCircle2,
} from 'lucide-react';

interface ProfileHeaderProps {
  profile: UserProfile;
  language: Language;
  onEditProfile: () => void;
  totalProjects: number;
  onExportBackup: () => void;
  onImportBackup: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  profile,
  language,
  onEditProfile,
  totalProjects,
  onExportBackup,
  onImportBackup,
}) => {
  const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

  const handleCall = () => {
    window.location.href = `tel:${profile.phone}`;
  };

  const handleWhatsApp = () => {
    let cleanPhone = (profile.whatsapp || '').replace(/[^0-9]/g, '');
    if (cleanPhone.length === 10) {
      cleanPhone = '91' + cleanPhone;
    }
    const msg = encodeURIComponent(`Hi ${profile.name}, I viewed your work portfolio and I am interested in your services.`);
    window.open(`https://wa.me/${cleanPhone}?text=${msg}`, '_blank');
  };

  return (
    <div className="bg-slate-900 border-b border-slate-800 text-slate-100 pb-6 shadow-md">
      {/* Banner */}
      <div className="relative h-48 sm:h-64 w-full bg-slate-800 overflow-hidden">
        <img
          src={profile.bannerUrl}
          alt="Business Banner"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
        
        {/* Banner Edit Trigger */}
        <button
          onClick={onEditProfile}
          className="absolute top-4 right-4 bg-slate-900/80 hover:bg-slate-900 text-slate-200 text-xs px-3 py-1.5 rounded-lg border border-slate-700/80 backdrop-blur-sm flex items-center gap-1.5 transition-all cursor-pointer"
        >
          <Edit3 className="w-3.5 h-3.5 text-amber-400" />
          <span>Edit Cover Banner</span>
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 sm:-mt-20 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          
          {/* Avatar & Main Details */}
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4 text-center sm:text-left">
            <div className="relative group">
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl object-cover border-4 border-slate-900 shadow-xl bg-slate-800"
              />
              <button
                onClick={onEditProfile}
                title="Change Photo"
                className="absolute bottom-2 right-2 bg-amber-500 text-slate-950 p-2 rounded-xl shadow-md hover:bg-amber-400 transition-all cursor-pointer"
              >
                <Edit3 className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1.5 max-w-xl">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {profile.name}
                </h2>
                <span className="inline-flex items-center gap-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Verified Work
                </span>
              </div>

              <p className="text-amber-400 font-semibold text-sm sm:text-base flex items-center justify-center sm:justify-start gap-1.5">
                <Briefcase className="w-4 h-4 text-amber-400" />
                {profile.profession}
              </p>

              {profile.address && (
                <p className="text-slate-400 text-xs sm:text-sm flex items-center justify-center sm:justify-start gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-500" />
                  {profile.address}
                </p>
              )}

              {profile.about && (
                <p className="text-slate-300 text-xs sm:text-sm line-clamp-2 pt-1 font-normal">
                  {profile.about}
                </p>
              )}
            </div>
          </div>

          {/* Direct Actions: Call & WhatsApp */}
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-3 pt-2">
            <button
              onClick={handleWhatsApp}
              className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 transition-all active:scale-95 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{t('whatsappInquiry')}</span>
            </button>

            <button
              onClick={handleCall}
              className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all active:scale-95 cursor-pointer"
            >
              <Phone className="w-4 h-4 fill-current" />
              <span>{t('callNow')}</span>
            </button>
          </div>
        </div>

        {/* Quick Stats & Backup controls */}
        <div className="mt-6 pt-6 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3 items-center">
          <div className="bg-slate-800/60 rounded-xl p-3 border border-slate-800 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="text-slate-400 text-[10px] sm:text-xs uppercase font-medium">{t('projectsCompleted')}</p>
              <p className="text-lg font-bold text-slate-100">{totalProjects}</p>
            </div>
          </div>

          <div className="bg-slate-800/60 rounded-xl p-3 border border-slate-800 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <p className="text-slate-400 text-[10px] sm:text-xs uppercase font-medium">{t('experience')}</p>
              <p className="text-lg font-bold text-slate-100">{profile.experienceYears}</p>
            </div>
          </div>

          <div className="bg-slate-800/60 rounded-xl p-3 border border-slate-800 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
              <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
            </div>
            <div>
              <p className="text-slate-400 text-[10px] sm:text-xs uppercase font-medium">{t('clientRating')}</p>
              <p className="text-lg font-bold text-slate-100">{profile.rating} / 5.0</p>
            </div>
          </div>

          {/* Backup & Export Buttons */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-2 flex items-center justify-end gap-2">
            <button
              onClick={onExportBackup}
              title={t('exportBackup')}
              className="flex-1 sm:flex-initial px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-medium flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-amber-400" />
              <span>{t('exportBackup')}</span>
            </button>

            <label
              title={t('importBackup')}
              className="flex-1 sm:flex-initial px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-medium flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5 text-emerald-400" />
              <span>{t('importBackup')}</span>
              <input
                type="file"
                accept=".json"
                onChange={onImportBackup}
                className="hidden"
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};
