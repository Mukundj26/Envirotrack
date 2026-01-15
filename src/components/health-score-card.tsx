
'use client';
import React, { useState, useTransition } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Shield, Sparkles, Lightbulb, Info, CheckCircle } from 'lucide-react';
import { calculateHealthScore } from '@/lib/utils';
import type { EnvironmentalData, ExplainScoreOutput } from '@/lib/types';
import { explainScore } from '@/app/actions';

interface HealthScoreCardProps {
  currentData: EnvironmentalData;
}

const getScoreColor = (score: number) => {
  if (score >= 80) return 'text-green-500';
  if (score >= 60) return 'text-lime-500';
  if (score >= 40) return 'text-yellow-500';
  if (score >= 20) return 'text-orange-500';
  return 'text-red-500';
};

const getScoreDescription = (score: number) => {
  if (score >= 80) return 'Excellent';
  if (score >= 60) return 'Good';
  if (score >= 40) return 'Moderate';
  if (score >= 20) return 'Poor';
  return 'Unhealthy';
};

export function HealthScoreCard({ currentData }: HealthScoreCardProps) {
  const score = calculateHealthScore(
    currentData.aqi,
    currentData.temperature,
    currentData.humidity
  );

  const [isPending, startTransition] = useTransition();
  const [explanation, setExplanation] = useState<ExplainScoreOutput | null>(null);
  const [error, setError] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleExplain = () => {
    startTransition(async () => {
      setError('');
      setExplanation(null);
      const result = await explainScore({
        score,
        aqi: currentData.aqi,
        temperature: currentData.temperature,
        humidity: currentData.humidity,
      });

      if (result.error) {
        setError(result.error);
        setExplanation(null);
      } else if ('scoreMeaning' in result) {
        setExplanation(result);
      }
    });
  };
  
  const scoreColor = getScoreColor(score);
  const description = getScoreDescription(score);
  const strokeDasharray = `${score}, 100`;

  return (
    <Card className="h-full flex flex-col items-center justify-center text-center p-4">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-center gap-2">
          <Shield className="h-5 w-5" />
          <CardTitle>Environmental Health Score</CardTitle>
        </div>
        <CardDescription>A summary of your current conditions.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col items-center justify-center gap-4">
        <div className="relative w-48 h-48">
          <svg className="w-full h-full" viewBox="0 0 36 36">
            <path
              className="text-muted/50"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              className={`transition-all duration-1000 ease-in-out ${scoreColor}`}
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeDasharray={strokeDasharray}
              strokeDashoffset="25"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-5xl font-bold ${scoreColor}`}>{score}</span>
            <span className="text-sm font-medium text-muted-foreground">{description}</span>
          </div>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="ghost" size="sm" onClick={handleExplain}>
              <Sparkles className="mr-2 h-4 w-4" />
              Why this score?
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2"><Info /> Your Health Score Explained</DialogTitle>
              <DialogDescription>
                Here's a simple breakdown of your current score of {score}.
              </DialogDescription>
            </DialogHeader>
            {(isPending || (!explanation && !error)) && (
                <div className="space-y-4 py-4">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                   <Skeleton className="h-4 w-5/6" />
                </div>
            )}
            {error && <p className="text-destructive text-sm">{error}</p>}
            {explanation && (
              <div className="space-y-4 pt-2">
                 <div>
                    <p className="font-semibold text-lg">{explanation.scoreMeaning}</p>
                 </div>
                 <div>
                    <h4 className="font-semibold flex items-center gap-2 mb-2"><CheckCircle className="h-5 w-5 text-green-500" /> Key Factors</h4>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                        {explanation.keyFactors.map((factor, index) => <li key={index}>{factor}</li>)}
                    </ul>
                 </div>
                 <div>
                    <h4 className="font-semibold flex items-center gap-2 mb-2"><Lightbulb className="h-5 w-5 text-yellow-500" /> Improvement Tip</h4>
                    <p className="text-muted-foreground">{explanation.tip}</p>
                 </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

      </CardContent>
    </Card>
  );
}
