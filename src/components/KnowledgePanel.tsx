'use client';

import React from 'react';
import { ServiceKnowledge } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Badge } from './ui/badge';
import { Info, CheckCircle2, FileText, Search, ArrowRight, ListChecks, Heart } from 'lucide-react';

interface KnowledgePanelProps {
  results: ServiceKnowledge[];
  isLoading: boolean;
  simpleMode?: boolean;
}

export const KnowledgePanel: React.FC<KnowledgePanelProps> = ({ results, isLoading, simpleMode }) => {
  return (
    <Card className="h-full border-t-4 border-t-primary shadow-lg overflow-hidden flex flex-col">
      <CardHeader className="py-4 border-b bg-slate-50/50">
        <div className="flex items-center justify-between">
            <CardTitle className="text-xl flex items-center gap-2 text-primary">
                <Search className="w-5 h-5" />
                Sewa Jankari (Service Info)
            </CardTitle>
            {results.length > 0 && (
                <Badge variant="outline" className="animate-pulse bg-green-50 text-green-700 border-green-200">
                    {results.length} Matches Found
                </Badge>
            )}
        </div>
        <CardDescription>Verified guidance for your wellbeing</CardDescription>
      </CardHeader>
      
      <CardContent className="flex-1 p-0 overflow-y-auto">
        {isLoading ? (
          <div className="p-6 space-y-6">
             {[1, 2].map(i => (
               <div key={i} className="animate-pulse space-y-3">
                 <div className="h-6 bg-muted rounded w-3/4" />
                 <div className="h-24 bg-muted rounded-xl" />
                 <div className="h-4 bg-muted rounded w-1/2" />
               </div>
             ))}
          </div>
        ) : results.length === 0 ? (
          <div className="h-full py-20 flex flex-col items-center justify-center text-muted-foreground text-center px-6">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                <Info className="w-8 h-8 opacity-40" />
            </div>
            <h3 className="text-lg font-medium text-slate-900">How can we help you today?</h3>
            <p className="text-sm mt-1">Ask about health cards, pensions, or school help in any language.</p>
          </div>
        ) : (
          <div className="divide-y">
            {results.map((item, idx) => (
              <div key={idx} className="p-6 space-y-5 hover:bg-slate-50/30 transition-colors">
                 <div className="space-y-1">
                    <div className="flex items-start justify-between gap-2">
                        <h4 className="font-bold text-lg text-slate-900 leading-tight">{item.title}</h4>
                        <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-0 uppercase text-[10px] tracking-wider">
                            {item.domain}
                        </Badge>
                    </div>
                    {item.impact_description && (
                        <p className="text-xs text-primary/70 font-medium italic flex items-center gap-1">
                            <Heart className="w-3 h-3 fill-current" /> {item.impact_description}
                        </p>
                    )}
                 </div>
                 
                 <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-100/50 relative">
                    <div className="absolute -top-2 -left-2 bg-amber-200 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">
                        SUMJHO (SIMPLE)
                    </div>
                    <p className="text-amber-900 font-medium leading-relaxed italic">
                        "{item.summary_simple}"
                    </p>
                 </div>

                 {!simpleMode && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2 bg-slate-50 p-3 rounded-lg border">
                            <h5 className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1">
                                <ListChecks className="w-3 h-3" /> Kaagaz (Documents)
                            </h5>
                            <ul className="space-y-1">
                                {item.document_checklist.map((doc, i) => (
                                    <li key={i} className="text-xs flex items-start gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-1.5 shrink-0" />
                                        {doc}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        
                        <div className="space-y-2 bg-green-50/30 p-3 rounded-lg border border-green-100">
                            <h5 className="text-xs font-bold text-green-600 uppercase flex items-center gap-1">
                                <ArrowRight className="w-3 h-3" /> Agla Qadam (Next Step)
                            </h5>
                            <p className="text-[11px] font-medium text-green-800">
                                {item.next_steps}
                            </p>
                            <div className="pt-1">
                                <Badge variant="outline" className="text-[9px] bg-white border-green-200 text-green-600">
                                    {item.source_label}
                                </Badge>
                            </div>
                        </div>
                    </div>
                 )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
