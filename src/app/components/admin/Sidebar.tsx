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
        className="md:hidden fixed top-4 left-4 z-50 bg-white p-2 rounded shadow"
      >
        <Menu size={24} />
      </button>
      {isOpen && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
        />
      )}
      <aside
        className={`fixed md:static top-0 left-0 z-50 h-screen w-64 bg-white shadow-lg flex flex-col
        transform transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0`}
      >
        <div className="p-6 font-bold text-2xl border-b flex justify-between items-center bg-blue-950 text-gray-300">
          Admin Panel
          <button
            onClick={closeSidebar}
            className="md:hidden"
          >
            <X size={22} />
          </button>
        </div>
        <nav className="flex flex-col flex-1 p-4 space-y-2 text-gray-900 ">
          <Link href="/admin" onClick={closeSidebar} className="flex items-center gap-2 p-2 rounded hover:bg-gray-100 hover:text-black">
            <LayoutDashboard size={22} /> Dashboard
          </Link>

          <Link href="/admin/blogs" onClick={closeSidebar} className="flex items-center gap-2 p-2 rounded hover:bg-gray-100 hover:text-black">
            <Grid3x2 size={22} /> Blogs
          </Link>
          <div>
            <button
              onClick={() => setOpenPortfolio(!openPortfolio)}
              className="w-full flex items-center p-2 rounded hover:bg-gray-100 hover:text-black"
            >
              <div className="flex items-center gap-2">
                <LayoutGrid size={22} /> Portfolio
              </div>
              <ChevronDown
                size={18}
                className={`ml-auto transition-transform ${openPortfolio ? "rotate-180" : ""}`}
              />
            </button>

            <div className={`${openPortfolio ? "block" : "hidden"} ml-4`}>
              <Link onClick={closeSidebar} href="/admin/portfolio/website-portfolio" className="flex gap-2 p-2 text-sm rounded hover:bg-gray-100 hover:text-black">
                <Globe size={18} /> Website Portfolio
              </Link>
              <Link onClick={closeSidebar} href="/admin/portfolio/social-media-marketing-portfolio" className="flex gap-2 p-2 text-sm rounded hover:bg-gray-100 hover:text-black">
                <Instagram size={18} /> Social Media Marketing
              </Link>
            </div>
          </div>
          <div>
            <button
              onClick={() => setOpenCase(!openCase)}
              className="w-full flex items-center p-2 rounded hover:bg-gray-100 hover:text-black"
            >
              <div className="flex items-center gap-2">
                <NotebookPen size={22} /> Case Study & Activity
              </div>
              <ChevronDown
                size={18}
                className={`ml-auto transition-transform ${openCase ? "rotate-180" : ""}`}
              />
            </button>

            <div className={`${openCase ? "block" : "hidden"} ml-4`}>
              <Link onClick={closeSidebar} href="/admin/casestudy&activity/casestudies" className="flex gap-2 p-2 text-sm rounded hover:bg-gray-100 hover:text-black">
                <Newspaper size={18} /> Case Studies
              </Link>
              <Link onClick={closeSidebar} href="/admin/casestudy&activity/csr-activities" className="flex gap-2 p-2 text-sm rounded hover:bg-gray-100 hover:text-black">
                <SquareActivity size={18} /> CSR Activities
              </Link>
            </div>
          </div>
          <div>
            <button
              onClick={() => setOpenport(!openPort)}
              className="w-full flex items-center p-2 rounded hover:bg-gray-100 hover:text-black"
            >
              <div className="flex items-center gap-2">
                <MoreHorizontal size={22} /> Others
              </div>
              <ChevronDown
                size={18}
                className={`ml-auto transition-transform ${openPort ? "rotate-180" : ""}`}
              />
            </button>

            <div className={`${openPort ? "block" : "hidden"} ml-4`}>
              <Link onClick={closeSidebar} href="/admin/careers" className="flex gap-2 p-2 text-sm rounded hover:bg-gray-100 hover:text-black">
                <Briefcase size={18} /> Careers
              </Link>
              <Link onClick={closeSidebar} href="/admin/internship" className="flex gap-2 p-2 text-sm rounded hover:bg-gray-100 hover:text-black">
                <GraduationCap size={18} /> Internship
              </Link>
              <Link onClick={closeSidebar} href="/admin/contact-us" className="flex gap-2 p-2 text-sm rounded hover:bg-gray-100 hover:text-black">
                <Phone size={18} /> Contact Us
              </Link>
            </div>
          </div>
          <div className="mt-auto">
            <button
              onClick={() => {
                document.cookie =
                  "admin-auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
                window.location.href = "/login";
              }}
              className="w-full flex items-center gap-2 bg-red-600 border-1 border-gray-300 text-white px-3 py-2 rounded hover:bg-red-800"
            >
              <LogOutIcon size={20} />
              Logout
            </button>
          </div>
        </nav>
      </aside>
    </>
  );
}
