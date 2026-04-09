"use client";
import { useEffect, useState } from "react";
import { 
  Users, 
  Eye, 
  Zap, 
  MessageSquare, 
  BookOpen, 
  ArrowUpRight,
  RefreshCw
} from "lucide-react";
import StatCard from "../components/admin/StatCard";
import { api } from "@/lib/api";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    leadsThisMonth: 0,
    totalLeads: 0,
    blogsThisMonth: 0,
    totalBlogs: 0,
    month: "",
    year: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const now = new Date();
  const [filter, setFilter] = useState({
    month: now.getMonth().toString(),
    year: now.getFullYear().toString()
  });

  useEffect(() => {
    fetchStats(filter.month, filter.year);
  }, [filter.month, filter.year]);

  const fetchStats = async (month?: string, year?: string) => {
    setLoading(true);
    setError(null);
    try {
      const query = (month && year) ? `?month=${month}&year=${year}` : "";
      const response = await api.get(`/stats${query}`);
      if (response.success) {
        setStats(response.data);
      } else {
        setError("Failed to load statistics");
      }
    } catch (error: any) {
      console.error("Failed to fetch dashboard stats:", error);
      setError(error.message || "Connection to API failed");
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilter(prev => ({ ...prev, [name]: value }));
  };

  const MONTHS = [
    "January", "February", "March", "April", "May", "June", 
    "July", "August", "September", "October", "November", "December"
  ];
  
  const YEARS = Array.from({ length: 5 }, (_, i) => (now.getFullYear() - 2 + i).toString());

  return (
    <div className="space-y-8 animate-fadeIn pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-gray-500 mt-1">
            Welcome back! Here's what's happening in {stats.month} {stats.year}.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex bg-white border border-gray-200 rounded-xl p-1 shadow-sm">
             <select
               name="month"
               value={filter.month}
               onChange={handleFilterChange}
               className="bg-transparent text-sm font-semibold text-gray-700 px-3 py-1.5 focus:outline-none cursor-pointer hover:bg-gray-50 rounded-lg transition-colors"
             >
               {MONTHS.map((m, i) => (
                 <option key={m} value={i}>{m}</option>
               ))}
             </select>
             <div className="w-px h-6 bg-gray-200 self-center mx-1"></div>
             <select
               name="year"
               value={filter.year}
               onChange={handleFilterChange}
               className="bg-transparent text-sm font-semibold text-gray-700 px-3 py-1.5 focus:outline-none cursor-pointer hover:bg-gray-50 rounded-lg transition-colors"
             >
               {YEARS.map(y => (
                 <option key={y} value={y}>{y}</option>
               ))}
             </select>
          </div>
          
          <button 
            onClick={() => fetchStats(filter.month, filter.year)}
            disabled={loading}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm active:scale-95 disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl text-sm font-medium animate-fadeIn">
          ⚠️ {error}. Please ensure the backend server is running.
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Leads" 
          value={loading ? "..." : `${stats.leadsThisMonth} / ${stats.totalLeads}`} 
          icon={MessageSquare} 
          color="blue"
          trend={`${stats.month} / Total`} 
          trendUp={true}
        />
        <StatCard 
          title="Blogs" 
          value={loading ? "..." : `${stats.blogsThisMonth} / ${stats.totalBlogs}`} 
          icon={BookOpen} 
          color="purple" 
          trend={`${stats.month} / Total`}
          trendUp={true}
        />
        <StatCard 
          title="Unique Visitors" 
          value="1,245" 
          icon={Users} 
          color="orange" 
          trend="+18%"
          trendUp={true}
        />
        <StatCard 
          title="Page Views" 
          value="5,782" 
          icon={Eye} 
          color="green" 
          trend="+2.4%"
          trendUp={true}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity Section (Placeholder for future) */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-900">Recent Insights</h3>
            <button className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1">
              View All <ArrowUpRight size={14} />
            </button>
          </div>
          
          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                  <Zap size={20} />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-gray-900 group-hover:text-blue-600 transition-colors">System performance optimal</h4>
                  <p className="text-xs text-gray-500 mt-0.5">Automated check completed successfully 2 hours ago.</p>
                </div>
                <span className="text-xs text-gray-400">2h ago</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions/Stats Summary */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 text-white shadow-lg shadow-blue-200">
            <h3 className="text-lg font-bold mb-2">Pro Tip</h3>
            <p className="text-blue-50 text-sm leading-relaxed opacity-90">
              Keep your blogs updated regularly to increase visitor engagement by up to 40% this month.
            </p>
            <button className="mt-4 w-full py-2.5 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-xl text-sm font-bold transition-colors">
              Create New Blog
            </button>
          </div>
          
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-sm font-bold text-gray-900 mb-4">Storage Usage</h3>
            <div className="w-full bg-gray-100 rounded-full h-2 mb-2">
              <div className="bg-blue-600 h-2 rounded-full w-[65%]"></div>
            </div>
            <div className="flex justify-between items-center text-xs text-gray-500">
              <span>6.5 GB of 10 GB</span>
              <span className="font-bold text-gray-900">65%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
