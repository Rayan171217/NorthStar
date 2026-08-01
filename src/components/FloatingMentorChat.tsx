import React, { useState } from 'react';
import {
  Compass,
  Sparkles,
  X,
  Send,
  MessageSquare,
  ChevronDown,
  RefreshCcw,
  Bot,
  User,
} from 'lucide-react';
import { SampleConversation, ChatMessage } from '../types';
import { SAMPLE_CONVERSATIONS } from '../mockData';

interface FloatingMentorChatProps {
  isOpen: boolean;
  onToggle: () => void;
}

export const FloatingMentorChat: React.FC<FloatingMentorChatProps> = ({
  isOpen,
  onToggle,
}) => {
  const [conversations, setConversations] =
    useState<SampleConversation[]>(SAMPLE_CONVERSATIONS);
  const [activeConvId, setActiveConvId] = useState<string>('sc1');
  const [inputText, setInputText] = useState('');
  const [isSending, setIsSending] = useState(false);

  const activeConv =
    conversations.find((c) => c.id === activeConvId) || conversations[0];

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMsg: ChatMessage = {
      id: `m_${Date.now()}`,
      sender: 'user',
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    // Update state with user message
    const updatedMsgs = [...activeConv.messages, userMsg];
    setConversations((prev) =>
      prev.map((c) => (c.id === activeConv.id ? { ...c, messages: updatedMsgs } : c))
    );
    const sentText = inputText;
    setInputText('');
    setIsSending(true);

    try {
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMsgs,
          context: `Topic: ${activeConv.title}`,
        }),
      });

      const data = await response.json();
      if (data.text) {
        const mentorMsg: ChatMessage = {
          id: `m_${Date.now() + 1}`,
          sender: 'mentor',
          text: data.text,
          timestamp: new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
        };

        setConversations((prev) =>
          prev.map((c) =>
            c.id === activeConv.id
              ? { ...c, messages: [...updatedMsgs, mentorMsg] }
              : c
          )
        );
      }
    } catch (err) {
      console.error('Error in chat response:', err);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen ? (
        /* Floating Button Trigger */
        <button
          onClick={onToggle}
          className="group px-4 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-xs shadow-2xl shadow-blue-500/20 flex items-center gap-2.5 transition-all transform hover:scale-105 border border-white/10"
        >
          <div className="w-6 h-6 rounded-lg bg-black/40 flex items-center justify-center text-blue-300">
            <Compass className="w-4 h-4 group-hover:rotate-45 transition-transform" />
          </div>
          <span>NorthStar AI Mentor</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        </button>
      ) : (
        /* Drawer Window */
        <div className="w-[360px] sm:w-[420px] h-[520px] bg-[#08080a] border border-white/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-fade-in text-zinc-100">
          {/* Header */}
          <div className="p-4 bg-zinc-950/80 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 p-0.5 shadow">
                <div className="w-full h-full bg-[#08080a] rounded-[9px] flex items-center justify-center">
                  <Compass className="w-4 h-4 text-blue-400" />
                </div>
              </div>
              <div>
                <div className="text-xs font-bold text-white flex items-center gap-1.5">
                  NorthStar AI Mentor
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-1.5 py-0.2 rounded-full">
                    Online
                  </span>
                </div>
                <div className="text-[10px] text-zinc-400">
                  Admissions Consultant & Strategy Engine
                </div>
              </div>
            </div>

            <button
              onClick={onToggle}
              className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Sample Scenario Selector Pills */}
          <div className="px-3 py-2 bg-zinc-950 border-b border-white/10 flex items-center gap-1.5 overflow-x-auto custom-scrollbar">
            {conversations.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveConvId(c.id)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold whitespace-nowrap transition-all ${
                  c.id === activeConv.id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white'
                }`}
              >
                {c.title}
              </button>
            ))}
          </div>

          {/* Chat Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 custom-scrollbar text-xs">
            {activeConv.messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${
                  m.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] p-3.5 rounded-2xl leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-blue-600 text-white font-medium rounded-br-none shadow-sm'
                      : 'bg-zinc-900/80 border border-white/10 text-zinc-200 rounded-bl-none shadow-sm'
                  }`}
                >
                  <p className="whitespace-pre-line">{m.text}</p>
                  <span
                    className={`block text-[9px] mt-1 text-right ${
                      m.sender === 'user' ? 'text-blue-100' : 'text-zinc-500'
                    }`}
                  >
                    {m.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {isSending && (
              <div className="flex items-center gap-2 text-zinc-400 text-xs italic">
                <RefreshCcw className="w-3.5 h-3.5 animate-spin text-blue-400" />
                <span>NorthStar AI is strategizing...</span>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-3 bg-zinc-950/80 border-t border-white/10 flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask anything about Stanford, essays, scholarships..."
              className="flex-1 px-3.5 py-2.5 bg-zinc-900 border border-white/10 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
            />
            <button
              onClick={handleSendMessage}
              disabled={isSending}
              className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-colors shrink-0 shadow-lg shadow-blue-900/30"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
