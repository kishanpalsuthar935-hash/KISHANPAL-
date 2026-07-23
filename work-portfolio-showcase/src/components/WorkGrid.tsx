import React, { useState, useMemo } from 'react';
import { WorkItem, Language, ViewMode } from '../types/portfolio';
import { getTranslation } from '../utils/translations';
import {
  Search,
  Grid,
  List,
  Sparkles,
  Share2,
  Trash2,
  Edit2,
  Eye,
  Tag,
  MapPin,
  Calendar,
  Layers,
  ArrowRightLeft,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface WorkGridProps {
  items: WorkItem[];
  language: Language;
  onSelectWork: (item: WorkItem) => void;
  onEditWork: (item: WorkItem) => void;
  onDeleteWork: (id: string) => void;
  onOpenAddModal: () => void;
  businessName: string;
}

export const WorkGrid: React.FC<WorkGridProps> = ({
  items,
  language,
  onSelectWork,
  onEditWork,
  onDeleteWork,
  onOpenAddModal,
  businessName,
}) => {
  const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  // Extract all categories
  const categories = useMemo(() => {
    const cats = new Set<string>();
    items.forEach((item) => {
      if (item.category) cats.add(item.category);
    });
    return Array.from(cats);
  }, [items]);

  // Filtered items
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      // Category match
      if (selectedCategory === 'featured' && !item.featured) return false;
      if (selectedCategory === 'beforeAfter' && (!item.beforeImage || !item.afterImage)) return false;
      if (
        selectedCategory !== 'all' &&
        selectedCategory !== 'featured' &&
        selectedCategory !== 'beforeAfter' &&
        item.category !== selectedCategory
      ) {
        return false;
      }

      // Search match
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const titleMatch = item.title.toLowerCase().includes(query);
        const descMatch = item.description.toLowerCase().includes(query);
        const catMatch = item.category.toLowerCase().includes(query);
        const clientMatch = item.clientName?.toLowerCase().includes(query);
        const locationMatch = item.location?.toLowerCase().includes(query);
        const tagMatch = item.tags.some((tag) => tag.toLowerCase().includes(query));

        return titleMatch || descMatch || catMatch || clientMatch || locationMatch || tagMatch;
      }

      return true;
    });
  }, [items, selectedCategory, searchQuery]);

  const handleShareWork = (e: React.MouseEvent, item: WorkItem) => {
    e.stopPropagation();
    const text = `Check out our work: "${item.title}" (${item.category}). Contact ${businessName} for orders/inquiries!`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Search & Layout Control Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-slate-900 p-4 rounded-2xl border border-slate-800 shadow-md">
        
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className="w-full bg-slate-800/90 text-slate-100 placeholder-slate-400 text-sm rounded-xl pl-10 pr-4 py-2.5 border border-slate-700/80 focus:outline-none focus:border-amber-500 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
            >
              Clear
            </button>
          )}
        </div>

        {/* View Switcher */}
        <div className="flex items-center gap-2 self-end md:self-auto">
          <div className="flex items-center bg-slate-800 p-1 rounded-xl border border-slate-700">
            <button
              onClick={() => setViewMode('grid')}
              title="Grid View"
              className={`p-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-amber-500 text-slate-950 shadow-sm font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('compact')}
              title="List View"
              className={`p-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                viewMode === 'compact'
                  ? 'bg-amber-500 text-slate-950 shadow-sm font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-700">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
              : 'bg-slate-800/80 hover:bg-slate-800 text-slate-300 border border-slate-700/80'
          }`}
        >
          {t('allCategories')} ({items.length})
        </button>

        <button
          onClick={() => setSelectedCategory('featured')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
            selectedCategory === 'featured'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
              : 'bg-slate-800/80 hover:bg-slate-800 text-slate-300 border border-slate-700/80'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{t('featuredOnly')}</span>
        </button>

        <button
          onClick={() => setSelectedCategory('beforeAfter')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
            selectedCategory === 'beforeAfter'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
              : 'bg-slate-800/80 hover:bg-slate-800 text-slate-300 border border-slate-700/80'
          }`}
        >
          <ArrowRightLeft className="w-3.5 h-3.5" />
          <span>{t('beforeAfterOnly')}</span>
        </button>

        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'bg-slate-800/80 hover:bg-slate-800 text-slate-300 border border-slate-700/80'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Work Grid List */}
      {filteredItems.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center max-w-lg mx-auto space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center mx-auto">
            <Layers className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-100">{t('noItemsFound')}</h3>
          <button
            onClick={onOpenAddModal}
            className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-all cursor-pointer"
          >
            {t('addWork')}
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredItems.map((item) => {
              const mainImg = item.images[0] || item.afterImage || item.beforeImage || '';
              const hasBeforeAfter = Boolean(item.beforeImage && item.afterImage);

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => onSelectWork(item)}
                  className="group bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden hover:border-slate-700 transition-all shadow-md hover:shadow-xl flex flex-col cursor-pointer"
                >
                  {/* Card Image */}
                  <div className="relative h-56 w-full bg-slate-950 overflow-hidden">
                    <img
                      src={mainImg}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Category Overlay */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 flex-wrap">
                      <span className="bg-slate-900/90 text-amber-400 text-[11px] font-bold px-2.5 py-1 rounded-lg border border-slate-700/80 backdrop-blur-sm">
                        {item.category}
                      </span>
                      {hasBeforeAfter && (
                        <span className="bg-indigo-600/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-lg backdrop-blur-sm flex items-center gap-1">
                          <ArrowRightLeft className="w-3 h-3" />
                          Before & After
                        </span>
                      )}
                      {item.featured && (
                        <span className="bg-amber-500 text-slate-950 text-[10px] font-extrabold px-2 py-0.5 rounded-lg flex items-center gap-0.5">
                          ⭐ Featured
                        </span>
                      )}
                    </div>

                    {/* Action buttons overlay */}
                    <div className="absolute top-3 right-3 flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={(e) => handleShareWork(e, item)}
                        title="Share on WhatsApp"
                        className="p-2 rounded-xl bg-slate-900/80 hover:bg-emerald-600 text-emerald-400 hover:text-white backdrop-blur-sm transition-all cursor-pointer"
                      >
                        <Share2 className="w-4 h-4" />
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onEditWork(item);
                        }}
                        title={t('editWork')}
                        className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 backdrop-blur-sm transition-all cursor-pointer"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (confirm(t('deleteConfirm'))) {
                            onDeleteWork(item.id);
                          }
                        }}
                        title={t('delete')}
                        className="p-2 rounded-xl bg-slate-900/80 hover:bg-rose-600 text-rose-400 hover:text-white backdrop-blur-sm transition-all cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Photo count indicator */}
                    {item.images.length > 1 && (
                      <div className="absolute bottom-3 right-3 bg-slate-900/80 text-slate-200 text-xs px-2 py-1 rounded-md border border-slate-700/80 backdrop-blur-sm font-medium">
                        {item.images.length} Photos
                      </div>
                    )}
                  </div>

                  {/* Card Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="font-bold text-base text-slate-100 group-hover:text-amber-400 transition-colors line-clamp-1">
                        {item.title}
                      </h3>
                      <p className="text-slate-400 text-xs mt-1.5 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Metadata footer */}
                    <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                      <div className="flex items-center gap-3">
                        {item.location && (
                          <span className="flex items-center gap-1 truncate max-w-[120px]">
                            <MapPin className="w-3.5 h-3.5 text-slate-500" />
                            {item.location}
                          </span>
                        )}
                        {item.date && (
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-slate-500" />
                            {item.date}
                          </span>
                        )}
                      </div>

                      {item.price && (
                        <span className="font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20">
                          {item.price}
                        </span>
                      )}
                    </div>

                    {/* Tags */}
                    {item.tags && item.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {item.tags.slice(0, 3).map((tag, idx) => (
                          <span
                            key={idx}
                            className="bg-slate-800 text-slate-400 text-[10px] px-2 py-0.5 rounded-md flex items-center gap-1"
                          >
                            <Tag className="w-2.5 h-2.5" />
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      ) : (
        /* Compact List View */
        <div className="space-y-3">
          {filteredItems.map((item) => {
            const mainImg = item.images[0] || item.afterImage || item.beforeImage || '';
            return (
              <div
                key={item.id}
                onClick={() => onSelectWork(item)}
                className="group bg-slate-900 border border-slate-800 rounded-2xl p-3 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-slate-700 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <img
                    src={mainImg}
                    alt={item.title}
                    className="w-20 h-20 rounded-xl object-cover bg-slate-950 flex-shrink-0"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-amber-400 text-xs font-bold bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20">
                        {item.category}
                      </span>
                      {item.featured && <span className="text-xs text-amber-400">⭐ Featured</span>}
                    </div>
                    <h3 className="font-bold text-slate-100 text-sm sm:text-base group-hover:text-amber-400 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-slate-400 text-xs line-clamp-1 max-w-lg">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800 w-full sm:w-auto justify-end">
                  {item.price && (
                    <span className="font-bold text-amber-400 text-sm mr-2">{item.price}</span>
                  )}
                  <button
                    onClick={(e) => handleShareWork(e, item)}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-emerald-600 text-emerald-400 hover:text-white transition-all cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onEditWork(item);
                    }}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all cursor-pointer"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (confirm(t('deleteConfirm'))) onDeleteWork(item.id);
                    }}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-rose-600 text-rose-400 hover:text-white transition-all cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
