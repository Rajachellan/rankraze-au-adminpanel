"use client";

import { BarChart3, TrendingUp, FileText, Briefcase, FolderOpen, Award } from "lucide-react";

export default function AnalyticsPage() {
  // Sample data - in real app, this would come from your database
  const stats = [
    { title: "Total Blogs", count: 45, icon: FileText, color: "bg-blue-500", trend: "+12%" },
    { title: "Careers Posted", count: 18, icon: Briefcase, color: "bg-green-500", trend: "+8%" },
    { title: "Portfolio Items", count: 32, icon: FolderOpen, color: "bg-purple-500", trend: "+15%" },
    { title: "Case Studies", count: 12, icon: Award, color: "bg-orange-500", trend: "+5%" },
  ];

  const monthlyData = [
    { month: "Jan", blogs: 3, careers: 2, portfolio: 4, cases: 1 },
    { month: "Feb", blogs: 5, careers: 1, portfolio: 3, cases: 2 },
    { month: "Mar", blogs: 4, careers: 3, portfolio: 5, cases: 1 },
    { month: "Apr", blogs: 6, careers: 2, portfolio: 4, cases: 2 },
    { month: "May", blogs: 7, careers: 3, portfolio: 6, cases: 2 },
    { month: "Jun", blogs: 8, careers: 4, portfolio: 5, cases: 2 },
  ];

  const maxValue = Math.max(...monthlyData.flatMap(d => [d.blogs, d.careers, d.portfolio, d.cases]));

  return (
    <div className="animate-fadeIn">
      <div className="flex items-center gap-3 mb-6">
        <BarChart3 className="text-blue-600" size={32} />
        <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.title}
              className={`bg-white p-6 rounded-xl shadow-md hover:shadow-xl 
                transition-all duration-300 hover:-translate-y-1
                animate-slideUp delay-${(index + 1) * 100}`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="text-white" size={24} />
                </div>
                <span className="text-green-600 text-sm font-semibold flex items-center gap-1">
                  <TrendingUp size={16} />
                  {stat.trend}
                </span>
              </div>
              <h3 className="text-gray-500 text-sm mb-1">{stat.title}</h3>
              <p className="text-3xl font-bold text-gray-900">{stat.count}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Bar Chart */}
        <div className="bg-white p-6 rounded-xl shadow-md animate-slideUp delay-500">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Monthly Content Overview</h2>
          <div className="space-y-4">
            {monthlyData.map((data, index) => (
              <div key={data.month} className="animate-slideUp" style={{ animationDelay: `${600 + index * 50}ms` }}>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-sm font-medium text-gray-600 w-12">{data.month}</span>
                  <div className="flex-1 flex gap-1">
                    <div
                      className="bg-blue-500 h-8 rounded transition-all duration-500 hover:opacity-80"
                      style={{ width: `${(data.blogs / maxValue) * 100}%` }}
                      title={`Blogs: ${data.blogs}`}
                    />
                    <div
                      className="bg-green-500 h-8 rounded transition-all duration-500 hover:opacity-80"
                      style={{ width: `${(data.careers / maxValue) * 100}%` }}
                      title={`Careers: ${data.careers}`}
                    />
                    <div
                      className="bg-purple-500 h-8 rounded transition-all duration-500 hover:opacity-80"
                      style={{ width: `${(data.portfolio / maxValue) * 100}%` }}
                      title={`Portfolio: ${data.portfolio}`}
                    />
                    <div
                      className="bg-orange-500 h-8 rounded transition-all duration-500 hover:opacity-80"
                      style={{ width: `${(data.cases / maxValue) * 100}%` }}
                      title={`Cases: ${data.cases}`}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-500 rounded"></div>
              <span className="text-gray-600">Blogs</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span className="text-gray-600">Careers</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-purple-500 rounded"></div>
              <span className="text-gray-600">Portfolio</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-orange-500 rounded"></div>
              <span className="text-gray-600">Case Studies</span>
            </div>
          </div>
        </div>

        {/* Growth Chart */}
        <div className="bg-white p-6 rounded-xl shadow-md animate-slideUp delay-600">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Content Growth Trend</h2>
          <div className="relative h-64">
            <svg className="w-full h-full" viewBox="0 0 400 200">
              {/* Grid lines */}
              {[0, 1, 2, 3, 4].map((i) => (
                <line
                  key={i}
                  x1="0"
                  y1={i * 50}
                  x2="400"
                  y2={i * 50}
                  stroke="#e5e7eb"
                  strokeWidth="1"
                />
              ))}
              
              {/* Line chart */}
              <polyline
                points={monthlyData.map((d, i) => 
                  `${(i / (monthlyData.length - 1)) * 380 + 10},${200 - (d.blogs / maxValue) * 180}`
                ).join(" ")}
                fill="none"
                stroke="#3b82f6"
                strokeWidth="3"
                className="animate-[fadeIn_1s_ease-in-out]"
              />
              
              {/* Data points */}
              {monthlyData.map((d, i) => (
                <g key={i}>
                  <circle
                    cx={(i / (monthlyData.length - 1)) * 380 + 10}
                    cy={200 - (d.blogs / maxValue) * 180}
                    r="5"
                    fill="#3b82f6"
                    className="hover:r-7 transition-all cursor-pointer animate-scaleIn"
                    style={{ animationDelay: `${700 + i * 100}ms` }}
                  />
                  <text
                    x={(i / (monthlyData.length - 1)) * 380 + 10}
                    y="195"
                    textAnchor="middle"
                    className="text-xs fill-gray-600"
                  >
                    {d.month}
                  </text>
                </g>
              ))}
            </svg>
          </div>
          <p className="text-sm text-gray-500 mt-4 text-center">
            Total content items added over the last 6 months
          </p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white p-6 rounded-xl shadow-md animate-slideUp delay-700">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {[
            { action: "New blog post added", category: "Blogs", time: "2 hours ago", color: "bg-blue-100 text-blue-800" },
            { action: "Career position posted", category: "Careers", time: "5 hours ago", color: "bg-green-100 text-green-800" },
            { action: "Portfolio item updated", category: "Portfolio", time: "1 day ago", color: "bg-purple-100 text-purple-800" },
            { action: "Case study published", category: "Case Studies", time: "2 days ago", color: "bg-orange-100 text-orange-800" },
          ].map((activity, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg
                hover:bg-gray-100 transition-colors duration-200 animate-slideUp"
              style={{ animationDelay: `${800 + index * 50}ms` }}
            >
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${activity.color}`}>
                  {activity.category}
                </span>
                <span className="text-gray-700">{activity.action}</span>
              </div>
              <span className="text-sm text-gray-500">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
