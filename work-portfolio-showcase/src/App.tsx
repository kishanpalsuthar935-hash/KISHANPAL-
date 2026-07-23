import React, { useState, useEffect } from 'react';
import { WorkItem, UserProfile, Language } from './types/portfolio';
import {
  getAllWorkItems,
  saveWorkItem,
  deleteWorkItem,
  getUserProfile,
  saveUserProfile,
  saveAllWorkItems,
} from './utils/db';
import { Navbar } from './components/Navbar';
import { ProfileHeader } from './components/ProfileHeader';
import { WorkGrid } from './components/WorkGrid';
import { WorkUploadModal } from './components/WorkUploadModal';
import { WorkDetailModal } from './components/WorkDetailModal';
import { ProfileEditModal } from './components/ProfileEditModal';

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    return (localStorage.getItem('app_lang') as Language) || 'hinglish';
  });

  const [items, setItems] = useState<WorkItem[]>([]);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<WorkItem | null>(null);
  const [selectedDetailItem, setSelectedDetailItem] = useState<WorkItem | null>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('app_lang', language);
  }, [language]);

  // Load data from IndexedDB on startup
  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const [loadedItems, loadedProfile] = await Promise.all([
          getAllWorkItems(),
          getUserProfile(),
        ]);
        setItems(loadedItems);
        setProfile(loadedProfile);
      } catch (err) {
        console.error('Error loading data', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  const handleSaveWorkItem = async (item: WorkItem) => {
    await saveWorkItem(item);
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.id === item.id);
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = item;
        return updated;
      }
      return [item, ...prev];
    });
    setEditingItem(null);
  };

  const handleDeleteWorkItem = async (id: string) => {
    await deleteWorkItem(id);
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const handleSaveProfile = async (updated: UserProfile) => {
    await saveUserProfile(updated);
    setProfile(updated);
  };

  // Export JSON backup
  const handleExportBackup = () => {
    const data = {
      version: 1,
      exportedAt: new Date().toISOString(),
      profile,
      workItems: items,
    };
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Work_Portfolio_Backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Import JSON backup
  const handleImportBackup = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const content = e.target?.result as string;
        const parsed = JSON.parse(content);
        if (parsed.workItems && Array.isArray(parsed.workItems)) {
          await saveAllWorkItems(parsed.workItems);
          setItems(parsed.workItems);
        }
        if (parsed.profile) {
          await saveUserProfile(parsed.profile);
          setProfile(parsed.profile);
        }
        alert('Backup data restored successfully!');
      } catch {
        alert('Invalid backup file structure.');
      }
    };
    reader.readAsText(file);
  };

  if (isLoading || !profile) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-amber-500 animate-pulse flex items-center justify-center text-slate-950 font-bold text-xl">
          W
        </div>
        <p className="text-sm font-semibold text-slate-400">Loading Work Portfolio...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950">
      
      {/* Top Navbar */}
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
        onOpenAddModal={() => {
          setEditingItem(null);
          setIsAddModalOpen(true);
        }}
        onOpenProfileModal={() => setIsProfileModalOpen(true)}
        phone={profile.phone}
        whatsapp={profile.whatsapp}
        businessName={profile.name}
      />

      {/* Main Profile Header Banner */}
      <ProfileHeader
        profile={profile}
        language={language}
        onEditProfile={() => setIsProfileModalOpen(true)}
        totalProjects={items.length}
        onExportBackup={handleExportBackup}
        onImportBackup={handleImportBackup}
      />

      {/* Main Portfolio Grid */}
      <main className="pb-16">
        <WorkGrid
          items={items}
          language={language}
          onSelectWork={(item) => setSelectedDetailItem(item)}
          onEditWork={(item) => {
            setEditingItem(item);
            setIsAddModalOpen(true);
          }}
          onDeleteWork={handleDeleteWorkItem}
          onOpenAddModal={() => {
            setEditingItem(null);
            setIsAddModalOpen(true);
          }}
          businessName={profile.name}
        />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-8 px-4 text-center text-xs space-y-2">
        <p className="font-semibold text-slate-300">
          © {new Date().getFullYear()} {profile.name} — Work Showcase & Portfolio
        </p>
        <p className="text-slate-500">
          Upload, manage, and share photos of your craftsmanship and services with clients.
        </p>
      </footer>

      {/* Upload / Edit Work Modal */}
      <WorkUploadModal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setEditingItem(null);
        }}
        onSave={handleSaveWorkItem}
        editingItem={editingItem}
        language={language}
      />

      {/* Detail Lightbox Modal */}
      <WorkDetailModal
        item={selectedDetailItem}
        onClose={() => setSelectedDetailItem(null)}
        profile={profile}
        language={language}
      />

      {/* Profile Edit Modal */}
      <ProfileEditModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        profile={profile}
        onSave={handleSaveProfile}
        language={language}
      />

    </div>
  );
}
