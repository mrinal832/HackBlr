'use client';

import React from 'react';
import { Button } from './ui/button';
import { HelpCircle } from 'lucide-react';

const SAMPLES = [
  { text: "My father is elderly, what health schemes can help?", label: "Health Help" },
  { text: "Explain PM-JAY in very simple Hindi.", label: "Simple Hindi" },
  { text: "What documents do I need for a senior citizen pension?", label: "Documents" },
  { text: "Is there any scholarship for SC students?", label: "Scholarship" },
];

interface SamplePromptsProps {
  onSelect: (text: string) => void;
}

export const SamplePrompts: React.FC<SamplePromptsProps> = ({ onSelect }) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
        <HelpCircle className="w-4 h-4" />
        Sample Questions
      </div>
      <div className="flex flex-wrap gap-2">
        {SAMPLES.map((sample, i) => (
          <Button 
            key={i} 
            variant="outline" 
            size="sm" 
            className="text-xs rounded-full border-primary/20 hover:bg-primary/5"
            onClick={() => onSelect(sample.text)}
          >
            {sample.label}: "{sample.text}"
          </Button>
        ))}
      </div>
    </div>
  );
};
