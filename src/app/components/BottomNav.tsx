import { Home, Heart, AlertTriangle, Syringe, User } from 'lucide-react';
import { NavItem, Screen, NavigateFn, ACCENT, DANGER } from './WireframeUtils';

interface Props {
  active: NavItem;
  onNavigate: NavigateFn;
}

const items: { icon: React.ComponentType<{ size: number; color: string }>; label: string; nav: NavItem; screen: Screen }[] = [
  { icon: Home, label: 'Início', nav: 'home', screen: 'home' },
  { icon: Heart, label: 'Adoção', nav: 'adoption', screen: 'adoption' },
  { icon: AlertTriangle, label: 'SOS', nav: 'sos', screen: 'sos' },
  { icon: Syringe, label: 'Vacinas', nav: 'vaccination', screen: 'vaccination' },
  { icon: User, label: 'Perfil', nav: 'profile', screen: 'profile' },
];

export function BottomNav({ active, onNavigate }: Props) {
  return (
    <div
      style={{
        display: 'flex',
        borderTop: '1px solid #F0F1F3',
        background: 'white',
        height: 60,
        flexShrink: 0,
      }}
    >
      {items.map(({ icon: Icon, label, nav, screen }) => {
        const isActive = active === nav;
        const isSOS = nav === 'sos';
        const color = isActive ? (isSOS ? DANGER : ACCENT) : '#9CA3AF';

        return (
          <button
            key={nav}
            onClick={() => onNavigate(screen, nav)}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 2,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              position: 'relative',
            }}
          >
            {isSOS ? (
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  background: isActive ? DANGER : '#EF4444',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: -4,
                  position: 'relative',
                  top: -14,
                  boxShadow: isActive
                    ? '0 4px 16px rgba(239,68,68,0.55)'
                    : '0 4px 14px rgba(239,68,68,0.4)',
                  border: '3px solid white',
                }}
              >
                <Icon size={20} color="white" />
              </div>
            ) : (
              <Icon size={18} color={color} />
            )}
            <span
              style={{
                fontSize: 9,
                fontWeight: isActive ? 600 : 400,
                color,
                lineHeight: 1,
              }}
            >
              {label}
            </span>
            {isActive && !isSOS && (
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: 20,
                  height: 2,
                  background: color,
                  borderRadius: '0 0 2px 2px',
                }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
