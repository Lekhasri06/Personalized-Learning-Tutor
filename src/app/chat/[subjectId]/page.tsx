'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Send, Paperclip, Sparkles, BookOpen, BrainCircuit } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Message, SubjectId } from '@/lib/types';
import { generateResponse } from '@/lib/mockRag';
import clsx from 'clsx';

export default function ChatPage() {
    const params = useParams();
    const router = useRouter();
    const subjectId = params.subjectId as SubjectId;

    const [messages, setMessages] = useState<Message[]>([
        {
            id: 'welcome',
            role: 'assistant',
            content: `Hello! I'm your **${subjectId?.charAt(0).toUpperCase() + subjectId?.slice(1)}** tutor. I've analyzed your recent performance and see we should work on *Chain Rule*. Shall we start there?`,
            timestamp: new Date()
        }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages, isLoading]);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: input,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsLoading(true);

        try {
            const response = await generateResponse(subjectId, input, messages);
            setMessages(prev => [...prev, response]);
        } catch (e) {
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans">
            {/* Sidebar (Simple Mock) */}
            <aside className="w-64 hidden md:flex flex-col border-r border-slate-800 bg-slate-900/50">
                <div className="p-6 border-b border-slate-800 flex items-center gap-3">
                    <Link href="/" className="p-2 hover:bg-slate-800 rounded-lg transition-colors">
                        <ArrowLeft size={20} />
                    </Link>
                    <h1 className="font-semibold capitalize">{subjectId} Tutor</h1>
                </div>
                <div className="flex-1 p-4 space-y-4 overflow-y-auto">
                    <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
                        <h3 className="text-xs font-bold text-slate-400 uppercase mb-2">Current Goal</h3>
                        <p className="text-sm font-medium">Mastering Derivatives</p>
                        <div className="w-full bg-slate-700 h-1 mt-2 rounded-full">
                            <div className="bg-purple-500 h-1 rounded-full w-[65%]"></div>
                        </div>
                    </div>

                    <div className="space-y-1">
                        <h3 className="text-xs font-bold text-slate-400 uppercase mb-2 px-2">Knowledge Base</h3>
                        {['Textbook: Chapter 4', 'Lecture Notes: Limits', 'Practice Quiz 3'].map((doc, i) => (
                            <div key={i} className="flex items-center gap-2 px-3 py-2 text-sm text-slate-400 hover:bg-slate-800 rounded-lg cursor-pointer">
                                <BookOpen size={14} />
                                <span>{doc}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </aside>

            {/* Main Chat Area */}
            <main className="flex-1 flex flex-col relative">
                <header className="md:hidden flex items-center gap-3 p-4 border-b border-slate-800">
                    <Link href="/" className="p-1"><ArrowLeft size={20} /></Link>
                    <span className="font-bold capitalize">{subjectId} Tutor</span>
                </header>

                <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 scroll-smooth">
                    {messages.map((msg) => (
                        <div key={msg.id} className={clsx("flex gap-4 max-w-3xl mx-auto", msg.role === 'user' ? "flex-row-reverse" : "")}>
                            <div className={clsx(
                                "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                                msg.role === 'assistant' ? "bg-purple-600" : "bg-slate-700"
                            )}>
                                {msg.role === 'assistant' ? <Sparkles size={16} /> : <div className="font-bold text-xs">YOU</div>}
                            </div>

                            <div className={clsx(
                                "flex flex-col gap-2 max-w-[80%]",
                                msg.role === 'user' ? "items-end" : "items-start"
                            )}>
                                {/* Thinking Block */}
                                {msg.thinking && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        className="text-xs text-slate-500 italic border-l-2 border-slate-700 pl-3 py-1 mb-1"
                                    >
                                        <div className="flex items-center gap-2 mb-1">
                                            <BrainCircuit size={12} />
                                            <span className="font-semibold uppercase tracking-wider text-[10px]">Thinking Process</span>
                                        </div>
                                        {msg.thinking}
                                    </motion.div>
                                )}

                                <div className={clsx(
                                    "p-4 rounded-2xl text-sm md:text-base leading-relaxed whitespace-pre-wrap shadow-lg",
                                    msg.role === 'user'
                                        ? "bg-purple-600 text-white rounded-tr-none"
                                        : "bg-slate-800 text-slate-200 border border-slate-700 rounded-tl-none"
                                )}>
                                    {msg.content}
                                </div>

                                {/* Sources Block */}
                                {msg.sources && msg.sources.length > 0 && (
                                    <div className="flex flex-wrap gap-2 mt-1">
                                        {msg.sources.map(source => (
                                            <div key={source.id} className="text-xs bg-slate-900 border border-slate-800 text-slate-400 px-2 py-1 rounded flex items-center gap-1 hover:border-purple-500/50 transition-colors cursor-pointer">
                                                <BookOpen size={10} />
                                                {source.title}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}

                    {/* Loading Indicator */}
                    {isLoading && (
                        <div className="flex gap-4 max-w-3xl mx-auto">
                            <div className="w-8 h-8 rounded-full bg-purple-600/20 flex items-center justify-center shrink-0 animate-pulse">
                                <Sparkles size={16} className="text-purple-400" />
                            </div>
                            <div className="bg-slate-800/50 border border-slate-700/50 p-4 rounded-2xl rounded-tl-none flex items-center gap-2">
                                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                            </div>
                        </div>
                    )}
                    <div ref={scrollRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 md:p-6 bg-slate-900/80 backdrop-blur-md border-t border-slate-800">
                    <div className="max-w-3xl mx-auto relative flex items-center gap-2">
                        <button className="p-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors">
                            <Paperclip size={20} />
                        </button>
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Ask anything..."
                            className="flex-1 bg-slate-800 text-slate-100 placeholder-slate-500 rounded-full px-6 py-3 border border-transparent focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all"
                        />
                        <button
                            onClick={handleSend}
                            disabled={!input.trim() || isLoading}
                            className="p-3 bg-purple-600 text-white rounded-full hover:bg-purple-500 disabled:opacity-50 disabled:hover:bg-purple-600 transition-colors shadow-lg shadow-purple-900/20"
                        >
                            <Send size={20} />
                        </button>
                    </div>
                    <p className="text-center text-xs text-slate-600 mt-2">AI can make mistakes. Check important info.</p>
                </div>
            </main>
        </div>
    );
}
