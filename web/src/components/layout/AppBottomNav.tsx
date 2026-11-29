'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Compass, KeyRound, MessageCircle, User, Plus } from 'lucide-react';
import { useAuth } from '@/lib/auth/AuthContext';

export const AppBottomNav: React.FC = () => {
  const pathname = usePathname();
  const { isAuthenticated, unreadMessagesCount, profile } = useAuth();

  // Hide on certain full-screen flows if needed (like auth forms if desired, but good across web app)
  const isAuthPage = pathname === '/login' || pathname === '/signup';
  if (isAuthPage) return null;

  const isHome = pathname === '/';
  const isExplore = pathname.startsWith('/explore') || pathname.startsWith('/rent') || pathname === '/search';
  const isRentalOrOwner = pathname.startsWith('/rental') || pathname.startsWith('/owner');
  const isChat = pathname.startsWith('/chat');
  const isProfile = pathname.startsWith('/profile');

  // Determine rental link destination based on user profile role
  const isOwner = profile?.role === 'OWNER' || profile?.role === 'owner';
  const workspaceHref = isOwner ? '/owner' : '/rental';
  const workspaceLabel = isOwner ? 'Owner' : 'Rental';

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="md:hidden fixed bottom-3 inset-x-0 z-40 px-3 pointer-events-none select-none"
    >
      <div className="max-w-[420px] mx-auto flex items-center justify-between gap-2">
        {/* Main Floating Glass Capsule */}
        <div className="flex-1 pointer-events-auto bg-[#001741]/95 backdrop-blur-xl border border-white/20 shadow-2xl rounded-full px-2 py-1.5 flex items-center justify-around">
          {/* 1. Home */}
          <Link
            href="/"
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-full transition-all duration-200 ${
              isHome
                ? 'bg-[#F97316] text-white shadow-md'
                : 'text-white/75 hover:text-white hover:bg-white/10'
            }`}
          >
            <Home className="w-4 h-4 stroke-[2.2]" />
            <span className="text-[9.5px] font-bold tracking-tight mt-0.5">Home</span>
          </Link>

          {/* 2. Explore */}
          <Link
            href="/explore"
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-full transition-all duration-200 ${
              isExplore
                ? 'bg-[#F97316] text-white shadow-md'
                : 'text-white/75 hover:text-white hover:bg-white/10'
            }`}
          >
            <Compass className="w-4 h-4 stroke-[2.2]" />
            <span className="text-[9.5px] font-bold tracking-tight mt-0.5">Explore</span>
          </Link>

          {/* 3. Rental / Owner Workspace */}
          <Link
            href={workspaceHref}
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-full transition-all duration-200 ${
              isRentalOrOwner
                ? 'bg-[#F97316] text-white shadow-md'
                : 'text-white/75 hover:text-white hover:bg-white/10'
            }`}
          >
            <KeyRound className="w-4 h-4 stroke-[2.2]" />
            <span className="text-[9.5px] font-bold tracking-tight mt-0.5">{workspaceLabel}</span>
          </Link>

          {/* 4. Chat */}
          <Link
            href="/chat"
            className={`relative flex flex-col items-center justify-center py-1 px-2.5 rounded-full transition-all duration-200 ${
              isChat
                ? 'bg-[#F97316] text-white shadow-md'
                : 'text-white/75 hover:text-white hover:bg-white/10'
            }`}
          >
            <MessageCircle className="w-4 h-4 stroke-[2.2]" />
            <span className="text-[9.5px] font-bold tracking-tight mt-0.5">Chat</span>
            {unreadMessagesCount > 0 && (
              <span className="absolute top-0.5 right-1 w-2 h-2 rounded-full bg-[#F97316] ring-2 ring-[#001741]" />
            )}
          </Link>

          {/* 5. Profile */}
          <Link
            href={isAuthenticated ? '/profile' : '/login'}
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-full transition-all duration-200 ${
              isProfile
                ? 'bg-[#F97316] text-white shadow-md'
                : 'text-white/75 hover:text-white hover:bg-white/10'
            }`}
          >
            <User className="w-4 h-4 stroke-[2.2]" />
            <span className="text-[9.5px] font-bold tracking-tight mt-0.5">Profile</span>
          </Link>
        </div>

        {/* Quick Post Property Floating Button */}
        <Link
          href="/list-property"
          aria-label="List Property"
          className="pointer-events-auto h-11 w-11 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white flex items-center justify-center shadow-lg shadow-orange-950/40 border border-orange-400/40 active:scale-95 transition-all shrink-0"
        >
          <Plus className="w-5 h-5 stroke-[2.5]" />
        </Link>
      </div>
    </nav>
  );
};
