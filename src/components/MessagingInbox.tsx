'use client';

import { useState, useEffect } from 'react';
import { MessagingModal } from './MessagingModal';

interface Conversation {
  id: string;
  subject: string;
  sender_id: string;
  recipient_id: string;
  other_user_email: string;
  other_user_name: string;
  unread_count: number;
  last_message_at: string;
  created_at: string;
}

interface MessagingInboxProps {
  currentUserId: string;
}

export function MessagingInbox({ currentUserId }: MessagingInboxProps) {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);

  useEffect(() => {
    const fetchConversations = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch('/api/conversations', {
          credentials: 'include',
        });

        if (response.status === 404) {
          // No conversations found - this is OK
          setConversations([]);
          return;
        }

        if (!response.ok) {
          // For 500 or other errors, silently fail to prevent blocking the dashboard
          console.warn('Failed to fetch conversations:', response.status);
          setConversations([]);
          return;
        }

        const data = await response.json();
        setConversations(data || []);
      } catch (err) {
        console.error('Error fetching conversations:', err);
        // Don't show error, just empty state - messaging is secondary feature
        setConversations([]);
      } finally {
        setLoading(false);
      }
    };

    fetchConversations();
  }, []);

  const unreadCount = conversations.reduce((sum, conv) => sum + (conv.unread_count || 0), 0);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <p className="mt-3 text-gray-600">Loading messages...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
        <p className="text-red-800 font-semibold">{error}</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow">
      {/* Header */}
      <div className="border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Messages</h2>
          {unreadCount > 0 && (
            <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
              {unreadCount} new
            </span>
          )}
        </div>
      </div>

      {/* Conversations List */}
      {conversations.length === 0 ? (
        <div className="p-6 text-center">
          <div className="text-4xl mb-3">💬</div>
          <p className="text-gray-600 font-medium">No messages yet</p>
          <p className="text-gray-500 text-sm mt-1">When you connect with students, conversations will appear here</p>
        </div>
      ) : (
        <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
          {conversations.map((conversation) => (
            <button
              key={conversation.id}
              onClick={() => setSelectedConversation(conversation)}
              className="w-full text-left p-4 hover:bg-gray-50 transition flex items-start justify-between"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-gray-900">
                    {conversation.other_user_name || conversation.other_user_email}
                  </h3>
                  {conversation.unread_count > 0 && (
                    <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full font-semibold">
                      {conversation.unread_count}
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600 truncate">{conversation.subject}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {new Date(conversation.last_message_at || conversation.created_at).toLocaleDateString()}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Messaging Modal */}
      {selectedConversation && (
        <MessagingModal
          isOpen={true}
          onClose={() => setSelectedConversation(null)}
          studentId={selectedConversation.sender_id === currentUserId ? selectedConversation.recipient_id : selectedConversation.sender_id}
          studentName={selectedConversation.other_user_name || selectedConversation.other_user_email}
          currentUserId={currentUserId}
        />
      )}
    </div>
  );
}
