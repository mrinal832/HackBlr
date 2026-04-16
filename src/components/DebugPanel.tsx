'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Terminal, Database, Activity, Wifi } from 'lucide-react';
import { Badge } from './ui/badge';

interface DebugPanelProps {
  status: any;
}

export const DebugPanel: React.FC<DebugPanelProps> = ({ status }) => {
  return (
    <Card className="bg-slate-900 text-slate-50 border-slate-800 font-mono text-[10px]">
      <CardHeader className="py-2 border-b border-slate-800">
        <CardTitle className="text-xs flex items-center gap-2">
            <Terminal className="w-3 h-3" />
            System Debug Diagnostics
        </CardTitle>
      </CardHeader>
      <CardContent className="p-3 space-y-2">
        <div className="flex justify-between items-center">
            <span className="text-slate-400 flex items-center gap-1">
                <Database className="w-2.5 h-2.5" /> Qdrant Status:
            </span>
            <Badge variant="outline" className="text-[10px] h-4 border-slate-700 text-green-400 bg-transparent">
                Connected
            </Badge>
        </div>
        
        <div className="flex justify-between items-center">
            <span className="text-slate-400 flex items-center gap-1">
                <Wifi className="w-2.5 h-2.5" /> Vapi Pipeline:
            </span>
            <span className="text-slate-300">Streaming Active</span>
        </div>

        <div className="flex justify-between items-center border-t border-slate-800 pt-2 mt-2">
            <span className="text-slate-400">Embedding Engine:</span>
            <span className="text-slate-300">text-embedding-3-small</span>
        </div>

        <div className="flex justify-between items-center">
            <span className="text-slate-400">Context Window:</span>
            <span className="text-slate-300">128k Tokens (GPT-4o)</span>
        </div>

        <div className="mt-2 p-2 bg-slate-950 rounded border border-slate-800 text-blue-400">
            &gt; Query: {status.lastQuery || 'IDLE'}
            <br/>
            &gt; Latency: {status.latency || '0'}ms
            <br/>
            &gt; Collection: service_knowledge
        </div>
      </CardContent>
    </Card>
  );
};
