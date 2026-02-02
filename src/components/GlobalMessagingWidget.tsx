'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { MessagingInbox } from './MessagingInbox';

export function GlobalMessagingWidget() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  // Poll for unread count
  useEffect(() => {
    if (!user) return;

    const fetchUnreadCount = async () => {
      try {
        const response = await fetch('/api/conversations');
        if (response.ok) {
          const conversations = await response.json();
          // Sum up unread_count from all conversations
          const totalUnread = conversations.reduce((acc: number, conv: any) => acc + (conv.unread_count || 0), 0);
          setUnreadCount(totalUnread);
        }
      } catch (error) {
        // Silently fail for widget
        console.error('Widget sync error:', error);
      }
    };

    fetchUnreadCount();
    const interval = setInterval(fetchUnreadCount, 30000); // Check every 30s

    return () => clearInterval(interval);
  }, [user]);

  if (!user) return null;

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-lg transition-transform hover:scale-110 flex items-center justify-center group"
        aria-label="Messages"
      >
        <span className="text-2xl">💬</span>
        {unreadCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full border-2 border-white animate-pulse">
            {unreadCount}
          </span>
        )}
        <span className="absolute right-full mr-3 bg-gray-900 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap pointer-events-none">
          Messages
        </span>
      </button>

      {/* Popover / Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-end sm:justify-center pointer-events-none">
            {/* Backdrop for click-away */}
            <div 
                className="absolute inset-0 bg-black/20 pointer-events-auto" 
                onClick={() => setIsOpen(false)}
            ></div>

            {/* Content */}
            <div className="pointer-events-auto bg-white w-full sm:w-[450px] sm:h-[600px] h-[80vh] sm:rounded-lg shadow-2xl flex flex-col sm:mr-6 sm:mb-20 overflow-hidden relative animation-slide-up">
                <div className="flex justify-between items-center p-4 border-b bg-gray-50">
                    <h3 className="font-bold text-gray-800">Your Messages</h3>
                    <button 
                        onClick={() => setIsOpen(false)}
                        className="text-gray-500 hover:text-gray-700 hover:bg-gray-200 rounded-full p-1"
                    >
                        ✕
                    </button>
                </div>
                <div className="flex-1 overflow-auto bg-gray-50 custom-scrollbar">
                    {/* Reuse existing component but strip its container styling if needed or just letting it be */}
                     <div className="p-0">
                         <MessagingInbox currentUserId={user.id} />
                     </div>
                </div>
            </div>
        </div>
      )}
    </>
  );
}
