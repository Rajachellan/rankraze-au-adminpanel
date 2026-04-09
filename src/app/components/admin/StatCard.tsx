"use client";
import { LucideIcon } from "lucide-react";
import React from "react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color: string;
  trend?: string;
  trendUp?: boolean;
}

export default function StatCard({ title, value, icon: Icon, color, trend, trendUp }: StatCardProps) {
  return (
    <div className="relative overflow-hidden bg-white p-6 rounded-2xl shadow-sm border border-gray-100 
      hover:shadow-md transition-all duration-300 group">
      {/* Decorative Gradient Background */}
      <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-10 group-hover:scale-150 transition-transform duration-500 bg-${color}-500`} />
      
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-gray-900 tracking-tight">{value}</h3>
          
          {trend && (
            <div className="mt-2 flex items-center space-x-1">
              <span className={`text-xs font-semibold ${trendUp ? 'text-green-600' : 'text-blue-600'}`}>
                {trend}
              </span>
              <span className="text-xs text-gray-400">from last month</span>
            </div>
          )}
        </div>
        
        <div className={`p-3 rounded-xl bg-gray-50 group-hover:bg-${color}-50 transition-colors duration-300`}>
          <Icon className={`w-6 h-6 text-gray-400 group-hover:text-${color}-600 transition-colors duration-300`} />
        </div>
      </div>
    </div>
  );
}
