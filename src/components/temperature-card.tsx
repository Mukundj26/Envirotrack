import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Thermometer } from 'lucide-react';

interface TemperatureCardProps {
  temperature: number;
}

export function TemperatureCard({ temperature }: TemperatureCardProps) {
  return (
    <Card className="flex flex-col h-full">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Temperature</CardTitle>
        <Thermometer className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-center">
        <div className="text-6xl font-bold">
          {temperature.toFixed(1)}
          <span className="text-4xl text-muted-foreground">°C</span>
        </div>
        <p className="text-xs text-muted-foreground pt-1">Current ambient temperature.</p>
      </CardContent>
    </Card>
  );
}
