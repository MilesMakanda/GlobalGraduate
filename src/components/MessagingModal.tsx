'use client';

import { useState, useEffect, useRef } from 'react';

interface Message {
  id: string;
  sender_id: string;
  recipient_id: string;
  content: string;
  is_read: boolean;
  created_at: string;
  sender_email: string;
}

interface MessagingModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentId: string;
  studentName: string;
  currentUserId: string;
}

export function MessagingModal({
  isOpen,
  onClose,
  studentId,
  studentName,
  currentUserId,
}: MessagingModalProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [messageContent, setMessageContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (!isOpen) return;

    const fetchMessages = async () => {
      try {
        setLoading(true);
        setError(null);

        // First, try to find existing conversation
        const conversationsRes = await fetch('/api/conversations', {
          credentials: 'include',
        });

        if (conversationsRes.ok) {
          const conversations = await conversationsRes.json();
          const existingConversation = conversations.find(
            (conv: any) =>
              conv.sender_id === studentId || conv.recipient_id === studentId
          );

          if (existingConversation) {
            setConversationId(existingConversation.id);

            // Fetch messages from this conversation
            const messagesRes = await fetch(
              `/api/messages?conversationId=${existingConversation.id}`,
              { credentials: 'include' }
            );

            if (messagesRes.ok) {
              const messagesData = await messagesRes.json();
              setMessages(messagesData);
            }
          }
        }
      } catch (err) {
        console.error('Error loading conversation:', err);
        setError('Failed to load conversation');
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, [isOpen, studentId]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!messageContent.trim()) {
      setError('Message cannot be empty');
      return;
    }

    try {
      setSending(true);
      setError(null);

      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          recipientId: studentId,
          content: messageContent,
          subject: `Message to ${studentName}`,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      const result = await response.json();
      setConversationId(result.conversationId);

      // Add message to local state
      setMessages([
        ...messages,
        {
          id: result.id,
          sender_id: currentUserId,
          recipient_id: studentId,
          content: messageContent,
          is_read: false,
          created_at: result.created_at,
          sender_email: 'You',
        },
      ]);

      setMessageContent('');
    } catch (err) {
      console.error('Error sending message:', err);
      setError('Failed to send message. Please try again.');
    } finally {
      setSending(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-4 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold">Message {studentName}</h2>
            <p className="text-blue-100 text-sm">Direct messaging</p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-blue-500 rounded-full p-2 transition"
          >
            ✕
          </button>
        </div>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-50 space-y-4">
          {loading && (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <p className="text-gray-600 mt-2">Loading conversation...</p>
            </div>
          )}

          {!loading && messages.length === 0 && (
            <div className="text-center py-8 text-gray-600">
              <p className="text-lg font-semibold mb-2">Start a conversation</p>
              <p className="text-sm">Send your first message to get started</p>
            </div>
          )}

          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.sender_id === currentUserId ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                  message.sender_id === currentUserId
                    ? 'bg-blue-600 text-white rounded-br-none'
                    : 'bg-white text-gray-900 border border-gray-200 rounded-bl-none'
                }`}
              >
                <p className="text-sm">{message.content}</p>
                <p
                  className={`text-xs mt-1 ${
                    message.sender_id === currentUserId
                      ? 'text-blue-100'
                      : 'text-gray-500'
                  }`}
                >
                  {new Date(message.created_at).toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            </div>
          ))}

          <div ref={messagesEndRef} />
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border-t border-red-200 px-6 py-3">
            <p className="text-red-800 text-sm font-medium">{error}</p>
          </div>
        )}

        {/* Message Input */}
        <form
          onSubmit={handleSendMessage}
          className="border-t border-gray-200 bg-white px-6 py-4"
        >
          <div className="flex gap-3">
            <input
              type="text"
              value={messageContent}
              onChange={(e) => setMessageContent(e.target.value)}
              placeholder="Type your message..."
              disabled={sending}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
            />
            <button
              type="submit"
              disabled={sending || !messageContent.trim()}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-6 py-2 rounded-lg transition font-semibold"
            >
              {sending ? 'Sending...' : 'Send'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
