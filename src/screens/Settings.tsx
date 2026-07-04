import { useState, useRef } from 'preact/hooks';
import { Icon } from '../components/Icon';
import type { UserProfile } from '../types';
import { isAIConfigured, setAIConfig, isGatewayMode, setGatewayToken as persistGatewayToken, clearGatewayToken } from '../ai';
import { exportAllData, importAllData } from '../db';

interface SettingsProps {
  profile: UserProfile | null;
  onUpdateProfile: (updates: Partial<UserProfile>) => void;
}

export function Settings({ profile, onUpdateProfile }: SettingsProps) {
  const [showAPISetup, setShowAPISetup] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [provider, setProvider] = useState<'anthropic' | 'openai'>('anthropic');
  const [showBodyMetrics, setShowBodyMetrics] = useState(false);
  const [weightInput, setWeightInput] = useState(profile?.weight?.toString() || '');
  const [heightFeet, setHeightFeet] = useState(profile?.height ? Math.floor(profile.height / 12).toString() : '');
  const [heightInches, setHeightInches] = useState(profile?.height ? (profile.height % 12).toString() : '');
  const [gender, setGender] = useState<'male' | 'female' | 'other' | undefined>(profile?.gender);
  const [importStatus, setImportStatus] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [gatewayToken, setGatewayTokenInput] = useState('');
  const [gatewayMode, setGatewayMode] = useState(isGatewayMode());
  const aiConfigured = isAIConfigured() || gatewayMode;

  const saveAPIKey = () => {
    if (apiKey.trim()) {
      setAIConfig(apiKey.trim(), provider);
      setShowAPISetup(false);
      setApiKey('');
    }
  };

  const saveGatewayToken = () => {
    if (gatewayToken.trim()) {
      persistGatewayToken(gatewayToken.trim());
      setGatewayMode(true);
      setGatewayTokenInput('');
      setShowAPISetup(false);
    }
  };

  const handleExport = async () => {
    try {
      const json = await exportAllData();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `nutrition-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      alert('Export failed. Please try again.');
    }
  };

  const handleImport = async (e: Event) => {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      await importAllData(text);
      setImportStatus('success');
      setTimeout(() => window.location.reload(), 1500);
    } catch {
      setImportStatus('error');
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div class="flex-1 overflow-y-auto no-scrollbar pb-24">
      <header class="sticky top-0 z-30 bg-bg-dark/95 backdrop-blur-md border-b border-white/5 pt-safe">
        <div class="px-4 py-4 flex items-center justify-center">
          <h1 class="text-lg font-bold tracking-tight">Settings</h1>
        </div>
      </header>

      <div class="px-4 pt-4 space-y-6">
        {/* Body Metrics */}
        <div class="space-y-2">
          <h3 class="text-sm font-bold text-slate-400 uppercase tracking-wider px-1">Body Metrics</h3>
          <button
            onClick={() => setShowBodyMetrics(!showBodyMetrics)}
            class="w-full flex items-center justify-between p-4 bg-surface-dark rounded-xl border border-white/5 hover:border-primary/30 transition-colors"
          >
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400">
                <Icon name="monitor_weight" />
              </div>
              <div class="text-left">
                <p class="font-semibold text-white">Body Metrics</p>
                <p class="text-xs text-slate-400">Weight, height, gender</p>
              </div>
            </div>
            <Icon name={showBodyMetrics ? 'expand_less' : 'chevron_right'} class="text-slate-500" />
          </button>

          {showBodyMetrics && (
            <div class="bg-surface-dark rounded-xl p-4 border border-white/5 space-y-4">
              <div>
                <label class="block text-xs font-medium text-slate-400 mb-2 uppercase tracking-wider">Weight (lbs)</label>
                <input type="number" value={weightInput} onInput={(e) => setWeightInput((e.target as HTMLInputElement).value)} placeholder="e.g. 175"
                  class="w-full bg-bg-dark border border-white/10 rounded-lg px-3 py-2.5 text-white placeholder-slate-500 focus:ring-primary focus:border-primary text-sm" />
              </div>
              <div>
                <label class="block text-xs font-medium text-slate-400 mb-2 uppercase tracking-wider">Height</label>
                <div class="flex gap-2">
                  <div class="flex-1 relative">
                    <input type="number" value={heightFeet} onInput={(e) => setHeightFeet((e.target as HTMLInputElement).value)} placeholder="5"
                      class="w-full bg-bg-dark border border-white/10 rounded-lg px-3 py-2.5 text-white placeholder-slate-500 focus:ring-primary focus:border-primary text-sm pr-8" />
                    <span class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">ft</span>
                  </div>
                  <div class="flex-1 relative">
                    <input type="number" value={heightInches} onInput={(e) => setHeightInches((e.target as HTMLInputElement).value)} placeholder="10"
                      class="w-full bg-bg-dark border border-white/10 rounded-lg px-3 py-2.5 text-white placeholder-slate-500 focus:ring-primary focus:border-primary text-sm pr-8" />
                    <span class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">in</span>
                  </div>
                </div>
              </div>
              <div>
                <label class="block text-xs font-medium text-slate-400 mb-2 uppercase tracking-wider">Gender</label>
                <div class="flex gap-2">
                  {(['male', 'female', 'other'] as const).map((g) => (
                    <button key={g} onClick={() => setGender(g)}
                      class={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${gender === g ? 'bg-primary text-bg-dark' : 'bg-white/5 text-slate-300'}`}>
                      {g.charAt(0).toUpperCase() + g.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <button
                onClick={() => {
                  const w = weightInput ? parseFloat(weightInput) : undefined;
                  const ft = parseInt(heightFeet) || 0;
                  const inc = parseInt(heightInches) || 0;
                  const totalInches = ft * 12 + inc || undefined;
                  onUpdateProfile({ weight: w, height: totalInches, gender });
                  setShowBodyMetrics(false);
                }}
                class="w-full py-2.5 bg-primary text-bg-dark rounded-lg font-semibold text-sm"
              >
                Save
              </button>
            </div>
          )}
        </div>

        {/* AI */}
        <div class="space-y-2">
          <h3 class="text-sm font-bold text-slate-400 uppercase tracking-wider px-1">AI Provider</h3>
          <button
            onClick={() => setShowAPISetup(!showAPISetup)}
            class="w-full flex items-center justify-between p-4 bg-surface-dark rounded-xl border border-white/5 hover:border-primary/30 transition-colors"
          >
            <div class="flex items-center gap-3">
              <div class={`w-10 h-10 rounded-lg flex items-center justify-center ${aiConfigured ? 'bg-primary/10 text-primary' : 'bg-yellow-500/10 text-yellow-500'}`}>
                <Icon name="smart_toy" />
              </div>
              <div class="text-left">
                <p class="font-semibold text-white">AI Setup</p>
                <p class="text-xs text-slate-400">{gatewayMode ? 'Republic gateway connected' : aiConfigured ? 'API key configured' : 'Set up your API key'}</p>
              </div>
            </div>
            <Icon name={showAPISetup ? 'expand_less' : 'chevron_right'} class="text-slate-500" />
          </button>

          {showAPISetup && (
            <div class="bg-surface-dark rounded-xl p-4 border border-white/5 space-y-4">
              <div class="space-y-2">
                <p class="text-sm font-semibold text-white">Republic gateway</p>
                <p class="text-xs text-slate-400">
                  Have a Republic app token? Keys stay server-side — this device only stores the revocable token.
                </p>
                <input type="password" value={gatewayToken} onInput={(e) => setGatewayTokenInput((e.target as HTMLInputElement).value)}
                  placeholder="plate app token"
                  class="w-full bg-bg-dark border border-white/10 rounded-lg px-3 py-2.5 text-white placeholder-slate-500 focus:ring-primary focus:border-primary text-sm" />
                <button onClick={saveGatewayToken} disabled={!gatewayToken.trim()}
                  class="w-full py-2.5 bg-primary text-bg-dark rounded-lg font-semibold text-sm disabled:opacity-50 transition-opacity">
                  Connect Gateway
                </button>
                {gatewayMode && (
                  <button onClick={() => { clearGatewayToken(); setGatewayMode(false); }}
                    class="w-full py-2 text-red-400 text-sm hover:text-red-300 transition-colors">
                    Disconnect Gateway
                  </button>
                )}
              </div>
              <div class="border-t border-white/5" />
              <p class="text-sm text-slate-300">Or connect your own AI provider key for food recognition, nutrition estimates, and smart suggestions. Your key is stored locally on your device only.</p>
              <div class="flex gap-2">
                <button onClick={() => setProvider('anthropic')}
                  class={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${provider === 'anthropic' ? 'bg-primary text-bg-dark' : 'bg-white/5 text-slate-300'}`}>Anthropic</button>
                <button onClick={() => setProvider('openai')}
                  class={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${provider === 'openai' ? 'bg-primary text-bg-dark' : 'bg-white/5 text-slate-300'}`}>OpenAI</button>
              </div>
              <input type="password" value={apiKey} onInput={(e) => setApiKey((e.target as HTMLInputElement).value)}
                placeholder={provider === 'anthropic' ? 'sk-ant-...' : 'sk-...'}
                class="w-full bg-bg-dark border border-white/10 rounded-lg px-3 py-2.5 text-white placeholder-slate-500 focus:ring-primary focus:border-primary text-sm" />
              <button onClick={saveAPIKey} disabled={!apiKey.trim()}
                class="w-full py-2.5 bg-primary text-bg-dark rounded-lg font-semibold text-sm disabled:opacity-50 transition-opacity">Save API Key</button>
              {aiConfigured && (
                <button onClick={() => { localStorage.removeItem('nutrition_ai_key'); localStorage.removeItem('nutrition_ai_provider'); setShowAPISetup(false); }}
                  class="w-full py-2 text-red-400 text-sm hover:text-red-300 transition-colors">Remove API Key</button>
              )}
            </div>
          )}
        </div>

        {/* Data */}
        <div class="space-y-2">
          <h3 class="text-sm font-bold text-slate-400 uppercase tracking-wider px-1">Data</h3>
          <div class="bg-surface-dark rounded-xl p-4 border border-white/5">
            <div class="flex items-start gap-3">
              <div class="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 shrink-0">
                <Icon name="lock" />
              </div>
              <div class="text-sm text-slate-400 space-y-1.5">
                <p>All nutrition data is stored locally on your device. Nothing is sent to any server.</p>
                <p>When using AI features, your food descriptions are sent to your selected AI provider.</p>
              </div>
            </div>
          </div>

          <div class="flex gap-2">
            <button onClick={handleExport}
              class="flex-1 flex items-center justify-center gap-2 p-4 bg-surface-dark rounded-xl border border-white/5 hover:border-primary/30 transition-colors">
              <Icon name="download" class="text-primary" />
              <span class="font-semibold text-white text-sm">Export</span>
            </button>
            <button onClick={() => fileInputRef.current?.click()}
              class="flex-1 flex items-center justify-center gap-2 p-4 bg-surface-dark rounded-xl border border-white/5 hover:border-primary/30 transition-colors">
              <Icon name="upload" class="text-blue-400" />
              <span class="font-semibold text-white text-sm">Import</span>
            </button>
            <input ref={fileInputRef} type="file" accept=".json" onChange={handleImport} class="hidden" />
          </div>

          {importStatus === 'success' && (
            <div class="flex items-center gap-2 p-3 bg-primary/10 border border-primary/20 rounded-lg text-sm text-primary font-medium">
              <Icon name="check_circle" /> Data imported! Reloading...
            </div>
          )}
          {importStatus === 'error' && (
            <div class="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-sm text-red-400 font-medium">
              <Icon name="error" /> Import failed. Check the file and try again.
            </div>
          )}
        </div>

        <div class="text-center pt-4 pb-8">
          <p class="text-slate-600 text-xs">Plate Patrol v1.0.0</p>
          <p class="text-slate-700 text-xs mt-1">Your data stays on your device</p>
        </div>
      </div>
    </div>
  );
}
