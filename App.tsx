
import React from 'react';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Dashboard />
      </main>
      <footer className="py-6 px-8 text-center text-slate-400 text-sm border-t border-slate-200 bg-white">
        &copy; {new Date().getFullYear()} ProAdmin Dashboard. All rights reserved.
      </footer>
    </div>
  );
};

export default App;
