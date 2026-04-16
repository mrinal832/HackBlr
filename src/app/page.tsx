'use client';

import React, { useState, useEffect } from 'react';
import { VoiceAssistant } from '@/components/VoiceAssistant';
import { Transcript } from '@/components/Transcript';
import { KnowledgePanel } from '@/components/KnowledgePanel';
import { MemoryPanel } from '@/components/MemoryPanel';
import { SamplePrompts } from '@/components/SamplePrompts';
import { Message, ServiceKnowledge, UserMemory } from '@/types';
import { HeartHandshake, Database, Smartphone, ShieldCheck, Globe2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DebugPanel } from '@/components/DebugPanel';

const DEMO_USER_ID = "demo-user-1";

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [knowledge, setKnowledge] = useState<ServiceKnowledge[]>([]);
  const [memory, setMemory] = useState<UserMemory | null>(null);
  const [lastQuery, setLastQuery] = useState<string>('');
  const [isSearching, setIsSearching] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);
  const [simpleMode, setSimpleMode] = useState(false);
  const [callStatus, setCallStatus] = useState<'idle' | 'calling' | 'active' | 'error'>('idle');

  // Load initial memory
  useEffect(() => {
    fetchMemory();
  }, []);

  const fetchMemory = async () => {
    try {
      const res = await fetch(`/api/memory/${DEMO_USER_ID}`);
      const data = await res.json();
      if (data.success && data.memory) {
        setMemory(data.memory);
      }
    } catch (err) {
      console.error('Failed to fetch memory:', err);
    }
  };

  const handleNewMessage = (msg: Message) => {
    setMessages(prev => [...prev, msg]);
  };

  const handleRetrieval = async (query: string) => {
    setIsSearching(true);
    setLastQuery(query);
    try {
      const res = await fetch('/api/retrieval/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          query, 
          userId: DEMO_USER_ID,
          filters: {
              language: memory?.preferred_language || 'Hindi'
          }
        }),
      });
      const data = await res.json();
      if (data.success) {
        setKnowledge(data.results);
        if (data.userContext) {
            setMemory(data.userContext);
        }
      }
    } catch (err) {
      console.error('Retrieval failed:', err);
    } finally {
      setIsSearching(false);
    }
  };

  const seedDatabase = async () => {
    setIsSeeding(true);
    try {
      const res = await fetch('/api/seed', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        alert('Database seeded successfully!');
        fetchMemory();
      } else {
        alert('Seeding failed: ' + data.error);
      }
    } catch (err) {
      alert('Seeding error: ' + err);
    } finally {
      setIsSeeding(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#fcfdfe] text-[#1e293b] font-sans selection:bg-primary/20">
      {/* Top Banner: Global Impact */}
      <div className="bg-primary text-white text-[10px] py-1 text-center font-bold tracking-widest uppercase flex items-center justify-center gap-2">
         <Sparkles className="w-3 h-3" /> Empowering 1 Billion Citizens with Voice Accessibility <Sparkles className="w-3 h-3" />
      </div>

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b px-6 py-4 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-blue-700 rounded-2xl flex items-center justify-center text-white shadow-xl rotate-3 hover:rotate-0 transition-transform cursor-pointer">
                <HeartHandshake className="w-7 h-7" />
            </div>
            <div>
                <h1 className="text-2xl font-black tracking-tight text-slate-900 leading-none">Suno Sahayak</h1>
                <p className="text-[11px] text-primary font-bold uppercase tracking-widest flex items-center gap-1.5 mt-1">
                    <Globe2 className="w-3 h-3" /> Digital Inclusion India
                </p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
             <Button 
                variant="outline" 
                size="sm" 
                onClick={seedDatabase} 
                disabled={isSeeding}
                className="hidden md:flex text-xs gap-2 font-bold border-2 hover:bg-slate-50 transition-all rounded-full"
             >
                <Database className="w-3.5 h-3.5" />
                {isSeeding ? 'Initializing...' : 'Initialize Data'}
             </Button>
             <div className="h-8 w-[1px] bg-slate-200 hidden md:block" />
             <Badge variant={callStatus === 'active' ? "default" : "outline"} className="capitalize px-4 py-1.5 rounded-full font-bold shadow-sm">
                Status: {callStatus}
             </Badge>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-6 md:p-10 space-y-12">
        {/* Impact-first Hero Section */}
        <section className="text-center space-y-6 max-w-4xl mx-auto py-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 text-primary rounded-full text-xs font-bold border border-blue-100 mb-2">
                <ShieldCheck className="w-3.5 h-3.5" /> Direct to Citizen Accessibility
            </div>
            <h2 className="text-4xl font-black tracking-tighter md:text-6xl lg:text-7xl text-slate-900 leading-[1.05]">
                Information is a right, <br/>
                <span className="text-primary">not a privilege.</span>
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed font-medium">
                Bridging the literacy gap for millions. Access healthcare, education, 
                and social services through simple, soulful voice conversation.
            </p>
        </section>

        {/* Interaction Experience Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Interaction Column */}
          <div className="lg:col-span-5 space-y-8">
            <VoiceAssistant 
              onMessage={handleNewMessage} 
              onCallStatusChange={setCallStatus}
              onRetrieval={handleRetrieval}
              simpleMode={simpleMode}
              onSimpleModeToggle={setSimpleMode}
            />
            
            <Transcript messages={messages} />
            
            <SamplePrompts onSelect={(text) => {
                handleNewMessage({ role: 'user', content: text, timestamp: new Date().toISOString() });
                handleRetrieval(text);
            }} />

            <DebugPanel status={{ lastQuery, latency: isSearching ? 450 : 0 }} />
          </div>

          {/* Context & Data Column */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-8">
            <div className="group">
                <KnowledgePanel results={knowledge} isLoading={isSearching} simpleMode={simpleMode} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-8">
                <MemoryPanel memory={memory} />
            </div>
          </div>

        </div>

        {/* Mission Statement */}
        <div className="bg-slate-900 text-white rounded-[2rem] p-10 md:p-16 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[120px] rounded-full" />
            <div className="relative z-10 max-w-2xl">
                <h3 className="text-3xl font-black mb-6">Our Societal Promise</h3>
                <p className="text-lg text-slate-300 leading-relaxed mb-8">
                    We believe every Indian deserves to understand their rights and benefits. 
                    By removing the barrier of text and complexity, we are building a 
                    more equitable ecosystem where help is just a spoken word away.
                </p>
                <div className="flex flex-wrap gap-8">
                    <div>
                        <div className="text-3xl font-bold">900M+</div>
                        <div className="text-xs text-slate-400 uppercase tracking-widest font-bold mt-1">Mobile Users</div>
                    </div>
                    <div>
                        <div className="text-3xl font-bold">22+</div>
                        <div className="text-xs text-slate-400 uppercase tracking-widest font-bold mt-1">Linguistic Roots</div>
                    </div>
                    <div>
                        <div className="text-3xl font-bold">100%</div>
                        <div className="text-xs text-slate-400 uppercase tracking-widest font-bold mt-1">Voice First</div>
                    </div>
                </div>
            </div>
        </div>

        {/* Demo Logistics Footer */}
        <footer className="pt-16 border-t mt-12 text-center text-slate-500 text-sm space-y-6 pb-12">
            <div className="flex flex-wrap items-center justify-center gap-8 font-bold">
                <div className="flex items-center gap-2 group cursor-help">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                    <span className="group-hover:text-primary transition-colors">QDRANT VECTOR ANALYTICS</span>
                </div>
                <div className="flex items-center gap-2 group cursor-help">
                    <div className="w-2.5 h-2.5 rounded-full bg-purple-500" />
                    <span className="group-hover:text-primary transition-colors">VAPI VOICE INTELLIGENCE</span>
                </div>
                <div className="flex items-center gap-2 group cursor-help">
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                    <span className="group-hover:text-primary transition-colors">MULTI-LATERAL EMBEDDINGS</span>
                </div>
            </div>
            <p className="font-medium">© 2026 Suno Sahayak — Designed with Empathy for Accessibility.</p>
        </footer>
      </div>
    </main>
  );
}
