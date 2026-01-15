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
import { AlertTriangle, CheckCircle, Clock, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PredictiveAlertCardProps {
  analysis: EnvironmentalAnalyzerOutput | null;
  isLoading: boolean;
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

export function PredictiveAlertCard({ analysis, isLoading }: PredictiveAlertCardProps) {

  const renderContent = () => {
    if (isLoading && !analysis) {
      return (
        <div className="space-y-3 p-4">
          <Skeleton className="h-8 w-1/2" />
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-4 w-full" />
        </div>
      );
    }
    
    const effectiveRisk = analysis?.riskLevel || 'Low';
    const config = riskLevelConfig[effectiveRisk];
    const Icon = config.icon;

    return (
      <div className={cn("flex items-start gap-4 p-4 rounded-lg h-full", effectiveRisk !== 'Low' && config.bgClassName)}>
        <div className="flex-1">
          {analysis && effectiveRisk !== 'Low' ? (
             <>
                <div className="flex items-center gap-2">
                   <Icon className={cn("h-6 w-6 shrink-0", config.className)} />
                   <p className={cn("font-bold", config.className)}>{config.title}: {analysis.keyRiskFactors.join(', ')}</p>
                </div>
                <p className="text-sm text-muted-foreground mt-2">{analysis.explanation}</p>
             </>
          ) : (
            <div className="flex items-center gap-3">
              <Icon className={cn("h-6 w-6 shrink-0", config.className)} />
              <div>
                <p className="font-semibold">{config.title}</p>
                <p className="text-sm text-muted-foreground">
                  Environmental conditions appear stable.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          <CardTitle>AI Risk Analysis</CardTitle>
        </div>
        <CardDescription>AI-powered analysis of health risks.</CardDescription>
      </CardHeader>
      <CardContent>
        {renderContent()}
      </CardContent>
    </Card>
  );
}
