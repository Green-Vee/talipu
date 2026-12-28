
"use client";

import React from "react";
import { Search, Plus, Menu } from "lucide-react";
import NotificationPopover from "./NotificationPopover";
import { NotificationItem } from "./types";

interface TopBarProps {
  id?: any;
  title?: string;
  activeTab?: string;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  notifications: NotificationItem[];
  showNotifications: boolean;
  setShowNotifications: (show: boolean) => void;
  markAllAsRead: () => void;
  onOpenAddModal?: () => void;
  onToggleSidebar?: () => void;
}

export default function TopBar({
  title,
  activeTab,
  searchQuery,
  setSearchQuery,
  notifications,
  showNotifications,
  setShowNotifications,
  markAllAsRead,
  onOpenAddModal,
  onToggleSidebar,
}: TopBarProps) {
  const displayTitle = title || activeTab || "Dashboard";

  return (
    <header className="h-16 md:h-20 bg-white/80 backdrop-blur-md border-b border-pink-100 px-3 sm:px-5 lg:px-8 flex items-center justify-between shrink-0 z-20 gap-3">

      {/* Left: Mobile Menu + Page Title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Open navigation menu"
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl text-gray-700 hover:bg-pink-50 transition"
        >
          <Menu size={22} />
        </button>

        <h1 className="text-lg md:text-2xl font-bold text-gray-900 truncate">
          {displayTitle}
        </h1>
      </div>

      {/* Right: Search, Notifications and Actions */}
      <div className="flex items-center gap-2 sm:gap-4 shrink-0">

        {/* Search */}
        <div className="relative w-28 sm:w-48 md:w-64">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search..."
            aria-label="Search"
            className="w-full pl-9 pr-3 py-2 bg-pink-50/50 border border-pink-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-pink-400/50 transition"
          />
        </div>

        {/* Notifications */}
        <NotificationPopover
          notifications={notifications}
          showNotifications={showNotifications}
          setShowNotifications={setShowNotifications}
          markAllAsRead={markAllAsRead}
        />

        {/* Add Product */}
        {onOpenAddModal && (
          <button
            type="button"
            onClick={onOpenAddModal}
            className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-pink-500 hover:bg-pink-600 text-white font-medium rounded-xl text-xs sm:text-sm transition shadow-md shadow-pink-200"
          >
            <Plus size={17} />
            <span className="hidden sm:inline">Add Product</span>
          </button>
        )}
      </div>
    </header>
  );
}
