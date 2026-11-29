'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Search,
  MessageCircle,
  Phone,
  ShieldCheck,
  Building,
  CheckCheck,
  Send,
  ArrowLeft,
  Calendar,
  X,
  Paperclip,
  Check,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '@/lib/auth/AuthContext';

interface ChatMessage {
  id: string;
  sender: 'me' | 'other';
  text: string;
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
}

interface ChatThread {
  id: string;
  userName: string;
  userRole: string;
  userAvatar: string;
  propertyTitle: string;
  propertyImage: string;
  propertyLocality: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
  phone: string;
  messages: ChatMessage[];
}

const INITIAL_THREADS: ChatThread[] = [
  {
    id: 'thread-01',
    userName: 'Mr. Rajesh Sharma',
    userRole: 'Verified Homeowner',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    propertyTitle: 'The Grand Horizon Sea-View Luxury Apartment',
    propertyImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=200&auto=format&fit=crop&q=80',
    propertyLocality: 'Bandra West, Mumbai',
    lastMessage: 'Your visit for tomorrow at 2:00 PM is confirmed! I will be at Flat 402.',
    timestamp: '2:30 PM',
    unreadCount: 1,
    phone: '+91 98201 54321',
    messages: [
      {
        id: 'm1',
        sender: 'me',
        text: 'Hi Mr. Sharma, I am interested in Flat 402 at Grand Horizon. Is it available from next month?',
        timestamp: '1:45 PM',
        status: 'read',
      },
      {
        id: 'm2',
        sender: 'other',
        text: 'Hello! Yes, it is fully vacant and ready for immediate possession with zero brokerage.',
        timestamp: '1:50 PM',
        status: 'read',
      },
      {
        id: 'm3',
        sender: 'me',
        text: 'Can we schedule a walkthrough tomorrow around 2 PM to check the kitchen and balcony?',
        timestamp: '2:15 PM',
        status: 'read',
      },
      {
        id: 'm4',
        sender: 'other',
        text: 'Your visit for tomorrow at 2:00 PM is confirmed! I will be at Flat 402.',
        timestamp: '2:30 PM',
        status: 'delivered',
      },
    ],
  },
  {
    id: 'thread-02',
    userName: 'Ananya Deshmukh',
    userRole: 'Flatmate Match (92% VibeMatch)',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    propertyTitle: 'Sunny Heights 3BHK Sharing',
    propertyImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=200&auto=format&fit=crop&q=80',
    propertyLocality: 'Andheri West, Mumbai',
    lastMessage: 'Hey! Loved your profile. Are you comfortable with quiet weekdays and vegetarian cooking?',
    timestamp: 'Yesterday',
    unreadCount: 0,
    phone: '+91 98192 11223',
    messages: [
      {
        id: 'm10',
        sender: 'other',
        text: 'Hey! Loved your profile. Are you comfortable with quiet weekdays and vegetarian cooking?',
        timestamp: 'Yesterday',
        status: 'read',
      },
    ],
  },
];

export default function ChatHubPage() {
  const { user } = useAuth();
  const [threads, setThreads] = useState<ChatThread[]>(INITIAL_THREADS);
  const [activeThreadId, setActiveThreadId] = useState<string>('thread-01');
  const [messageInput, setMessageInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileThreadOpen, setMobileThreadOpen] = useState(false);

  const activeThread = threads.find((t) => t.id === activeThreadId) || threads[0];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim() || !activeThread) return;

    const newMessage: ChatMessage = {
      id: `m-${Date.now()}`,
      sender: 'me',
      text: messageInput.trim(),
      timestamp: 'Just now',
      status: 'sent',
    };

    setThreads((prev) =>
      prev.map((t) => {
        if (t.id === activeThread.id) {
          return {
            ...t,
            lastMessage: messageInput.trim(),
            timestamp: 'Just now',
            messages: [...t.messages, newMessage],
          };
        }
        return t;
      })
    );

    setMessageInput('');
  };

  const filteredThreads = threads.filter(
    (t) =>
      t.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.propertyTitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182230] pb-24 md:pb-8">
      {/* Header */}
      <section className="bg-[#001741] text-white py-5 px-4 sm:px-6 border-b border-white/10">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-xl sm:text-2xl font-black text-white">REHVO Direct Chat</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[10px] font-black uppercase">
              End-to-End Secure
            </span>
          </div>
          <Link
            href="/visits"
            className="text-xs font-bold text-slate-300 hover:text-white flex items-center gap-1.5 transition"
          >
            <Calendar className="w-4 h-4 text-[#F97316]" />
            <span>My Visits</span>
          </Link>
        </div>
      </section>

      {/* Main Dual Pane App Container */}
      <main className="max-w-[1280px] mx-auto px-3 sm:px-6 pt-4">
        <div className="bg-white rounded-[24px] border border-[#D9E0E8] shadow-sm overflow-hidden flex h-[78vh] min-h-[550px]">
          {/* ===================================================================
              LEFT PANE: CONVERSATION THREADS LIST
             =================================================================== */}
          <div
            className={`w-full md:w-[360px] lg:w-[400px] border-r border-[#D9E0E8] flex flex-col shrink-0 ${
              mobileThreadOpen ? 'hidden md:flex' : 'flex'
            }`}
          >
            {/* Search Bar */}
            <div className="p-3.5 border-b border-[#D9E0E8]">
              <div className="relative">
                <Search className="w-4 h-4 text-[#5B6573] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search chats or properties..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-[#F5F7FA] border border-[#D9E0E8] text-xs focus:outline-none focus:border-[#F97316]"
                />
              </div>
            </div>

            {/* Thread Items */}
            <div className="flex-1 overflow-y-auto divide-y divide-[#D9E0E8]">
              {filteredThreads.map((thread) => {
                const isActive = thread.id === activeThreadId;
                return (
                  <button
                    key={thread.id}
                    type="button"
                    onClick={() => {
                      setActiveThreadId(thread.id);
                      setMobileThreadOpen(true);
                    }}
                    className={`w-full p-4 text-left transition flex items-start gap-3 cursor-pointer ${
                      isActive ? 'bg-[#FFF7ED]' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="relative w-11 h-11 rounded-2xl overflow-hidden shrink-0 bg-slate-100">
                      <Image
                        src={thread.userAvatar}
                        alt={thread.userName}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="text-xs font-black text-[#182230] truncate">
                          {thread.userName}
                        </span>
                        <span className="text-[10px] text-[#5B6573] shrink-0 font-medium">
                          {thread.timestamp}
                        </span>
                      </div>

                      <p className="text-[11px] font-semibold text-[#F97316] truncate">
                        {thread.propertyTitle}
                      </p>

                      <p className="text-xs text-[#5B6573] truncate mt-0.5">{thread.lastMessage}</p>
                    </div>

                    {thread.unreadCount > 0 && (
                      <span className="w-5 h-5 rounded-full bg-[#F97316] text-white text-[10px] font-black flex items-center justify-center shrink-0">
                        {thread.unreadCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ===================================================================
              RIGHT PANE: ACTIVE CONVERSATION ROOM
             =================================================================== */}
          <div
            className={`flex-1 flex flex-col bg-[#F5F7FA] ${
              !mobileThreadOpen ? 'hidden md:flex' : 'flex'
            }`}
          >
            {activeThread ? (
              <>
                {/* Chat Room Top Bar */}
                <div className="p-3.5 sm:p-4 bg-white border-b border-[#D9E0E8] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <button
                      type="button"
                      onClick={() => setMobileThreadOpen(false)}
                      className="md:hidden w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-[#182230] flex items-center justify-center"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>

                    <div className="relative w-10 h-10 rounded-2xl overflow-hidden shrink-0 bg-slate-100">
                      <Image
                        src={activeThread.userAvatar}
                        alt={activeThread.userName}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h3 className="text-sm font-black text-[#182230] truncate">
                          {activeThread.userName}
                        </h3>
                        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      </div>
                      <p className="text-[11px] text-[#5B6573] truncate">
                        {activeThread.userRole} &bull; {activeThread.propertyLocality}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={`tel:${activeThread.phone}`}
                      className="h-9 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#182230] text-xs font-bold flex items-center gap-1.5 transition"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Call</span>
                    </a>
                    <Link
                      href="/visits"
                      className="h-9 px-3 rounded-xl bg-[#001741] hover:bg-[#0B1F3A] text-white text-xs font-bold flex items-center gap-1.5 transition shadow-2xs"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Schedule Visit</span>
                    </Link>
                  </div>
                </div>

                {/* Property Context Pill Banner */}
                <div className="bg-[#FFF7ED] border-b border-[#FED7AA] px-4 py-2 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 truncate">
                    <Building className="w-3.5 h-3.5 text-[#F97316] shrink-0" />
                    <span className="font-bold text-[#001741] truncate">{activeThread.propertyTitle}</span>
                  </div>
                  <span className="text-[10px] font-black uppercase text-[#F97316] shrink-0">
                    Direct Homeowner
                  </span>
                </div>

                {/* Message Feed */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {activeThread.messages.map((msg) => {
                    const isMe = msg.sender === 'me';
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                      >
                        <div
                          className={`max-w-[80%] sm:max-w-[70%] p-3.5 rounded-2xl text-xs leading-relaxed shadow-2xs ${
                            isMe
                              ? 'bg-[#001741] text-white rounded-br-xs'
                              : 'bg-white text-[#182230] border border-[#D9E0E8] rounded-bl-xs'
                          }`}
                        >
                          <p className={isMe ? 'text-white' : 'text-[#182230]'}>{msg.text}</p>
                          <div
                            className={`flex items-center justify-end gap-1 mt-1 text-[9.5px] ${
                              isMe ? 'text-slate-200' : 'text-[#5B6573]'
                            }`}
                          >
                            <span>{msg.timestamp}</span>
                            {isMe && <CheckCheck className="w-3 h-3 text-[#F97316]" />}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Message Input Bar */}
                <form
                  onSubmit={handleSendMessage}
                  className="p-3 bg-white border-t border-[#D9E0E8] flex items-center gap-2"
                >
                  <input
                    type="text"
                    placeholder="Type your message..."
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    className="flex-1 px-4 py-2.5 rounded-xl bg-[#F5F7FA] border border-[#D9E0E8] text-xs focus:outline-none focus:border-[#F97316]"
                  />
                  <button
                    type="submit"
                    className="h-10 w-10 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white flex items-center justify-center transition shrink-0 shadow-sm"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-center p-6">
                <div>
                  <MessageCircle className="w-12 h-12 text-[#5B6573] mx-auto mb-2" />
                  <p className="text-xs font-bold text-[#5B6573]">Select a conversation to start chatting</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
