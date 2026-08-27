import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { ErrorBoundary } from '@/components/error-boundary';
import { useGamePersistence } from '@/hooks/use-game-persistence';
import { cars } from '@/data/cars';
import { GamePage, type RaceResult } from '@/pages/game';
import { GaragePage } from '@/pages/garage';
import { MenuPage } from '@/pages/menu';
import { ResultsPage } from '@/pages/results';
import { SettingsPage } from '@/pages/settings';
import NotFound from '@/pages/not-found';
import { Route, Switch, useLocation, Router as WouterRouter } from 'wouter';

const queryClient = new QueryClient();
function RoutedApp() {
  const [location, setLocation] = useLocation();
  const { profile, update, updateSettings } = useGamePersistence();
  const [result, setResult] = useState<RaceResult | null>(null);
  const selectedCar = cars.find((car) => car.id === profile.selectedCar) ?? cars[0];
  const finish = (race: RaceResult) => { setResult(race); update({ credits: profile.credits + race.credits }); };
  const reset = () => { if (window.confirm('Reset all Neon Apex progress?')) { localStorage.removeItem('neon-apex-profile-v1'); window.location.reload(); } };
  return <ErrorBoundary resetKey={location}><Switch><Route path="/" component={() => <MenuPage credits={profile.credits} />} /><Route path="/drive" component={() => <GamePage selectedCar={selectedCar} onFinish={finish} />} /><Route path="/garage" component={() => <GaragePage profile={profile} update={update} />} /><Route path="/settings" component={() => <SettingsPage profile={profile} updateSettings={updateSettings} reset={reset} />} /><Route path="/results" component={() => <ResultsPage result={result} credits={profile.credits} />} /><Route component={NotFound} /></Switch></ErrorBoundary>;
}
function App() {
  return <QueryClientProvider client={queryClient}><TooltipProvider><WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}><RoutedApp /></WouterRouter><Toaster /></TooltipProvider></QueryClientProvider>;
}
export default App;