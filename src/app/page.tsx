import Link from "next/link";
import { ArrowRight, ShieldCheck, LayoutDashboard, Zap, Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-indigo-100 uppercase">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-50 rounded-full blur-[120px] opacity-60 animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-50 rounded-full blur-[120px] opacity-60 animate-pulse delay-700" />
      </div>

      <nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
            <LayoutDashboard className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-black tracking-tighter text-indigo-900">RANKRAZE<span className="text-indigo-600 font-medium">ADMIN</span></span>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/login" className="text-sm font-bold text-gray-600 hover:text-indigo-600 transition-colors uppercase tracking-widest">
            Sign In
          </Link>
          <Link href="/register" className="px-5 py-2.5 bg-indigo-600 text-white text-sm font-bold rounded-full hover:bg-indigo-700 transition-all shadow-md hover:shadow-xl hover:-translate-y-0.5 uppercase tracking-widest">
            Get Started
          </Link>
        </div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-8 pt-20 pb-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10 animate-slideUp">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black tracking-[0.2em] uppercase ring-1 ring-indigo-100 ring-inset">
              <Sparkles className="w-3 h-3" />
              Next-Gen Management
            </div>
            
            <h1 className="text-7xl xl:text-8xl font-black text-gray-900 tracking-tighter leading-[0.9] uppercase">
              Command <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-indigo-400">
                Your Digital
              </span> <br />
              Presence.
            </h1>

            <p className="text-xl text-gray-500 font-medium max-w-lg leading-relaxed normal-case">
              The ultimate central nervous system for Rankraze. Manage blogs, careers, and analytics with precision.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link 
                href="/login" 
                className="group px-8 py-5 bg-indigo-600 text-white rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-200 hover:shadow-indigo-300 hover:-translate-y-1 tracking-widest"
              >
                ENTER DASHBOARD
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                href="/register" 
                className="px-8 py-5 bg-white text-gray-900 border-2 border-gray-100 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:bg-gray-50 transition-all tracking-widest"
              >
                CREATE ACCOUNT
              </Link>
            </div>

            <div className="flex items-center gap-12 pt-8 border-t border-gray-100">
              <div className="flex flex-col">
                <span className="text-3xl font-black text-indigo-900">100%</span>
                <span className="text-xs font-bold text-gray-400 tracking-widest uppercase">Reliability</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-black text-indigo-900">SSL</span>
                <span className="text-xs font-bold text-gray-400 tracking-widest uppercase">Secured</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-black text-indigo-900">24/7</span>
                <span className="text-xs font-bold text-gray-400 tracking-widest uppercase">Intelligence</span>
              </div>
            </div>
          </div>

          <div className="hidden lg:block relative animate-fadeIn delay-300">
            {/* Visual Representation of Admin Panel UI */}
            <div className="relative bg-white rounded-[2.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] border border-gray-100 p-8 overflow-hidden aspect-[4/3]">
              <div className="absolute top-0 left-0 w-full h-12 bg-gray-50/50 border-b border-gray-100 flex items-center px-6 gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </div>
              
              <div className="mt-12 space-y-6">
                 <div className="h-8 w-1/3 bg-gray-100 rounded-lg animate-pulse" />
                 <div className="grid grid-cols-2 gap-4">
                    <div className="h-32 bg-indigo-50/50 rounded-2xl border border-indigo-100 p-4">
                      <div className="w-8 h-8 bg-indigo-100 rounded-lg mb-4" />
                      <div className="h-4 w-2/3 bg-indigo-200/50 rounded mb-2" />
                      <div className="h-6 w-1/2 bg-indigo-600 rounded" />
                    </div>
                    <div className="h-32 bg-gray-50 rounded-2xl border border-gray-100 p-4">
                      <div className="w-8 h-8 bg-gray-100 rounded-lg mb-4" />
                      <div className="h-4 w-2/3 bg-gray-200 rounded mb-2" />
                      <div className="h-6 w-1/2 bg-gray-400 rounded" />
                    </div>
                 </div>
                 <div className="h-48 bg-gray-50 rounded-2.5xl border border-gray-100" />
              </div>

              {/* Float Cards */}
              <div className="absolute top-1/4 -right-8 w-48 bg-white p-4 rounded-2xl shadow-2xl border border-gray-100 animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">Status</div>
                    <div className="text-xs font-black text-gray-900 leading-tight">ACTIVE NODE</div>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-1/4 -left-8 w-48 bg-white p-4 rounded-2xl shadow-2xl border border-gray-100 animate-float delay-1000">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">Speed</div>
                    <div className="text-xs font-black text-gray-900 leading-tight">ULTRA FAST</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="absolute -z-10 -bottom-12 -right-12 w-96 h-96 bg-indigo-100/50 rounded-full blur-3xl" />
          </div>
        </div>
      </main>

      <footer className="relative z-10 py-12 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs font-bold text-gray-400 tracking-widest uppercase">
            © 2026 Rankraze Digital Solutions. All Rights Reserved.
          </p>
          <div className="flex gap-8">
            <Link href="#" className="text-xs font-bold text-gray-400 hover:text-indigo-600 transition-colors uppercase tracking-widest">Privacy</Link>
            <Link href="#" className="text-xs font-bold text-gray-400 hover:text-indigo-600 transition-colors uppercase tracking-widest">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
