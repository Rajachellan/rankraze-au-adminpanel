"use client";
import { useState } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  ChevronDown,
  LogOutIcon,
  NotebookPen,
  LayoutDashboard,
  LayoutGrid,
  MoreHorizontal,
  Grid3x2,
  Globe,
  Instagram,
  Newspaper,
  SquareActivity,
  Briefcase,
  GraduationCap,
  Phone,
} from "lucide-react";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openPortfolio, setOpenPortfolio] = useState(false);
  const [openCase, setOpenCase] = useState(false);
  const [openPort, setOpenport] = useState(false);

  const closeSidebar = () => setIsOpen(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 bg-white p-2 rounded-lg shadow-lg border border-gray-100"
      >
        <Menu size={24} className="text-gray-900" />
      </button>
      {isOpen && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 md:hidden transition-opacity"
        />
      )}
      <aside
        className={`fixed md:static top-0 left-0 z-50 h-screen w-64 bg-white border-r border-gray-100 flex flex-col
        transform transition-all duration-300 ease-in-out shadow-xl md:shadow-none
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0`}
      >
        <div className="p-6 font-bold text-2xl border-b border-gray-100 flex justify-between items-center bg-slate-900 text-white">
          <div className="flex items-center gap-2">
            <span className="bg-blue-600 p-1.5 rounded-lg">
              <LayoutGrid size={20} className="text-white" />
            </span>
            <span className="tracking-tight">Admin<span className="text-blue-400">Pro</span></span>
          </div>
          <button
            onClick={closeSidebar}
            className="md:hidden text-white/70 hover:text-white"
          >
            <X size={22} />
          </button>
        </div>
        
        <nav className="flex flex-col flex-1 p-4 space-y-1 text-gray-600 overflow-y-auto custom-scrollbar">
          <Link 
            href="/admin" 
            onClick={closeSidebar} 
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50 hover:text-blue-700 transition-all duration-200 group"
          >
            <LayoutDashboard size={20} className="group-hover:text-blue-600" /> 
            <span className="font-medium">Dashboard</span>
          </Link>

          <Link 
            href="/admin/blogs" 
            onClick={closeSidebar} 
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50 hover:text-blue-700 transition-all duration-200 group"
          >
            <Grid3x2 size={20} className="group-hover:text-blue-600" /> 
            <span className="font-medium">Blogs</span>
          </Link>

          <Link 
            href="/admin/contact-us" 
            onClick={closeSidebar} 
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50 hover:text-blue-700 transition-all duration-200 group"
          >
            <Phone size={20} className="group-hover:text-blue-600" /> 
            <span className="font-medium">Leads</span>
          </Link>

          <div>
            <button
              onClick={() => setOpenPortfolio(!openPortfolio)}
              className="w-full flex items-center p-3 rounded-xl hover:bg-blue-50 hover:text-blue-700 transition-all duration-200 group"
            >
              <div className="flex items-center gap-3">
                <LayoutGrid size={20} className="group-hover:text-blue-600" /> 
                <span className="font-medium">Portfolio</span>
              </div>
              <ChevronDown
                size={16}
                className={`ml-auto transition-transform duration-200 ${openPortfolio ? "rotate-180" : ""}`}
              />
            </button>

            <div className={`${openPortfolio ? "max-h-40 opacity-100" : "max-h-0 opacity-0"} overflow-hidden transition-all duration-300 ml-4 space-y-1`}>
              <Link onClick={closeSidebar} href="/admin/portfolio/website-portfolio" className="flex gap-3 p-2.5 text-sm rounded-lg hover:bg-gray-50 hover:text-blue-600 transition-colors">
                <Globe size={16} /> Website Portfolio
              </Link>
              <Link onClick={closeSidebar} href="/admin/portfolio/social-media-marketing-portfolio" className="flex gap-3 p-2.5 text-sm rounded-lg hover:bg-gray-50 hover:text-blue-600 transition-colors">
                <Instagram size={16} /> Social Media Marketing
              </Link>
            </div>
          </div>

          <div>
            <button
              onClick={() => setOpenCase(!openCase)}
              className="w-full flex items-center p-3 rounded-xl hover:bg-blue-50 hover:text-blue-700 transition-all duration-200 group"
            >
              <div className="flex items-center gap-3">
                <NotebookPen size={20} className="group-hover:text-blue-600" /> 
                <span className="font-medium">Case Study</span>
              </div>
              <ChevronDown
                size={16}
                className={`ml-auto transition-transform duration-200 ${openCase ? "rotate-180" : ""}`}
              />
            </button>

            <div className={`${openCase ? "max-h-40 opacity-100" : "max-h-0 opacity-0"} overflow-hidden transition-all duration-300 ml-4 space-y-1`}>
              <Link onClick={closeSidebar} href="/admin/casestudy&activity/casestudies" className="flex gap-3 p-2.5 text-sm rounded-lg hover:bg-gray-50 hover:text-blue-600 transition-colors">
                <Newspaper size={16} /> Case Studies
              </Link>
              <Link onClick={closeSidebar} href="/admin/casestudy&activity/csr-activities" className="flex gap-3 p-2.5 text-sm rounded-lg hover:bg-gray-50 hover:text-blue-600 transition-colors">
                <SquareActivity size={16} /> CSR Activities
              </Link>
            </div>
          </div>

          <div>
            <button
              onClick={() => setOpenport(!openPort)}
              className="w-full flex items-center p-3 rounded-xl hover:bg-blue-50 hover:text-blue-700 transition-all duration-200 group"
            >
              <div className="flex items-center gap-3">
                <MoreHorizontal size={20} className="group-hover:text-blue-600" /> 
                <span className="font-medium">Others</span>
              </div>
              <ChevronDown
                size={16}
                className={`ml-auto transition-transform duration-200 ${openPort ? "rotate-180" : ""}`}
              />
            </button>

            <div className={`${openPort ? "max-h-60 opacity-100" : "max-h-0 opacity-0"} overflow-hidden transition-all duration-300 ml-4 space-y-1`}>
              <Link onClick={closeSidebar} href="/admin/careers" className="flex gap-3 p-2.5 text-sm rounded-lg hover:bg-gray-50 hover:text-blue-600 transition-colors">
                <Briefcase size={16} /> Careers
              </Link>
              <Link onClick={closeSidebar} href="/admin/internship" className="flex gap-3 p-2.5 text-sm rounded-lg hover:bg-gray-50 hover:text-blue-600 transition-colors">
                <GraduationCap size={16} /> Internship
              </Link>
            </div>
          </div>
          
          <div className="pt-4 mt-auto">
            <button
              onClick={() => {
                document.cookie =
                  "admin-auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
                window.location.href = "/login";
              }}
              className="w-full flex items-center justify-center gap-3 bg-red-50 text-red-600 p-3 rounded-xl hover:bg-red-100 hover:shadow-sm transition-all duration-200 font-semibold border border-red-100"
            >
              <LogOutIcon size={18} />
              Logout
            </button>
          </div>
        </nav>
      </aside>
    </>
  );
}
