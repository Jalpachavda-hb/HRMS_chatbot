import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  Briefcase,
  FileCheck,
  PlusCircle,
  Download,
  Receipt,
  Sparkles,
  ArrowUpRight,
  BellRing
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function Dashboard() {
  const [punchedIn, setPunchedIn] = useState(true);

  const togglePunch = () => {
    setPunchedIn(!punchedIn);
  };

  return (
    <main className="flex flex-1 w-full flex-col gap-8 p-6 md:p-8 bg-slate-50/60">
      {/* Hackberry Softech Hero Banner */}
      <section className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden rounded-3xl bg-gradient-to-r from-[#801b1b] via-[#942020] to-[#701515] p-8 text-white shadow-xl shadow-red-950/15 border border-red-900/40">
        {/* Glow Effects */}
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#55b32b]/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#55b32b] px-3.5 py-1 text-xs font-extrabold text-white shadow-2xs">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Hackberry HR Portal</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            Welcome back, Sarah! 👋
          </h1>
          <p className="text-xs md:text-sm font-medium text-red-100 max-w-xl">
            Here's your daily summary. You have <span className="font-extrabold text-white underline decoration-[#55b32b] decoration-2">2 pending approval requests</span> and 1 team member away on leave.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-3">
          <div className="flex items-center gap-2.5 rounded-2xl bg-white/10 backdrop-blur-md px-4 py-2.5 text-xs font-bold text-white border border-white/20 shadow-inner">
            <Calendar className="h-4 w-4 text-[#55b32b]" />
            <span>Tuesday, 21 July 2026</span>
          </div>
        </div>
      </section>

      {/* Stats Cards (Hackberry Brand Colors) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1 - Maroon Accent */}
        <Card className="border border-red-100 bg-white shadow-2xs hover:border-[#801b1b]/40 hover:shadow-xs transition-all">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#801b1b]">Casual Leave Balance</span>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-[#801b1b]">
                <Calendar className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-4">
              <span className="text-3xl font-extrabold text-slate-900 tracking-tight">14 Days</span>
              <p className="text-xs font-bold text-slate-600 mt-1 flex items-center gap-1">
                <span>8 days used</span> • <span>22 annual max</span>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Card 2 - Leaf Green Accent */}
        <Card className="border border-green-100 bg-white shadow-2xs hover:border-[#55b32b]/40 hover:shadow-xs transition-all">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#3d851e]">Hours Logged (Week)</span>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-[#3d851e]">
                <Clock className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-4">
              <span className="text-3xl font-extrabold text-slate-900 tracking-tight">38.5 Hrs</span>
              <p className="text-xs font-bold text-[#3d851e] mt-1 flex items-center gap-1">
                <ArrowUpRight className="h-3.5 w-3.5" />
                <span>+2.5 hrs vs last week</span>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Card 3 - Charcoal Accent */}
        <Card className="border border-slate-200 bg-white shadow-2xs hover:border-slate-300 hover:shadow-xs transition-all">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#4A4A4A]">Sick Leave</span>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-[#4A4A4A]">
                <Briefcase className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-4">
              <span className="text-3xl font-extrabold text-slate-900 tracking-tight">6 Days</span>
              <p className="text-xs font-bold text-slate-500 mt-1">Available for use this year</p>
            </div>
          </CardContent>
        </Card>

        {/* Card 4 - Amber Accent */}
        <Card className="border border-amber-100 bg-white shadow-2xs hover:border-amber-300 hover:shadow-xs transition-all">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-700">Pending Approvals</span>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                <FileCheck className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-4">
              <span className="text-3xl font-extrabold text-slate-900 tracking-tight">2 Pending</span>
              <p className="text-xs font-bold text-amber-700 mt-1">Leave & Expense Claim</p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Quick Actions */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-900">
            <Sparkles className="h-5 w-5 text-[#801b1b]" />
            <span>Frequent Actions</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button
            variant="outline"
            className="h-auto flex items-center justify-start gap-4 p-4 text-left font-bold text-slate-900 border-slate-200/80 bg-white hover:border-[#801b1b] hover:bg-red-50/50 group transition-all rounded-2xl"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#801b1b] group-hover:bg-[#801b1b] group-hover:text-white transition-colors">
              <PlusCircle className="h-5 w-5" />
            </div>
            <div>
              <span className="text-sm font-extrabold block text-slate-900">Apply for Leave</span>
              <span className="text-[11px] font-semibold text-slate-500 block">Submit time off request</span>
            </div>
          </Button>

          <Button
            variant="outline"
            onClick={togglePunch}
            className="h-auto flex items-center justify-start gap-4 p-4 text-left font-bold text-slate-900 border-slate-200/80 bg-white hover:border-[#801b1b] hover:bg-red-50/50 group transition-all rounded-2xl"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-50 text-[#3d851e] group-hover:bg-[#55b32b] group-hover:text-white transition-colors">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <span className="text-sm font-extrabold block text-slate-900">{punchedIn ? 'Clock Out Now' : 'Clock In Now'}</span>
              <span className="text-[11px] font-semibold text-slate-500 block">{punchedIn ? 'Logged in at 09:15 AM' : 'Shift not started'}</span>
            </div>
          </Button>

          <Button
            variant="outline"
            className="h-auto flex items-center justify-start gap-4 p-4 text-left font-bold text-slate-900 border-slate-200/80 bg-white hover:border-[#801b1b] hover:bg-red-50/50 group transition-all rounded-2xl"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[#4A4A4A] group-hover:bg-[#4A4A4A] group-hover:text-white transition-colors">
              <Download className="h-5 w-5" />
            </div>
            <div>
              <span className="text-sm font-extrabold block text-slate-900">Download Payslip</span>
              <span className="text-[11px] font-semibold text-slate-500 block">July 2026 statement</span>
            </div>
          </Button>

          <Button
            variant="outline"
            className="h-auto flex items-center justify-start gap-4 p-4 text-left font-bold text-slate-900 border-slate-200/80 bg-white hover:border-[#801b1b] hover:bg-red-50/50 group transition-all rounded-2xl"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700 group-hover:bg-amber-600 group-hover:text-white transition-colors">
              <Receipt className="h-5 w-5" />
            </div>
            <div>
              <span className="text-sm font-extrabold block text-slate-900">Claim Expenses</span>
              <span className="text-[11px] font-semibold text-slate-500 block">Reimbursements & travel</span>
            </div>
          </Button>
        </div>
      </section>

      {/* Two Column Layout Widgets */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Widget */}
        <Card className="flex flex-col border border-slate-200/90 bg-white shadow-2xs rounded-2xl">
          <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-slate-100">
            <CardTitle className="text-base text-slate-900">Today's Attendance & Shift</CardTitle>
            <Button variant="link" className="h-auto p-0 text-xs font-bold text-[#801b1b]">
              Shift Details
            </Button>
          </CardHeader>
          <CardContent className="flex-1 space-y-5 pt-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-red-100 bg-red-50/40 p-5">
              <div className="flex items-center gap-3.5">
                <span className={`h-3.5 w-3.5 rounded-full ${punchedIn ? 'bg-[#55b32b] ring-4 ring-green-100' : 'bg-amber-500 ring-4 ring-amber-100'}`} />
                <div>
                  <span className="text-sm font-extrabold text-slate-900 block">
                    {punchedIn ? 'Active Work Shift' : 'Off Clock'}
                  </span>
                  <span className="text-xs font-medium text-slate-600">
                    {punchedIn ? 'Punched in at 09:15 AM (Regular Shift)' : 'Not currently logged in'}
                  </span>
                </div>
              </div>

              <Button
                variant={punchedIn ? "default" : "green"}
                size="sm"
                onClick={togglePunch}
                className="px-5 font-extrabold text-xs"
              >
                {punchedIn ? 'Clock Out' : 'Clock In'}
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
                <span className="text-xs font-bold text-slate-500 block">Scheduled Shift</span>
                <span className="text-sm font-extrabold text-slate-900 mt-1 block">09:00 AM - 06:00 PM</span>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
                <span className="text-xs font-bold text-slate-500 block">Logged Break Time</span>
                <span className="text-sm font-extrabold text-slate-900 mt-1 block">1h 00m Logged</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* HR Announcements Feed */}
        <Card className="flex flex-col border border-slate-200/90 bg-white shadow-2xs rounded-2xl">
          <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <BellRing className="h-4 w-4 text-[#801b1b]" />
              <CardTitle className="text-base text-slate-900">HR Notice Board</CardTitle>
            </div>
            <Button variant="link" className="h-auto p-0 text-xs font-bold text-[#801b1b]">
              View All
            </Button>
          </CardHeader>
          <CardContent className="flex-1 space-y-4 pt-6">
            <div className="flex items-start gap-3.5 border-b border-slate-100 pb-4">
              <Badge variant="maroon" className="mt-0.5 shrink-0">POLICY UPDATE</Badge>
              <div className="space-y-1">
                <h4 className="text-xs font-extrabold text-slate-900 hover:text-[#801b1b] transition-colors cursor-pointer">
                  Q3 Performance Appraisal Cycle Open
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Self-evaluations are live until August 5th. Please submit your goals for Q3.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 border-b border-slate-100 pb-4">
              <Badge variant="green" className="mt-0.5 shrink-0">BENEFITS</Badge>
              <div className="space-y-1">
                <h4 className="text-xs font-extrabold text-slate-900 hover:text-[#801b1b] transition-colors cursor-pointer">
                  Annual Health Checkup Enrollment
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Free executive health checkups scheduled for next week. Book your preferred slot.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Badge variant="charcoal" className="mt-0.5 shrink-0">EVENTS</Badge>
              <div className="space-y-1">
                <h4 className="text-xs font-extrabold text-slate-900 hover:text-[#801b1b] transition-colors cursor-pointer">
                  Annual Townhall & Award Ceremony
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Join us this Friday at 4:00 PM for company updates & Q2 excellence awards.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
