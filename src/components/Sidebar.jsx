import React from 'react';
import {
  LayoutDashboard,
  UserCheck,
  CalendarDays,
  CreditCard,
  TrendingUp,
  Building2,
  BookOpen,
  LogOut,
  ChevronRight
} from 'lucide-react';

export default function Sidebar() {
  return (
    <aside className="sticky top-0 z-50 flex h-screen w-64 flex-col border-r border-slate-200/80 bg-white text-slate-800">
      {/* Brand Header with Hackberry Softech Logo Styling */}
      <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-6">
        {/* Hackberry Fruit Icon */}
        <div className="flex items-center gap-2">
          <svg width="34" height="34" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Green Leaves */}
            <path d="M22 18C22 18 24 8 32 6C32 6 34 16 26 18Z" fill="#55B32B"/>
            <path d="M24 19C24 19 28 14 34 14C34 14 33 21 27 21Z" fill="#61B72B"/>
            {/* Maroon Berries */}
            <circle cx="12" cy="27" r="6" fill="#801B1B"/>
            <circle cx="13" cy="26" r="1.5" fill="#FFFFFF" opacity="0.8"/>
            
            <circle cx="24" cy="27" r="6" fill="#801B1B"/>
            <circle cx="25" cy="26" r="1.5" fill="#FFFFFF" opacity="0.8"/>
            
            <circle cx="18" cy="17" r="6.5" fill="#801B1B"/>
            <circle cx="19" cy="16" r="1.5" fill="#FFFFFF" opacity="0.8"/>
            {/* Connecting Stems */}
            <path d="M12 27L18 17M24 27L18 17" stroke="#801B1B" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <div className="flex flex-col">
            <div className="flex items-baseline">
              <span className="text-base font-extrabold text-[#801B1B] tracking-tight">hackberry</span>
            </div>
            <span className="text-[10px] font-extrabold tracking-widest text-[#4A4A4A] uppercase leading-none mt-0.5">
              SOFTECH
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 space-y-1.5 px-3.5 py-6">
        <div className="px-3 pb-2 text-[10px] font-extrabold tracking-widest text-slate-400 uppercase">
          Main Menu
        </div>

        <a
          href="#dashboard"
          className="group flex items-center justify-between rounded-xl bg-gradient-to-r from-[#801b1b] to-[#992222] px-3.5 py-2.5 text-xs font-extrabold text-white shadow-md shadow-red-950/20 transition-all"
        >
          <div className="flex items-center gap-3">
            <LayoutDashboard className="h-4 w-4 text-white" />
            <span>Dashboard</span>
          </div>
          <ChevronRight className="h-3.5 w-3.5 text-white/80 group-hover:translate-x-0.5 transition-transform" />
        </a>

        <a
          href="#attendance"
          className="group flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-red-50/60 hover:text-[#801b1b] transition-all"
        >
          <div className="flex items-center gap-3">
            <UserCheck className="h-4 w-4 text-slate-400 group-hover:text-[#801b1b] transition-colors" />
            <span>Attendance</span>
          </div>
        </a>

        <a
          href="#leaves"
          className="group flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-red-50/60 hover:text-[#801b1b] transition-all"
        >
          <div className="flex items-center gap-3">
            <CalendarDays className="h-4 w-4 text-slate-400 group-hover:text-[#801b1b] transition-colors" />
            <span>Leave Request</span>
          </div>
        </a>

        <a
          href="#payroll"
          className="group flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-red-50/60 hover:text-[#801b1b] transition-all"
        >
          <div className="flex items-center gap-3">
            <CreditCard className="h-4 w-4 text-slate-400 group-hover:text-[#801b1b] transition-colors" />
            <span>Payroll & Slips</span>
          </div>
        </a>

        <div className="pt-6 px-3 pb-2 text-[10px] font-extrabold tracking-widest text-slate-400 uppercase">
          Organization
        </div>

        <a
          href="#performance"
          className="group flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-red-50/60 hover:text-[#801b1b] transition-all"
        >
          <div className="flex items-center gap-3">
            <TrendingUp className="h-4 w-4 text-slate-400 group-hover:text-[#801b1b] transition-colors" />
            <span>Performance</span>
          </div>
        </a>

        <a
          href="#directory"
          className="group flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-red-50/60 hover:text-[#801b1b] transition-all"
        >
          <div className="flex items-center gap-3">
            <Building2 className="h-4 w-4 text-slate-400 group-hover:text-[#801b1b] transition-colors" />
            <span>Team Directory</span>
          </div>
        </a>

        <a
          href="#policies"
          className="group flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-red-50/60 hover:text-[#801b1b] transition-all"
        >
          <div className="flex items-center gap-3">
            <BookOpen className="h-4 w-4 text-slate-400 group-hover:text-[#801b1b] transition-colors" />
            <span>HR Policies</span>
          </div>
        </a>
      </nav>

      {/* Sidebar Footer */}
      <div className="border-t border-slate-100 p-3.5">
        <a
          href="#logout"
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-bold text-red-600 hover:bg-red-50 transition-colors"
        >
          <LogOut className="h-4 w-4" />
          <span>Log Out</span>
        </a>
      </div>
    </aside>
  );
}
