

import Link from "next/link";
import { Search } from "lucide-react";
import Image from "next/image";
import Alarm from "../../../assets/alarm.gif";
import profile from "../../../assets/profile_pic.png";
import DarkModeToggle from "../DarkModeToggle";

export default function Navbar() {
  return (
    <header className="w-full shadow p-4 flex flex-wrap md:flex-nowrap items-center justify-between gap-3
     text-gray-800">
      <h2 className="text-md font-bold whitespace-nowrap">
        Dashboard
      </h2>
      <div className="flex items-center gap-3 md:gap-4 ml-auto">
        <div className="hidden md:flex items-center relative group">
          <span className="absolute left-3 text-gray-500 group-focus-within:text-blue-600 
            transition-colors duration-300">
            <Search size={20} strokeWidth={2} />
          </span>
          <input
            type="text"
            placeholder="Search here..."
            className="pl-10 pr-4 py-2.5 bg-white border-2 border-gray-300 rounded-lg
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            hover:border-gray-400 transition-all duration-300 w-64
            text-gray-800 placeholder-gray-500 shadow-sm hover:shadow-md"
          />
        </div>
        <div className="border-1 border-gray-800 rounded-lg"> 
        <Image
          src={Alarm}
          alt="Alarm"
          width={25}
          height={25}
          unoptimized
          className="rounded-lg cursor-pointer"
        />
        </div>
        <Link href="/admin/profile" className="flex items-center gap-2">
          <div className="h-10 w-10 border-1 border-gray-400 rounded-full flex items-center justify-center">
            <Image
              src={profile}
              alt="Profile"
              width={40}
              height={40}
              unoptimized
              className="rounded-full"
            />
          </div>
          <div className="hidden lg:block">
            <h2 className="text-sm text-gray-800 font-medium whitespace-nowrap">
              User Name
            </h2>
            <h3 className="text-xs text-gray-800 whitespace-nowrap">
              Super Admin
            </h3>
          </div>
        </Link>
        {/* <DarkModeToggle /> */}
      </div>
    </header>
  );
}
