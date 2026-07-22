import React from 'react';
import { Search, Bell, HelpCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 flex h-20 w-full items-center justify-between border-b border-slate-200/80 bg-white/95 px-6 backdrop-blur-md shadow-2xs">
      {/* Search Input */}
      <div className="relative w-72 md:w-80">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <Input
          type="text"
          placeholder="Search employees, policies, leaves..."
          className="pl-10 text-xs md:text-sm bg-slate-50 border-slate-200 focus-visible:bg-white focus-visible:ring-[#801b1b]"
        />
      </div>

      {/* Nav Actions */}
      <div className="flex items-center gap-3">
        <Button variant="outline" size="icon" className="relative text-slate-600 hover:text-[#801b1b] border-slate-200 hover:bg-red-50/50">
          <HelpCircle className="h-4 w-4" />
        </Button>

        <Button variant="outline" size="icon" className="relative text-slate-600 hover:text-[#801b1b] border-slate-200 hover:bg-red-50/50">
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#55b32b] ring-2 ring-white" />
        </Button>

        <div className="flex items-center gap-3 pl-3 border-l border-slate-200">
          <Avatar>
            <AvatarFallback className="bg-[#801b1b] text-white font-extrabold text-xs shadow-2xs">
              SJ
            </AvatarFallback>
          </Avatar>
          <div className="hidden flex-col sm:flex">
            <span className="text-xs font-extrabold text-slate-900 leading-none">Sarah Jenkins</span>
            <span className="text-[11px] font-semibold text-slate-500 mt-0.5">Senior Developer</span>
          </div>
        </div>
      </div>
    </header>
  );
}
