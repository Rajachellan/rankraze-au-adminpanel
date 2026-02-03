"use client";

import Image from "next/image";
import { Mail, Phone, MapPin, Calendar, Edit, Settings, Award, TrendingUp } from "lucide-react";
import profile from "../../../assets/profile_pic.png";
import banner from "../../../assets/bannerr.jpg";

export default function ProfilePage() {
  return (
    <div className="animate-fadeIn">
      {/* Cover Image & Avatar Section */}
      <div className="relative w-full h-64 rounded-xl overflow-hidden mb-20 shadow-lg animate-slideDown">
        <Image
          src={banner}
          alt="Cover"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* Avatar */}
        <div className="absolute -bottom-16 left-8">
          <div className="relative">
            <div className="w-32 h-32 rounded-full border-4 border-white overflow-hidden shadow-xl
              hover:scale-105 transition-transform duration-300">
              <Image
                src={profile}
                alt="Profile"
                width={128}
                height={128}
                className="object-cover"
              />
            </div>
            <button className="absolute bottom-0 right-0 bg-blue-600 p-2 rounded-full text-white
              hover:bg-blue-700 transition-colors shadow-lg">
              <Edit size={16} />
            </button>
          </div>
        </div>

        {/* Edit Cover Button */}
        <button className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg
          text-gray-800 font-medium hover:bg-white transition-all shadow-lg flex items-center gap-2">
          <Edit size={16} />
          Edit Cover
        </button>
      </div>

      {/* Profile Info & Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Main Info Card */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6 animate-slideUp delay-100">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">User Name</h1>
              <p className="text-blue-600 font-semibold mb-1">Super Admin</p>
              <p className="text-gray-500 text-sm">Member since January 2024</p>
            </div>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700
              transition-all shadow-md hover:shadow-lg flex items-center gap-2">
              <Settings size={18} />
              Settings
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Mail className="text-blue-600" size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="text-sm font-medium text-gray-900">admin@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="bg-green-100 p-2 rounded-lg">
                <Phone className="text-green-600" size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-500">Phone</p>
                <p className="text-sm font-medium text-gray-900">+1 234 567 8900</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="bg-purple-100 p-2 rounded-lg">
                <MapPin className="text-purple-600" size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-500">Location</p>
                <p className="text-sm font-medium text-gray-900">Chennai, India</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="bg-orange-100 p-2 rounded-lg">
                <Calendar className="text-orange-600" size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-500">Joined</p>
                <p className="text-sm font-medium text-gray-900">Jan 15, 2024</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Card */}
        <div className="bg-white rounded-xl shadow-md p-6 animate-slideUp delay-200">
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp className="text-blue-600" size={20} />
            Activity Stats
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <span className="text-sm text-gray-600">Posts Created</span>
              <span className="text-xl font-bold text-blue-600">45</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <span className="text-sm text-gray-600">Total Views</span>
              <span className="text-xl font-bold text-green-600">12.5K</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
              <span className="text-sm text-gray-600">Engagement</span>
              <span className="text-xl font-bold text-purple-600">89%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-md p-6 animate-slideUp delay-300">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {[
              { action: "Published new blog post", time: "2 hours ago", color: "bg-blue-100 text-blue-800" },
              { action: "Updated portfolio item", time: "5 hours ago", color: "bg-purple-100 text-purple-800" },
              { action: "Added career posting", time: "1 day ago", color: "bg-green-100 text-green-800" },
              { action: "Completed case study", time: "2 days ago", color: "bg-orange-100 text-orange-800" },
            ].map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg
                  hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-sm text-gray-700">{activity.action}</span>
                </div>
                <span className="text-xs text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-white rounded-xl shadow-md p-6 animate-slideUp delay-400">
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Award className="text-yellow-500" size={20} />
            Achievements
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { title: "Top Contributor", icon: "🏆", color: "bg-yellow-50 border-yellow-200" },
              { title: "Content Master", icon: "📝", color: "bg-blue-50 border-blue-200" },
              { title: "Early Adopter", icon: "⭐", color: "bg-purple-50 border-purple-200" },
              { title: "Team Player", icon: "🤝", color: "bg-green-50 border-green-200" },
            ].map((achievement, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border-2 ${achievement.color} text-center
                  hover:scale-105 transition-transform cursor-pointer`}
              >
                <div className="text-3xl mb-2">{achievement.icon}</div>
                <p className="text-xs font-semibold text-gray-700">{achievement.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
