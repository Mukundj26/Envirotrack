import { SettingsDialog } from '@/components/settings-dialog';
import { Leaf } from 'lucide-react';

export function Header({ children }: { children?: React.ReactNode }) {
  return (
    <header className="flex items-center justify-between p-4 border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <Leaf className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-bold font-headline">EnviroTrack</h1>
      </div>
      {children}
    </header>
  );
}
