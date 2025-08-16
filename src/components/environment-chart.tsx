'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Droplets, Waves } from 'lucide-react';
import type { EnvironmentalData } from '@/lib/types';
import { format } from 'date-fns';

interface EnvironmentChartProps {
  data: EnvironmentalData[];
}

const chartConfig = {
  humidity: {
    label: 'Humidity',
    color: 'hsl(var(--chart-1))',
    icon: Droplets,
  },
  moisture: {
    label: 'Moisture',
    color: 'hsl(var(--chart-2))',
    icon: Waves,
  },
} satisfies ChartConfig;

export function EnvironmentChart({ data }: EnvironmentChartProps) {
  const formattedData = data.map((d) => ({
    ...d,
    timestamp: format(new Date(d.timestamp), 'HH:mm'),
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Environment Trends</CardTitle>
        <CardDescription>Humidity and moisture levels over time.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={formattedData}
              margin={{
                top: 5,
                right: 20,
                left: -10,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="timestamp"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                fontSize={12}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                fontSize={12}
                unit="%"
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="humidity"
                stroke="var(--color-humidity)"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="moisture"
                stroke="var(--color-moisture)"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
