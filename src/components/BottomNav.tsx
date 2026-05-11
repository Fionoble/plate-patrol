import { useLocation } from 'preact-iso';
import { Icon } from './Icon';
import { NavSlotTarget } from './NavSlot';

const tabs = [
  { id: '/', icon: 'dashboard', label: 'Dashboard' },
  { id: '/log', icon: 'add_box', label: 'Log' },

  { id: '/chat', icon: 'forum', label: 'Chat' },
  { id: '/history', icon: 'history', label: 'History' },
];

export function BottomNav() {
  const { path, route } = useLocation();
  const activePath = path === '/settings' ? '/history' : path;

  return (
    <div class="fixed bottom-0 left-0 right-0 z-50 flex flex-col items-center pointer-events-none pb-safe">
      <NavSlotTarget />
      <nav class="nav-island pointer-events-auto mx-4 mb-2 px-2 py-1.5 flex items-center justify-around gap-1 max-w-[400px] w-full">
        {tabs.map((tab) => {
          const isActive = activePath === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => route(tab.id)}
              class={`nav-tab flex flex-col items-center gap-0.5 py-1.5 px-3 min-w-0 flex-1 rounded-2xl transition-all duration-300 ${
                isActive ? 'nav-tab-active' : ''
              }`}
            >
              <Icon
                name={tab.icon}
                filled={isActive}
                class={`transition-all duration-300 ${
                  isActive ? 'text-primary text-[22px] drop-shadow-[0_0_8px_rgba(96,165,250,0.4)]' : 'text-white/50 text-[20px]'
                }`}
              />
              <span class={`text-[9px] font-semibold tracking-wide transition-all duration-300 ${
                isActive ? 'text-primary' : 'text-white/40'
              }`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
