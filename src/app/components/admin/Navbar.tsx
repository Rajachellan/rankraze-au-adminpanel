

import Link from "next/link";
import { Search } from "lucide-react";
import Image from "next/image";
import Alarm from "../../../assets/alarm.gif";
import profile from "../../../assets/profile_pic.png";
import DarkModeToggle from "../DarkModeToggle";

export default function Navbar() {
  return (
    <header className="w-full bg-white/80 backdrop-blur-md border-b border-gray-100 p-4 sticky top-0 z-30 transition-all duration-300">
      <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-bold text-gray-900 tracking-tight hidden md:block">
            Overview
          </h2>
        </div>

        <div className="flex items-center gap-3 md:gap-6 ml-auto">
          <div className="hidden md:flex items-center relative group min-w-[300px]">
            <span className="absolute left-3.5 text-gray-400 group-focus-within:text-blue-600 transition-colors duration-200">
              <Search size={18} strokeWidth={2.5} />
            </span>
            <input
              type="text"
              placeholder="Search analytics, blogs..."
              className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-transparent rounded-xl
              focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500
              hover:bg-gray-100 transition-all duration-200
              text-sm text-gray-800 placeholder-gray-400"
            />
          </div>

          <div className="flex items-center gap-2 md:gap-4 border-l border-gray-100 pl-4 md:pl-6">
            <div className="p-2 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors relative">
              <Image
                src={Alarm}
                alt="Notifications"
                width={20}
                height={20}
                unoptimized
                className="opacity-70 group-hover:opacity-100"
              />
              <span className="absolute top-2 right-2 w-2 h-2 bg-blue-600 rounded-full border-2 border-white"></span>
            </div>

            <Link href="/admin/profile" className="flex items-center gap-3 group">
              <div className="hidden lg:block text-right">
                <h2 className="text-sm text-gray-900 font-bold whitespace-nowrap group-hover:text-blue-600 transition-colors">
                  Aatif
                </h2>
                <h3 className="text-[10px] text-gray-400 font-bold tracking-wider uppercase">
                  Super Admin
                </h3>
              </div>
              <div className="h-10 w-10 p-0.5 border-2 border-blue-100 rounded-full group-hover:border-blue-500 transition-all duration-300 overflow-hidden shadow-sm">
                <Image
                  src={profile}
                  alt="Profile"
                  width={40}
                  height={40}
                  unoptimized
                  className="rounded-full object-cover"
                />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
