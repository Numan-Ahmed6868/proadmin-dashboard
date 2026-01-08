
import React, { useState, useEffect } from 'react';
import StatCard from '../components/StatCard';
import UserTable from '../components/UserTable';
import { User, StatData } from '../types';
import { GoogleGenAI } from "@google/genai";

const Dashboard: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [stats, setStats] = useState<StatData[]>([]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiSummary, setAiSummary] = useState<string | null>(null);

  // Initial Mock Data
  useEffect(() => {
    setStats([
      { title: 'Total Users', value: '12,482', change: 12.5, type: 'users' },
      { title: 'New Orders', value: '843', change: -2.4, type: 'orders' },
      { title: 'Revenue', value: '$45,290.00', change: 18.2, type: 'revenue' },
    ]);

    setUsers([
      { id: '1', name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active', joinedDate: '2023-10-12' },
      { id: '2', name: 'Jane Smith', email: 'jane@company.org', role: 'Editor', status: 'Active', joinedDate: '2023-11-05' },
      { id: '3', name: 'Mike Johnson', email: 'mike.j@domain.net', role: 'User', status: 'Inactive', joinedDate: '2023-11-20' },
      { id: '4', name: 'Sarah Wilson', email: 'sarah@web.io', role: 'User', status: 'Pending', joinedDate: '2023-12-01' },
      { id: '5', name: 'Robert Brown', email: 'robert.b@corp.com', role: 'Editor', status: 'Active', joinedDate: '2023-12-10' },
    ]);
  }, []);

  const generateAiInsights = async () => {
    if (!process.env.API_KEY) {
      setAiSummary("API Key not configured. AI insights are disabled.");
      return;
    }

    setIsAiLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Based on these dashboard stats: Total Users: 12,482 (up 12.5%), New Orders: 843 (down 2.4%), Revenue: $45,290 (up 18.2%). Provide a concise 2-sentence business summary and one actionable recommendation.`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });
      
      setAiSummary(response.text || "No insights available at this time.");
    } catch (error) {
      console.error("AI Error:", error);
      setAiSummary("Failed to generate AI insights. Please try again later.");
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto">
      <header className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Dashboard Overview</h1>
          <p className="text-slate-500">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
            Download Report
          </button>
          <button className="px-4 py-2 bg-indigo-600 rounded-lg text-sm font-semibold text-white hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200">
            + New Task
          </button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <StatCard key={idx} data={stat} />
        ))}
      </div>

      {/* AI Insights Section */}
      <div className="mb-8 bg-indigo-50 border border-indigo-100 rounded-2xl p-6 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="flex h-2 w-2 rounded-full bg-indigo-500"></span>
            <h3 className="text-indigo-900 font-bold text-sm uppercase tracking-wider">AI Strategy Engine</h3>
          </div>
          {aiSummary ? (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
              <p className="text-indigo-800 text-sm leading-relaxed mb-4">{aiSummary}</p>
              <button 
                onClick={() => setAiSummary(null)}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800"
              >
                Clear Insights
              </button>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-indigo-700 text-sm">Unlock data-driven recommendations powered by Gemini AI.</p>
              <button 
                onClick={generateAiInsights}
                disabled={isAiLoading}
                className="whitespace-nowrap px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-full hover:bg-indigo-700 disabled:opacity-50 transition-all flex items-center gap-2"
              >
                {isAiLoading ? (
                  <>
                    <svg className="animate-spin h-3 w-3 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Thinking...
                  </>
                ) : (
                  <>
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Generate Insights
                  </>
                )}
              </button>
            </div>
          )}
        </div>
        {/* Subtle decorative elements */}
        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-indigo-100 rounded-full blur-2xl opacity-50"></div>
        <div className="absolute right-12 -top-8 w-16 h-16 bg-white rounded-full blur-xl opacity-30"></div>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <UserTable users={users} />
        </div>
        
        {/* Activity Feed or Secondary Info */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <h2 className="text-lg font-bold text-slate-800 mb-6">Recent Activity</h2>
          <div className="space-y-6">
            {[
              { text: 'System Update Completed', time: '2h ago', icon: '⚡', color: 'bg-blue-50 text-blue-500' },
              { text: 'New server location added', time: '5h ago', icon: '🌍', color: 'bg-indigo-50 text-indigo-500' },
              { text: 'User limit reached for Trial', time: '8h ago', icon: '⚠️', color: 'bg-amber-50 text-amber-500' },
              { text: 'Payment gateway refreshed', time: '1d ago', icon: '💳', color: 'bg-emerald-50 text-emerald-500' },
            ].map((activity, i) => (
              <div key={i} className="flex gap-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm ${activity.color}`}>
                  {activity.icon}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-700">{activity.text}</p>
                  <p className="text-xs text-slate-400">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-2 text-sm font-semibold text-slate-500 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
            View All Activity
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
