import { Router, Route } from 'preact-iso';
import { BottomNav } from './components/BottomNav';
import { NavSlotProvider } from './components/NavSlot';
import { Nutrition } from './screens/Nutrition';
import { History } from './screens/History';
import { Settings } from './screens/Settings';
import { useProfile } from './hooks';

export function App() {
  const { profile, updateProfile } = useProfile();

  return (
    <div class="h-full flex flex-col relative">
      <Router>
        <Route path="/" component={Nutrition} profile={profile} mode="dashboard" />
        <Route path="/log" component={Nutrition} profile={profile} mode="log" />
        <Route path="/chat" component={Nutrition} profile={profile} mode="chat" />
        <Route path="/history" component={History} profile={profile} />
        <Route path="/settings" component={Settings} profile={profile} onUpdateProfile={updateProfile} />
        <Route default component={Nutrition} profile={profile} mode="dashboard" />
      </Router>
      <BottomNav />
    </div>
  );
}
