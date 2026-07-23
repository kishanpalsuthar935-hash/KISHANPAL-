import React, { useState, useEffect } from 'react';
import { WorkItem, Language } from '../types/portfolio';
import { getTranslation } from '../utils/translations';
import { compressImage } from '../utils/imageCompressor';
import {
  X,
  UploadCloud,
  Image as ImageIcon,
  Plus,
  Trash2,
  Sparkles,
  ArrowRightLeft,
  Loader2,
  Check,
} from 'lucide-react';

interface WorkUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: WorkItem) => void;
  editingItem?: WorkItem | null;
  language: Language;
}

const DEFAULT_CATEGORIES = [
  'Furniture',
  'Modular Kitchen',
  'Interior',
  'Woodwork',
  'Civil & Renovation',
  'Metalwork & Welding',
  'Painting & Finishing',
  'Electrical & Plumbing',
  'Custom Design',
  'Craft & Artwork',
];

export const WorkUploadModal: React.FC<WorkUploadModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingItem,
  language,
}) => {
  const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(DEFAULT_CATEGORIES[0]);
  const [customCategory, setCustomCategory] = useState('');
  const [description, setDescription] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [isBeforeAfter, setIsBeforeAfter] = useState(false);
  const [beforeImage, setBeforeImage] = useState<string>('');
  const [afterImage, setAfterImage] = useState<string>('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [clientName, setClientName] = useState('');
  const [location, setLocation] = useState('');
  const [price, setPrice] = useState('');
  const [featured, setFeatured] = useState(false);
  const [tagsInput, setTagsInput] = useState('');
  const [isCompressing, setIsCompressing] = useState(false);

  useEffect(() => {
    if (editingItem) {
      setTitle(editingItem.title);
      if (DEFAULT_CATEGORIES.includes(editingItem.category)) {
        setCategory(editingItem.category);
        setCustomCategory('');
      } else {
        setCategory('Other');
        setCustomCategory(editingItem.category);
      }
      setDescription(editingItem.description);
      setImages(editingItem.images || []);
      setBeforeImage(editingItem.beforeImage || '');
      setAfterImage(editingItem.afterImage || '');
      setIsBeforeAfter(Boolean(editingItem.beforeImage || editingItem.afterImage));
      setDate(editingItem.date || new Date().toISOString().split('T')[0]);
      setClientName(editingItem.clientName || '');
      setLocation(editingItem.location || '');
      setPrice(editingItem.price || '');
      setFeatured(editingItem.featured || false);
      setTagsInput(editingItem.tags ? editingItem.tags.join(', ') : '');
    } else {
      resetForm();
    }
  }, [editingItem, isOpen]);

  const resetForm = () => {
    setTitle('');
    setCategory(DEFAULT_CATEGORIES[0]);
    setCustomCategory('');
    setDescription('');
    setImages([]);
    setIsBeforeAfter(false);
    setBeforeImage('');
    setAfterImage('');
    setDate(new Date().toISOString().split('T')[0]);
    setClientName('');
    setLocation('');
    setPrice('');
    setFeatured(false);
    setTagsInput('');
  };

  if (!isOpen) return null;

  const handleMultipleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsCompressing(true);
    try {
      const compressedList: string[] = [];
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const compressed = await compressImage(file);
        compressedList.push(compressed);
      }
      setImages((prev) => [...prev, ...compressedList]);
    } catch (err) {
      console.error('Failed to process image files', err);
    } finally {
      setIsCompressing(false);
    }
  };

  const handleBeforeImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsCompressing(true);
    try {
      const compressed = await compressImage(file);
      setBeforeImage(compressed);
    } finally {
      setIsCompressing(false);
    }
  };

  const handleAfterImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsCompressing(true);
    try {
      const compressed = await compressImage(file);
      setAfterImage(compressed);
    } finally {
      setIsCompressing(false);
    }
  };

  const handleRemoveImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const finalCategory = category === 'Other' && customCategory.trim() ? customCategory.trim() : category;
    const tagArray = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const workItem: WorkItem = {
      id: editingItem ? editingItem.id : `work-${Date.now()}`,
      title: title.trim(),
      category: finalCategory,
      description: description.trim(),
      images: images.length > 0 ? images : [afterImage || beforeImage || 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=1000'],
      beforeImage: isBeforeAfter ? beforeImage : undefined,
      afterImage: isBeforeAfter ? afterImage : undefined,
      date,
      clientName: clientName.trim() || undefined,
      location: location.trim() || undefined,
      price: price.trim() || undefined,
      featured,
      tags: tagArray,
      createdAt: editingItem ? editingItem.createdAt : Date.now(),
    };

    onSave(workItem);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl my-8 overflow-hidden text-slate-100">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/90 sticky top-0 z-10">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
              <UploadCloud className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-100">
              {editingItem ? t('editWork') : t('addWork')}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 overflow-y-auto flex-1">
          
          {/* Photos Upload Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                <ImageIcon className="w-4 h-4" />
                {t('uploadPhotos')}
              </label>

              {/* Before/After Toggle */}
              <button
                type="button"
                onClick={() => setIsBeforeAfter(!isBeforeAfter)}
                className={`text-xs px-3 py-1 rounded-lg border font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                  isBeforeAfter
                    ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                }`}
              >
                <ArrowRightLeft className="w-3.5 h-3.5" />
                <span>{t('beforeAfterToggle')}</span>
              </button>
            </div>

            {/* Standard Multi Photo Upload */}
            {!isBeforeAfter ? (
              <div className="space-y-3">
                <label className="border-2 border-dashed border-slate-700 hover:border-amber-500/80 rounded-2xl p-6 flex flex-col items-center justify-center text-center bg-slate-800/40 hover:bg-slate-800/80 transition-all cursor-pointer group">
                  <UploadCloud className="w-10 h-10 text-amber-400 mb-2 group-hover:scale-110 transition-transform" />
                  <p className="text-sm font-semibold text-slate-200">{t('dragDropText')}</p>
                  <p className="text-xs text-slate-400 mt-1">Select multiple photos (PNG, JPG, WEBP)</p>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleMultipleImageUpload}
                    className="hidden"
                  />
                </label>

                {/* Compression Spinner */}
                {isCompressing && (
                  <div className="flex items-center justify-center gap-2 text-xs text-amber-400 py-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Compressing & optimizing photos...</span>
                  </div>
                )}

                {/* Thumbnails */}
                {images.length > 0 && (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 pt-2">
                    {images.map((img, idx) => (
                      <div key={idx} className="relative group rounded-xl overflow-hidden border border-slate-700 h-24 bg-slate-950">
                        <img src={img} alt="Uploaded work" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(idx)}
                          className="absolute top-1.5 right-1.5 p-1 rounded-lg bg-rose-600/90 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        {idx === 0 && (
                          <span className="absolute bottom-1.5 left-1.5 bg-slate-900/90 text-amber-400 text-[10px] px-1.5 py-0.5 rounded font-bold">
                            Cover
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              /* Before and After Dropzones */
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Before Photo */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-300">{t('beforePhoto')}</span>
                  <label className="border-2 border-dashed border-slate-700 hover:border-indigo-500 rounded-xl h-44 flex flex-col items-center justify-center bg-slate-800/40 relative overflow-hidden cursor-pointer">
                    {beforeImage ? (
                      <>
                        <img src={beforeImage} alt="Before" className="w-full h-full object-cover" />
                        <span className="absolute top-2 left-2 bg-slate-900/90 text-indigo-400 text-xs px-2 py-0.5 rounded font-bold">
                          {t('beforeLabel')}
                        </span>
                      </>
                    ) : (
                      <div className="text-center p-4">
                        <UploadCloud className="w-8 h-8 text-indigo-400 mx-auto mb-1" />
                        <p className="text-xs text-slate-300 font-medium">Upload Before Photo</p>
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleBeforeImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* After Photo */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-300">{t('afterPhoto')}</span>
                  <label className="border-2 border-dashed border-slate-700 hover:border-emerald-500 rounded-xl h-44 flex flex-col items-center justify-center bg-slate-800/40 relative overflow-hidden cursor-pointer">
                    {afterImage ? (
                      <>
                        <img src={afterImage} alt="After" className="w-full h-full object-cover" />
                        <span className="absolute top-2 left-2 bg-slate-900/90 text-emerald-400 text-xs px-2 py-0.5 rounded font-bold">
                          {t('afterLabel')}
                        </span>
                      </>
                    ) : (
                      <div className="text-center p-4">
                        <UploadCloud className="w-8 h-8 text-emerald-400 mx-auto mb-1" />
                        <p className="text-xs text-slate-300 font-medium">Upload After Photo</p>
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleAfterImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            )}
          </div>

          {/* Form Fields Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Title */}
            <div className="col-span-1 sm:col-span-2 space-y-1.5">
              <label className="text-xs font-bold text-slate-300">{t('titleField')} *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Modern Teakwood Dining Table / modular kitchen renovation"
                className="w-full bg-slate-800 text-slate-100 text-sm rounded-xl px-4 py-2.5 border border-slate-700 focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* Category */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">{t('categoryField')}</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-slate-800 text-slate-100 text-sm rounded-xl px-3 py-2.5 border border-slate-700 focus:outline-none focus:border-amber-500"
              >
                {DEFAULT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
                <option value="Other">+ Custom Category</option>
              </select>
            </div>

            {/* Custom Category input if 'Other' */}
            {category === 'Other' && (
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">Custom Category Name</label>
                <input
                  type="text"
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value)}
                  placeholder="e.g. Marble Inlay, Welding, Carvings..."
                  className="w-full bg-slate-800 text-slate-100 text-sm rounded-xl px-4 py-2.5 border border-slate-700 focus:outline-none focus:border-amber-500"
                />
              </div>
            )}

            {/* Price */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">{t('priceField')}</label>
              <input
                type="text"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="e.g. ₹45,000"
                className="w-full bg-slate-800 text-slate-100 text-sm rounded-xl px-4 py-2.5 border border-slate-700 focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* Client Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">{t('clientNameField')}</label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="e.g. Sharma Villa"
                className="w-full bg-slate-800 text-slate-100 text-sm rounded-xl px-4 py-2.5 border border-slate-700 focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* Location */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">{t('locationField')}</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Sector 18, City"
                className="w-full bg-slate-800 text-slate-100 text-sm rounded-xl px-4 py-2.5 border border-slate-700 focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* Completion Date */}
            <div className="space-y-1.5 col-span-1 sm:col-span-2">
              <label className="text-xs font-bold text-slate-300">Completion Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-slate-800 text-slate-100 text-sm rounded-xl px-4 py-2.5 border border-slate-700 focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* Description */}
            <div className="col-span-1 sm:col-span-2 space-y-1.5">
              <label className="text-xs font-bold text-slate-300">{t('descriptionField')}</label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Explain wood quality, materials used, size, or special customization details..."
                className="w-full bg-slate-800 text-slate-100 text-sm rounded-xl px-4 py-2.5 border border-slate-700 focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* Tags */}
            <div className="col-span-1 sm:col-span-2 space-y-1.5">
              <label className="text-xs font-bold text-slate-300">{t('tagsField')}</label>
              <input
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="e.g. Teak, Softclose, Hydraulic, Cushion"
                className="w-full bg-slate-800 text-slate-100 text-sm rounded-xl px-4 py-2.5 border border-slate-700 focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* Featured Checkbox */}
            <div className="col-span-1 sm:col-span-2 pt-2">
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="w-4 h-4 text-amber-500 bg-slate-800 border-slate-700 rounded focus:ring-amber-500"
                />
                <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  {t('featuredCheckbox')}
                </span>
              </label>
            </div>

          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-all cursor-pointer"
            >
              {t('cancel')}
            </button>

            <button
              type="submit"
              disabled={isCompressing}
              className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold shadow-lg shadow-amber-500/20 flex items-center gap-2 transition-all cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>{t('saveWork')}</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
