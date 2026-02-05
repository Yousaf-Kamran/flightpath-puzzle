"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { ClueQuestion } from '@/lib/game-data';
import { HelpCircle, CheckCircle2, Lock } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface QuestionPanelProps {
  questions: ClueQuestion[];
  askedIndices: Set<number>;
  onAsk: (index: number) => void;
  maxQuestions: number;
}

export default function QuestionPanel({ questions, askedIndices, onAsk, maxQuestions }: QuestionPanelProps) {
  const remaining = maxQuestions - askedIndices.size;

  return (
    <Card className="glass-morphism border-none shadow-lg">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-center mb-2">
          <CardTitle className="text-lg flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-secondary" />
            Clue Retrieval
          </CardTitle>
          <span className="text-sm font-bold text-secondary">
            {remaining} / {maxQuestions} Left
          </span>
        </div>
        <Progress value={(askedIndices.size / maxQuestions) * 100} className="h-1" />
      </CardHeader>
      <CardContent className="space-y-3 pt-4">
        {questions.map((q, idx) => {
          const isAsked = askedIndices.has(idx);
          const isDisabled = remaining === 0 && !isAsked;

          return (
            <div key={q.id} className="group">
              {!isAsked ? (
                <Button
                  variant="outline"
                  className="w-full justify-start text-left h-auto py-3 bg-white/50 hover:bg-secondary hover:text-white transition-all border-dashed"
                  onClick={() => onAsk(idx)}
                  disabled={isDisabled}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-xs">
                      {idx + 1}
                    </div>
                    <span className="text-sm line-clamp-1">{q.text}</span>
                  </div>
                </Button>
              ) : (
                <div className="p-3 rounded-lg bg-secondary/10 border border-secondary/20 flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-secondary uppercase tracking-wider">Answer Revealed</span>
                    <CheckCircle2 className="w-4 h-4 text-secondary" />
                  </div>
                  <p className="text-sm font-medium">{q.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}