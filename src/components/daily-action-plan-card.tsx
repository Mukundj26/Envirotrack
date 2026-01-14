'use client';
import React, { useState, useTransition, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { getActionPlan } from '@/app/actions';
import type { EnvironmentalData, UserProfile } from '@/lib/types';
import { Check, Sunrise, Sunset, ListChecks, AlertTriangle } from 'lucide-react';

interface DailyActionPlanCardProps {
  historicData: EnvironmentalData[];
  userProfile: UserProfile;
}

type ActionPlan = {
  bestTimeOutside: string;
  avoidTimeOutside: string;
  dailyChecklist: string[];
};

export function DailyActionPlanCard({ historicData, userProfile }: DailyActionPlanCardProps) {
  const [isPending, startTransition] = useTransition();
  const [plan, setPlan] = useState<ActionPlan | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (historicData.length > 1) {
      startTransition(async () => {
        setError('');
        const result = await getActionPlan(historicData, userProfile);
        if ('error' in result) {
          setError(result.error);
          setPlan(null);
        } else if (result) {
          setPlan(result);
        }
      });
    }
  }, [historicData, userProfile]);

  const renderContent = () => {
    if (isPending && !plan) {
      return (
        <div className="space-y-4 p-4">
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-4/5" />
        </div>
      );
    }

    if (error) {
      return (
        <div className="text-sm text-destructive flex items-center gap-2 p-3 rounded-md bg-destructive/10">
          <AlertTriangle className="h-4 w-4" />
          <p>{error}</p>
        </div>
      );
    }
    
    if (!plan) {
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
                    <p className="font-semibold">{plan.bestTimeOutside}</p>
                </div>
            </div>
            <div className="flex-1 p-3 bg-muted rounded-lg flex items-center gap-3">
                <Sunset className="h-6 w-6 text-orange-500"/>
                <div>
                    <p className="text-xs text-muted-foreground">Avoid being outside</p>
                    <p className="font-semibold">{plan.avoidTimeOutside}</p>
                </div>
            </div>
        </div>
        <div>
          <h4 className="font-semibold mb-2 flex items-center gap-2"><ListChecks className="h-5 w-5 text-primary"/> Your Checklist</h4>
          <ul className="space-y-2">
            {plan.dailyChecklist.map((item, index) => (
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
