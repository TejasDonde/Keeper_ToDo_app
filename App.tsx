
import React, { useState, useContext, useEffect } from 'react';
import { AppProvider, AppContext } from './contexts/AppContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import NotesView from './views/NotesView';
import RemindersView from './views/RemindersView';
import ArchiveView from './views/ArchiveView';
import TrashView from './views/TrashView';
import LabelView from './views/LabelView';
import SearchView from './views/SearchView';
import EditNoteModal from './components/EditNoteModal';
import LabelManagerModal from './components/LabelManagerModal';
import ToastContainer from './components/ToastContainer';

const AppContent: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth > 768);
  const { currentView, selectedNote, isLabelManagerOpen } = useContext(AppContext);

  useEffect(() => {
    if (window.innerWidth <= 768) {
      setIsSidebarOpen(false);
    }
  }, [currentView]);


  const renderView = () => {
    if (currentView.type === 'search') return <SearchView />;
    if (currentView.type === 'label') return <LabelView labelId={currentView.id} />;
    
    switch (currentView.id) {
      case 'notes':
        return <NotesView />;
      case 'reminders':
        return <RemindersView />;
      case 'archive':
        return <ArchiveView />;
      case 'trash':
        return <TrashView />;
      default:
        return <NotesView />;
    }
  };

  return (
    <div className="h-screen w-screen text-gray-800 dark:text-gray-200 bg-white dark:bg-gray-800 overflow-hidden">
      {isSidebarOpen && <div onClick={() => setIsSidebarOpen(false)} className="fixed inset-0 bg-black/40 z-20 md:hidden" />}
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      <div className={`h-full flex flex-col transition-all duration-300 ease-in-out ${isSidebarOpen ? 'md:ml-64' : 'md:ml-0'}`}>
        <Header toggleSidebar={() => setIsSidebarOpen(prev => !prev)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto bg-gray-50 dark:bg-gray-900/50">
          {renderView()}
        </main>
      </div>
      {selectedNote && <EditNoteModal />}
      {isLabelManagerOpen && <LabelManagerModal />}
      <ToastContainer />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
