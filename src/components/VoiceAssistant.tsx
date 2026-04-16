'use client';

import React, { useState, useEffect } from 'react';
import Vapi from '@vapi-ai/web';
import { Mic, MicOff, PhoneOff, AlertCircle, Loader2, RotateCcw, Volume2, Settings2 } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Badge } from './ui/badge';
import { Message } from '@/types';

const vapi = new Vapi(process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY || '');

interface VoiceAssistantProps {
  onMessage: (message: Message) => void;
  onCallStatusChange: (status: 'idle' | 'calling' | 'active' | 'error') => void;
  onRetrieval?: (query: string) => void;
  simpleMode: boolean;
  onSimpleModeToggle: (val: boolean) => void;
}

export const VoiceAssistant: React.FC<VoiceAssistantProps> = ({ 
  onMessage, 
  onCallStatusChange,
  onRetrieval,
  simpleMode,
  onSimpleModeToggle
}) => {
  const [isCalling, setIsCalling] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [activeTranscript, setActiveTranscript] = useState<string>('');

  useEffect(() => {
    vapi.on('call-start', () => {
      setConnecting(false);
      setIsCalling(true);
      onCallStatusChange('active');
    });

    vapi.on('call-end', () => {
      setIsCalling(false);
      setConnecting(false);
      onCallStatusChange('idle');
      setActiveTranscript('');
    });

    vapi.on('message', (message) => {
      if (message.type === 'transcript' && message.transcriptType === 'partial') {
        setActiveTranscript(message.transcript);
      }
      
      if (message.type === 'transcript' && message.transcriptType === 'final') {
          onMessage({
              role: message.role === 'user' ? 'user' : 'assistant',
              content: message.transcript,
              timestamp: new Date().toISOString()
          });
          setActiveTranscript('');
          
          if (message.role === 'user' && onRetrieval) {
              onRetrieval(message.transcript);
          }
      }
    });

    return () => {
      vapi.stop();
    };
  }, [onMessage, onCallStatusChange, onRetrieval]);

  const startCall = async () => {
    setConnecting(true);
    onCallStatusChange('calling');
    try {
      await vapi.start(process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID || '');
    } catch (err) {
      console.error('Failed to start Vapi call:', err);
      setConnecting(false);
      onCallStatusChange('error');
    }
  };

  const endCall = () => {
    vapi.stop();
  };

  return (
    <Card className="border-2 border-primary shadow-xl bg-white overflow-hidden">
      <CardHeader className="text-center bg-slate-50 border-b pb-4">
        <div className="flex justify-between items-start mb-2">
            <Badge variant="outline" className="text-[10px] bg-white">
                Ver 1.0 (Impact Ready)
            </Badge>
            <div className="flex gap-2">
                <Button 
                    variant={simpleMode ? "default" : "outline"} 
                    size="sm" 
                    className="h-7 text-[10px] gap-1"
                    onClick={() => onSimpleModeToggle(!simpleMode)}
                >
                    <Settings2 className="w-3 h-3" />
                    {simpleMode ? "Simple Mode: ON" : "Normal Mode"}
                </Button>
            </div>
        </div>
        <CardTitle className="text-2xl font-black text-slate-800 tracking-tight">
            Suno Sahayak (सुनो सहायक)
        </CardTitle>
        <CardDescription className="font-medium text-slate-500">
            Aapki awaaz, aapki apni bhasha mein.
        </CardDescription>
      </CardHeader>
      
      <CardContent className="flex flex-col items-center gap-8 py-10 px-6">
        <div className="relative group">
          {/* Animated rings when calling */}
          {isCalling && (
            <>
                <div className="absolute inset-0 animate-ping rounded-full bg-primary/10 scale-150" />
                <div className="absolute inset-0 animate-pulse rounded-full bg-primary/5 scale-125" />
            </>
          )}
          
          <Button
            size="lg"
            variant={isCalling ? "destructive" : "default"}
            className={`w-32 h-32 rounded-full transition-all duration-500 shadow-2xl relative z-10 ${
              isCalling ? 'scale-110' : 'hover:scale-105 active:scale-95'
            }`}
            onClick={isCalling ? endCall : startCall}
            disabled={connecting}
          >
            {connecting ? (
              <Loader2 className="w-12 h-12 animate-spin" />
            ) : isCalling ? (
              <PhoneOff className="w-12 h-12" />
            ) : (
              <Mic className="w-12 h-12" />
            )}
            
            {/* Call to action label */}
            <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap font-bold text-slate-800 uppercase tracking-widest text-xs">
                {isCalling ? 'BOLIYE (SPEAKING)' : 'START AWAAZ (START)'}
            </div>
          </Button>
        </div>

        <div className="w-full flex flex-col items-center gap-4 mt-4">
            {activeTranscript && (
                <div className="bg-slate-50 px-6 py-3 rounded-2xl border text-center animate-in fade-in slide-in-from-bottom-2">
                    <p className="text-sm font-medium text-slate-600 italic">
                        "{activeTranscript}"
                    </p>
                </div>
            )}
            
            <div className="flex items-center gap-3">
                <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-slate-400 hover:text-primary gap-1 active:scale-95 transition-all"
                    onClick={() => alert("Repeat slowly requested (UI Placeholder)")}
                >
                    <Volume2 className="w-4 h-4" />
                    <span className="text-[10px] font-bold">DHEERE BOLIYE (REPEAT SLOWLY)</span>
                </Button>
                <div className="w-1 h-1 rounded-full bg-slate-300" />
                <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-slate-400 hover:text-primary gap-1 active:scale-95 transition-all"
                    onClick={() => alert("Help requested")}
                >
                    <RotateCcw className="w-4 h-4" />
                    <span className="text-[10px] font-bold">FIYAD (HELP)</span>
                </Button>
            </div>
        </div>
      </CardContent>
    </Card>
  );
};
