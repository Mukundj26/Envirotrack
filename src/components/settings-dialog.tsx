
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { Settings, UserCircle } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import type { UserProfile, HealthCondition, AgeGroup, ActivityLevel } from '@/lib/types';

interface SettingsDialogProps {
  profile: UserProfile;
  onProfileChange: (profile: UserProfile) => void;
}


export function SettingsDialog({ profile, onProfileChange }: SettingsDialogProps) {
  const [aqiThreshold, setAqiThreshold] = useState(150);
  const [humidityThreshold, setHumidityThreshold] = useState(80);
  const [smsEnabled, setSmsEnabled] = useState(false);
  const { toast } = useToast();

  const handleSave = () => {
    // In a real app, this would save to a backend.
    console.log({ aqiThreshold, humidityThreshold, smsEnabled, profile });
    toast({
      title: 'Settings Saved',
      description:
        'Your new thresholds and notification preferences have been saved.',
    });
  };

  const handleConditionChange = (condition: HealthCondition, checked: boolean | 'indeterminate') => {
    const currentConditions = profile.healthConditions || [];
    let newConditions: HealthCondition[];
    if (checked) {
      newConditions = [...currentConditions, condition];
    } else {
      newConditions = currentConditions.filter(c => c !== condition);
    }
    onProfileChange({ ...profile, healthConditions: newConditions });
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
            Configure thresholds, notifications, and your health profile.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="space-y-4">
            <h4 className="font-medium flex items-center gap-2"><UserCircle className="h-5 w-5" /> Health Profile</h4>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="age-group" className="text-right">Age Group</Label>
              <Select
                value={profile.ageGroup}
                onValueChange={(value: AgeGroup) => onProfileChange({ ...profile, ageGroup: value })}
              >
                <SelectTrigger id="age-group" className="col-span-3">
                  <SelectValue placeholder="Select age group" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="child">Child (0-17)</SelectItem>
                  <SelectItem value="adult">Adult (18-64)</SelectItem>
                  <SelectItem value="senior">Senior (65+)</SelectItem>
                </SelectContent>
              </Select>
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
               <Label className="text-right">Health Conditions</Label>
               <div className="col-span-3 space-y-2">
                <div className="flex items-center gap-2">
                  <Checkbox id="asthma" checked={profile.healthConditions?.includes('asthma')} onCheckedChange={(checked) => handleConditionChange('asthma', checked)} />
                  <Label htmlFor="asthma" className="font-normal">Asthma</Label>
                </div>
                 <div className="flex items-center gap-2">
                  <Checkbox id="allergies" checked={profile.healthConditions?.includes('allergies')} onCheckedChange={(checked) => handleConditionChange('allergies', checked)} />
                  <Label htmlFor="allergies" className="font-normal">Allergies</Label>
                </div>
                 <div className="flex items-center gap-2">
                  <Checkbox id="heart_condition" checked={profile.healthConditions?.includes('heart_condition')} onCheckedChange={(checked) => handleConditionChange('heart_condition', checked)} />
                  <Label htmlFor="heart_condition" className="font-normal">Heart Condition</Label>
                </div>
               </div>
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="activity-level" className="text-right">Activity Level</Label>
               <Select
                 value={profile.activityLevel}
                 onValueChange={(value: ActivityLevel) => onProfileChange({ ...profile, activityLevel: value })}
              >
                <SelectTrigger id="activity-level" className="col-span-3">
                  <SelectValue placeholder="Select activity level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sedentary">Sedentary</SelectItem>
                  <SelectItem value="moderate">Moderate</SelectItem>
                  <SelectItem value="active">Active/Outdoor</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-4">
             <h4 className="font-medium">Alerts</h4>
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
