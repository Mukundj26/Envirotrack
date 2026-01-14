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
import { AlertTriangle, CheckCircle, Clock, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PredictiveAlertCardProps {
  historicData: EnvironmentalData[];
}

type RiskLevel = 'Low' | 'Moderate' | 'High';

const riskLevelConfig = {
  Low: {
    icon: CheckCircle,
    className: 'text-green-500',
    bgClassName: 'bg-green-500/10',
    title: 'Low Risk',
  },
  Moderate: {
    icon: AlertTriangle,
    className: 'text-yellow-500',
    bgClassName: 'bg-yellow-500/10',
    title: 'Moderate Risk',
  },
  High: {
    icon: TrendingUp,
    className: 'text-red-500',
    bgClassName: 'bg-red-500/10',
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
    if (historicData.length > 1) {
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
    }
  }, [historicData]);

  const renderContent = () => {
    if (isPending && !prediction) {
      return (
        <div className="space-y-3 p-4">
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-4 w-full" />
        </div>
      );
    }

    if (error) {
      return <p className="text-sm text-destructive p-4">{error}</p>;
    }
    
    const effectiveRisk = prediction?.riskLevel || 'Low';
    const config = riskLevelConfig[effectiveRisk];
    const Icon = config.icon;

    if (!prediction || prediction.riskLevel === 'Low') {
      return (
        <div className="flex items-center gap-3 p-4">
          <Icon className={cn("h-6 w-6 shrink-0", config.className)} />
          <div>
            <p className="font-semibold">{config.title}</p>
            <p className="text-sm text-muted-foreground">
              Environmental conditions appear stable.
            </p>
          </div>
        </div>
      );
    }

    return (
       <div className={cn("flex items-start gap-4 p-4 rounded-lg", config.bgClassName)}>
        <Icon className={cn("h-6 w-6 shrink-0 mt-1", config.className)} />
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
