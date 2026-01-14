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
import { getPrediction } from '@/app/actions';
import type { EnvironmentalData } from '@/lib/types';
import { AlertCircle, CheckCircle, Clock, TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PredictiveAlertCardProps {
  historicData: EnvironmentalData[];
}

type RiskLevel = 'Low' | 'Moderate' | 'High';

const riskLevelConfig = {
  Low: {
    icon: CheckCircle,
    className: 'text-green-500',
    title: 'Low Risk',
  },
  Moderate: {
    icon: AlertCircle,
    className: 'text-yellow-500',
    title: 'Moderate Risk',
  },
  High: {
    icon: TrendingUp,
    className: 'text-red-500',
    title: 'High Risk',
  },
};

export function PredictiveAlertCard({ historicData }: PredictiveAlertCardProps) {
  const [isPending, startTransition] = useTransition();
  const [prediction, setPrediction] = useState<{
    riskLevel: RiskLevel;
    alertMessage: string;
    recommendedAction: string;
  } | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    startTransition(async () => {
      setError('');
      const result = await getPrediction(historicData);
      if ('error' in result) {
        setError(result.error);
        setPrediction(null);
      } else if (result) {
        setPrediction(result);
      }
    });
  }, [historicData]);

  const renderContent = () => {
    if (isPending && !prediction) {
      return (
        <div className="space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-full" />
        </div>
      );
    }

    if (error) {
      return <p className="text-sm text-destructive">{error}</p>;
    }

    if (!prediction || prediction.riskLevel === 'Low') {
      const Icon = riskLevelConfig.Low.icon;
      return (
        <div className="flex items-center gap-3">
          <Icon className={cn("h-6 w-6 shrink-0", riskLevelConfig.Low.className)} />
          <div>
            <p className="font-semibold">{riskLevelConfig.Low.title}</p>
            <p className="text-sm text-muted-foreground">
              Environmental conditions appear stable.
            </p>
          </div>
        </div>
      );
    }
    
    const config = riskLevelConfig[prediction.riskLevel];
    const Icon = config.icon;

    return (
       <div className="flex items-start gap-4">
        <Icon className={cn("h-6 w-6 shrink-0", config.className)} />
        <div>
           <p className={cn("font-bold", config.className)}>{config.title}: {prediction.alertMessage}</p>
           <p className="text-sm text-muted-foreground mt-1">{prediction.recommendedAction}</p>
        </div>
      </div>
    );
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          <CardTitle>Predictive Alert</CardTitle>
        </div>
        <CardDescription>AI-powered forecast for the next 6-12 hours.</CardDescription>
      </CardHeader>
      <CardContent>
        {renderContent()}
      </CardContent>
    </Card>
  );
}
