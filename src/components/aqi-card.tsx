import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Wind } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AqiCardProps {
  aqi: number;
}

const getAqiInfo = (aqi: number) => {
  if (aqi <= 50)
    return {
      level: 'Good',
      className: 'text-green-500',
      bgClassName: 'bg-green-500/10',
      description: 'Air quality is excellent.',
    };
  if (aqi <= 100)
    return {
      level: 'Moderate',
      className: 'text-yellow-500',
      bgClassName: 'bg-yellow-500/10',
      description: 'Air quality is acceptable.',
    };
  if (aqi <= 150)
    return {
      level: 'Unhealthy for Sensitive Groups',
      className: 'text-orange-500',
      bgClassName: 'bg-orange-500/10',
      description: 'May cause issues for some.',
    };
  if (aqi <= 200)
    return {
      level: 'Unhealthy',
      className: 'text-red-500',
      bgClassName: 'bg-red-500/10',
      description: 'Everyone may experience effects.',
    };
  if (aqi <= 300)
    return {
      level: 'Very Unhealthy',
      className: 'text-purple-500',
      bgClassName: 'bg-purple-500/10',
      description: 'Health alert: serious effects.',
    };
  return {
    level: 'Hazardous',
    className: 'text-destructive',
    bgClassName: 'bg-destructive/10',
    description: 'Health warning of emergency conditions.',
  };
};

export function AqiCard({ aqi }: AqiCardProps) {
  const { level, className, bgClassName, description } = getAqiInfo(aqi);

  return (
    <Card className={cn("flex flex-col h-full transition-colors duration-500", bgClassName)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Air Quality Index</CardTitle>
        <Wind className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-center">
        <div
          className={cn(
            'text-7xl font-bold transition-colors duration-500',
            className
          )}
        >
          {Math.round(aqi)}
        </div>
        <p className="text-sm font-bold text-muted-foreground pt-1">{level}</p>
        <p className="text-xs text-muted-foreground ">{description}</p>
      </CardContent>
    </Card>
  );
}
