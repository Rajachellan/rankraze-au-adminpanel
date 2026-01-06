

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
        <div className="hidden md:flex items-center">
          <span className="inline-flex items-center px-3 py-2 border border-r-0 border-gray-600 rounded-l-md">
            <Search size={24} strokeWidth={1}  />
          </span>
          <input
            type="text"
            placeholder="Search here..."
            className="px-3 py-2 bg-transparent border border-gray-600 rounded-r-md
            focus:outline-none focus:ring-1 focus:ring-gray-800 text-gray-800 placeholder-gray-800"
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
