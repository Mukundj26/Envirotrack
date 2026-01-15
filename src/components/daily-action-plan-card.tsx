'use client';
import React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import type { EnvironmentalAnalyzerOutput } from '@/lib/types';
import { Check, Sunrise, Sunset, ListChecks, AlertTriangle } from 'lucide-react';

interface DailyActionPlanCardProps {
  analysis: EnvironmentalAnalyzerOutput | null;
  isLoading: boolean;
}

export function DailyActionPlanCard({ analysis, isLoading }: DailyActionPlanCardProps) {
  const hasPlan = analysis && analysis.bestOutdoorTime;

  const renderContent = () => {
    if (isLoading && !hasPlan) {
      return (
        <div className="space-y-4 p-4">
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-4/5" />
        </div>
      );
    }
    
    if (!analysis || !hasPlan) {
      return (
        <div className="text-center text-muted-foreground p-4">
          <p>Generating your daily plan...</p>
        </div>
      );
    }

    return (
       <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 p-3 bg-muted rounded-lg flex items-center gap-3">
                <Sunrise className="h-6 w-6 text-green-500"/>
                <div>
                    <p className="text-xs text-muted-foreground">Best time to be outside</p>
                    <p className="font-semibold">{analysis.bestOutdoorTime}</p>
                </div>
            </div>
            <div className="flex-1 p-3 bg-muted rounded-lg flex items-center gap-3">
                <Sunset className="h-6 w-6 text-orange-500"/>
                <div>
                    <p className="text-xs text-muted-foreground">Key Risk Factor</p>
                    <p className="font-semibold">{analysis.keyRiskFactors[0] || 'None'}</p>
                </div>
            </div>
        </div>
        <div>
          <h4 className="font-semibold mb-2 flex items-center gap-2"><ListChecks className="h-5 w-5 text-primary"/> Your Checklist</h4>
          <ul className="space-y-2">
            {analysis.precautions.slice(0, 3).map((item, index) => (
              <li key={index} className="flex items-start gap-3 text-sm">
                <Check className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                <span className="text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <div className="flex items-center gap-2">
          <ListChecks className="h-5 w-5" />
          <CardTitle>Daily Action Plan</CardTitle>
        </div>
        <CardDescription>AI-generated suggestions for your day.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-center">
        {renderContent()}
      </CardContent>
    </Card>
  );
}
