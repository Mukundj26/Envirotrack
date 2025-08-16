'use client';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Settings } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export function SettingsDialog() {
  const [aqiThreshold, setAqiThreshold] = useState(150);
  const [humidityThreshold, setHumidityThreshold] = useState(80);
  const [smsEnabled, setSmsEnabled] = useState(false);
  const { toast } = useToast();

  const handleSave = () => {
    // In a real app, this would save to a backend.
    console.log({ aqiThreshold, humidityThreshold, smsEnabled });
    toast({
      title: 'Settings Saved',
      description:
        'Your new thresholds and notification preferences have been saved.',
    });
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon">
          <Settings className="h-5 w-5" />
          <span className="sr-only">Settings</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Settings & Alerts</DialogTitle>
          <DialogDescription>
            Configure thresholds and notifications for your environment.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="aqi" className="text-right col-span-2">
              AQI Alert Threshold
            </Label>
            <Input
              id="aqi"
              type="number"
              value={aqiThreshold}
              onChange={(e) => setAqiThreshold(Number(e.target.value))}
              className="col-span-2"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="humidity" className="text-right col-span-2">
              Humidity Alert Threshold (%)
            </Label>
            <Input
              id="humidity"
              type="number"
              value={humidityThreshold}
              onChange={(e) => setHumidityThreshold(Number(e.target.value))}
              className="col-span-2"
            />
          </div>
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
              <Label htmlFor="sms-notifications" className="text-base">
                SMS Notifications
              </Label>
              <p className="text-sm text-muted-foreground">
                Receive alerts on your phone.
              </p>
            </div>
            <Switch
              id="sms-notifications"
              checked={smsEnabled}
              onCheckedChange={setSmsEnabled}
            />
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSave} type="submit">
            Save changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
