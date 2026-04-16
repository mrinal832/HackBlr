'use client';

import React from 'react';
import { UserMemory } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Badge } from './ui/badge';
import { Brain, MapPin, Globe, Tags, MessageSquare } from 'lucide-react';

interface MemoryPanelProps {
  memory: UserMemory | null;
}

export const MemoryPanel: React.FC<MemoryPanelProps> = ({ memory }) => {
  if (!memory) {
    return (
      <Card className="h-full border-l-4 border-l-purple-500 opacity-50">
        <CardHeader className="py-3 items-center">
            <Brain className="w-8 h-8 text-purple-500 mb-2" />
            <CardTitle>AI Patient Memory</CardTitle>
            <CardDescription className="text-center">No profile established yet</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card className="h-full border-l-4 border-l-purple-500">
      <CardHeader className="py-3 border-b">
        <CardTitle className="text-lg flex items-center gap-2">
            <Brain className="w-5 h-5 text-purple-500" />
            User Memory
        </CardTitle>
        <CardDescription>Context remembered from past interactions</CardDescription>
      </CardHeader>
      <CardContent className="p-4 space-y-5">
        <div className="flex items-center gap-2">
           <Globe className="w-4 h-4 text-muted-foreground" />
           <span className="text-sm font-medium">Preferred Language:</span>
           <Badge variant="outline">{memory.preferred_language}</Badge>
        </div>

        <div className="flex items-center gap-2">
           <MapPin className="w-4 h-4 text-muted-foreground" />
           <span className="text-sm font-medium">Last Known State:</span>
           <Badge variant="outline">{memory.state}</Badge>
        </div>

        <div className="space-y-2">
           <div className="flex items-center gap-2 text-sm font-medium">
              <MessageSquare className="w-4 h-4 text-muted-foreground" />
              <span>Last Topic:</span>
           </div>
           <p className="text-xs bg-muted p-2 rounded italic">"{memory.last_topic}"</p>
        </div>

        <div className="space-y-2">
           <div className="flex items-center gap-2 text-sm font-medium">
              <Tags className="w-4 h-4 text-muted-foreground" />
              <span>Profile Tags:</span>
           </div>
           <div className="flex flex-wrap gap-1">
              {memory.user_tags.map((tag, i) => (
                <Badge key={i} className="text-[10px] bg-purple-50 text-purple-700 hover:bg-purple-100 border-purple-200">
                    {tag}
                </Badge>
              ))}
           </div>
        </div>
      </CardContent>
    </Card>
  );
};
