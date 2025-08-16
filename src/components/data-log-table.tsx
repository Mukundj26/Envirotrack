import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import { History } from 'lucide-react';
import type { EnvironmentalData } from '@/lib/types';
import { format } from 'date-fns';

interface DataLogTableProps {
  data: EnvironmentalData[];
}

export function DataLogTable({ data }: DataLogTableProps) {
  const reversedData = [...data].reverse();

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <div className="flex items-center gap-2">
          <History className="h-5 w-5" />
          <CardTitle>Data Log</CardTitle>
        </div>
        <CardDescription>Recent history of sensor readings.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <ScrollArea className="h-64">
          <Table>
            <TableHeader className="sticky top-0 bg-card">
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead className="text-right">AQI</TableHead>
                <TableHead className="text-right">Humidity</TableHead>
                <TableHead className="text-right">Moisture</TableHead>
                <TableHead className="text-right">Temp</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reversedData.map((log, index) => (
                <TableRow key={`${log.timestamp}-${index}`}>
                  <TableCell className="font-medium">
                    {format(new Date(log.timestamp), 'Pp')}
                  </TableCell>
                  <TableCell className="text-right">{log.aqi}</TableCell>
                  <TableCell className="text-right">{log.humidity}%</TableCell>
                  <TableCell className="text-right">{log.moisture}%</TableCell>
                  <TableCell className="text-right">
                    {log.temperature.toFixed(1)}°C
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
