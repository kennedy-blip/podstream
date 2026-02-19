import { useState } from 'react';
import { HomePage } from './pages/HomePage';
import { AnalyticsDashboard } from './pages/AnalyticsDashboard';
import { ListenPage } from './pages/ListenPage';
import { Navigation } from './components/Navigation';

export function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'listen' | 'analytics'>('home');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <main className="pt-20">
        {currentPage === 'home' && <HomePage setCurrentPage={setCurrentPage} />}
        {currentPage === 'listen' && <ListenPage />}
        {currentPage === 'analytics' && <AnalyticsDashboard />}
      </main>
    </div>
  );
}
