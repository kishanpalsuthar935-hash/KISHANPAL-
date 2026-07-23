import React, { useState } from 'react';
import { WorkItem, UserProfile, Language } from '../types/portfolio';
import { getTranslation } from '../utils/translations';
import {
  X,
  Share2,
  MessageSquare,
  MapPin,
  Calendar,
  User,
  Tag,
  ArrowRightLeft,
  ChevronLeft,
  ChevronRight,
  Download,
} from 'lucide-react';

interface WorkDetailModalProps {
  item: WorkItem | null;
  onClose: () => void;
  profile: UserProfile;
  language: Language;
}

export const WorkDetailModal: React.FC<WorkDetailModalProps> = ({
  item,
  onClose,
  profile,
  language,
}) => {
  const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

  if (!item) return null;

  const imagesList = item.images && item.images.length > 0 ? item.images : [];
  if (item.afterImage && !imagesList.includes(item.afterImage)) imagesList.push(item.afterImage);
  if (item.beforeImage && !imagesList.includes(item.beforeImage)) imagesList.unshift(item.beforeImage);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [showBeforeAfterSlider, setShowBeforeAfterSlider] = useState(
    Boolean(item.beforeImage && item.afterImage)
  );
  const [sliderPosition, setSliderPosition] = useState(50); // percentage for before/after slider

  const hasBeforeAfter = Boolean(item.beforeImage && item.afterImage);
  const currentImg = imagesList[activeImageIndex] || item.beforeImage || item.afterImage || '';

  const handleWhatsAppInquiry = () => {
    let cleanPhone = (profile.whatsapp || '').replace(/[^0-9]/g, '');
    if (cleanPhone.length === 10) {
      cleanPhone = '91' + cleanPhone;
    }
    const msg = encodeURIComponent(
      `Hello ${profile.name},\nI saw your work project: "${item.title}" (${item.category}).\nCan you give me more details/quote regarding similar work?`
    );
    window.open(`https://wa.me/${cleanPhone}?text=${msg}`, '_blank');
  };

  const handleDownloadPhoto = () => {
    const link = document.createElement('a');
    link.href = currentImg;
    link.download = `${item.title.replace(/\s+/g, '_')}_photo.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/90 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-5xl max-h-[95vh] flex flex-col md:flex-row shadow-2xl overflow-hidden text-slate-100 my-auto">
        
        {/* Left / Top Image Viewport */}
        <div className="flex-1 bg-slate-950 relative flex flex-col items-center justify-center min-h-[300px] sm:min-h-[420px] md:min-h-full p-2">
          
          {/* Top image controls */}
          <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
            {hasBeforeAfter && (
              <button
                onClick={() => setShowBeforeAfterSlider(!showBeforeAfterSlider)}
                className="pointer-events-auto bg-slate-900/90 text-amber-400 border border-slate-700/80 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md backdrop-blur-sm cursor-pointer"
              >
                <ArrowRightLeft className="w-3.5 h-3.5" />
                <span>{showBeforeAfterSlider ? 'Single Photo View' : 'Interactive Before/After'}</span>
              </button>
            )}

            <button
              onClick={handleDownloadPhoto}
              title="Download Photo"
              className="pointer-events-auto bg-slate-900/90 hover:bg-slate-800 text-slate-200 p-2 rounded-xl border border-slate-700/80 backdrop-blur-sm transition-all ml-auto cursor-pointer"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>

          {/* Interactive Before & After Slider Mode */}
          {hasBeforeAfter && showBeforeAfterSlider ? (
            <div className="relative w-full h-full min-h-[320px] sm:min-h-[400px] max-h-[550px] overflow-hidden rounded-2xl border border-slate-800 select-none">
              {/* After image (background) */}
              <img
                src={item.afterImage}
                alt="After Work"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <span className="absolute bottom-3 right-3 bg-emerald-600/90 text-white text-xs font-extrabold px-2.5 py-1 rounded-lg z-10 backdrop-blur-sm">
                {t('afterLabel')}
              </span>

              {/* Before image (clipped foreground) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src={item.beforeImage}
                  alt="Before Work"
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ width: '100%', maxWidth: 'none' }}
                />
                <span className="absolute bottom-3 left-3 bg-indigo-600/90 text-white text-xs font-extrabold px-2.5 py-1 rounded-lg z-10 backdrop-blur-sm">
                  {t('beforeLabel')}
                </span>
              </div>

              {/* Slider Handle Divider */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-20 shadow-[0_0_10px_rgba(0,0,0,0.5)]"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center font-bold text-xs shadow-lg">
                  ↔
                </div>
              </div>

              {/* Slider Input overlay */}
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPosition}
                onChange={(e) => setSliderPosition(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
              />
            </div>
          ) : (
            /* Single Image Carousel View */
            <div className="relative w-full h-full min-h-[320px] sm:min-h-[400px] flex items-center justify-center">
              <img
                src={currentImg}
                alt={item.title}
                className="max-h-[500px] w-auto max-w-full object-contain rounded-2xl shadow-lg"
              />

              {/* Prev / Next controls */}
              {imagesList.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setActiveImageIndex((prev) => (prev === 0 ? imagesList.length - 1 : prev - 1))
                    }
                    className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/80 text-white hover:bg-amber-500 hover:text-slate-950 transition-all cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() =>
                      setActiveImageIndex((prev) => (prev === imagesList.length - 1 ? 0 : prev + 1))
                    }
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/80 text-white hover:bg-amber-500 hover:text-slate-950 transition-all cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          )}

          {/* Gallery Thumbnails */}
          {imagesList.length > 1 && !showBeforeAfterSlider && (
            <div className="flex items-center gap-2 mt-3 overflow-x-auto max-w-full pb-1">
              {imagesList.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-14 h-14 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 cursor-pointer ${
                    activeImageIndex === idx ? 'border-amber-500 scale-105' : 'border-slate-800 opacity-60'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right / Details Sidebar */}
        <div className="w-full md:w-96 p-6 flex flex-col justify-between space-y-6 bg-slate-900 overflow-y-auto border-t md:border-t-0 md:border-l border-slate-800">
          
          {/* Header & Close */}
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <span className="bg-amber-500/10 text-amber-400 font-bold text-xs px-3 py-1 rounded-lg border border-amber-500/20">
                {item.category}
              </span>
              <button
                onClick={onClose}
                className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h2 className="text-xl font-extrabold text-white leading-snug">
              {item.title}
            </h2>

            {item.price && (
              <div className="text-2xl font-bold text-amber-400">
                {item.price}
              </div>
            )}

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed whitespace-pre-line border-t border-slate-800 pt-3">
              {item.description}
            </p>
          </div>

          {/* Project Details Grid */}
          <div className="space-y-2.5 text-xs text-slate-300 bg-slate-950/60 p-4 rounded-xl border border-slate-800">
            {item.clientName && (
              <div className="flex items-center justify-between">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" /> Client:
                </span>
                <span className="font-semibold text-slate-200">{item.clientName}</span>
              </div>
            )}

            {item.location && (
              <div className="flex items-center justify-between">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" /> Location:
                </span>
                <span className="font-semibold text-slate-200">{item.location}</span>
              </div>
            )}

            {item.date && (
              <div className="flex items-center justify-between">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" /> Completed:
                </span>
                <span className="font-semibold text-slate-200">{item.date}</span>
              </div>
            )}
          </div>

          {/* Tags */}
          {item.tags && item.tags.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Tags</p>
              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="bg-slate-800 text-slate-300 text-xs px-2.5 py-1 rounded-lg flex items-center gap-1 border border-slate-700/80"
                  >
                    <Tag className="w-3 h-3 text-amber-400" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* WhatsApp Inquiry Action */}
          <div className="pt-4 border-t border-slate-800 space-y-2">
            <button
              onClick={handleWhatsAppInquiry}
              className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 transition-all cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Inquire on WhatsApp for Similar Work</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
