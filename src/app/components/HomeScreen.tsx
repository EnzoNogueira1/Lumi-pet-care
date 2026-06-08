import { Bell, Search, Stethoscope, MessageCircle, MapPin, PawPrint, AlertTriangle, ChevronRight } from 'lucide-react';
import { NavigateFn, WireCard, Screen, NavItem, ACCENT, DANGER, ACCENT_LIGHT } from './WireframeUtils';

const shortcuts: { Icon: React.ComponentType<{ size: number; color: string }>; label: string; sub: string; screen: Screen; nav?: NavItem; bg: string; iconColor: string }[] = [
  { Icon: Stethoscope, label: 'Clínicas', sub: 'Encontre atendimento próximo', screen: 'sos', nav: 'sos', bg: '#EFF6FF', iconColor: '#2563EB' },
  { Icon: MessageCircle, label: 'Chat IA', sub: 'Tire dúvidas sobre seu pet', screen: 'ai-chat', nav: 'ai-chat', bg: ACCENT_LIGHT, iconColor: ACCENT },
  { Icon: MapPin, label: 'Pets Perdidos', sub: 'Encontrar ou divulgar pets', screen: 'lost-pets', nav: 'lost-pets', bg: '#FFF7ED', iconColor: '#EA580C' },
  { Icon: PawPrint, label: 'Meus Pets', sub: 'Gerencie seus animais', screen: 'my-pets', bg: '#F0FDF4', iconColor: '#16A34A' },
];

const notifications = [
  { text: 'A vacina antirrábica do Max vence em 3 dias', time: 'há 2h', dot: DANGER },
  { text: 'Novos pets disponíveis para adoção perto de você', time: 'há 5h', dot: ACCENT },
  { text: 'Alerta de pet perdido na sua região', time: 'há 1d', dot: '#EA580C' },
];

interface Props {
  navigate: NavigateFn;
  hasUnread: boolean;
  onOpenNotifications: () => void;
}

export function HomeScreen({ navigate, hasUnread, onOpenNotifications }: Props) {
  return (
    <div style={{ height: '100%', overflow: 'auto', background: '#F8F9FB' }}>
      {/* Header */}
      <div
        style={{
          background: 'white',
          padding: '16px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid #F0F1F3',
        }}
      >
        <div>
          <div style={{ fontSize: 12, color: '#9CA3AF', fontWeight: 400 }}>Bom dia,</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#111827' }}>Olá, Camis!</div>
        </div>
        <button
          onClick={onOpenNotifications}
          style={{
            position: 'relative',
            background: '#F3F4F6',
            border: 'none',
            borderRadius: '50%',
            width: 40,
            height: 40,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <Bell size={18} color="#374151" />
          {hasUnread && (
            <div
              style={{
                position: 'absolute',
                top: 8,
                right: 8,
                width: 8,
                height: 8,
                background: DANGER,
                borderRadius: '50%',
                border: '2px solid white',
              }}
            />
          )}
        </button>
      </div>

      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Search bar */}
        <div style={{ position: 'relative' }}>
          <Search
            size={15}
            color="#9CA3AF"
            style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
          />
          <input
            type="text"
            placeholder="Buscar pets, clínicas, vacinas..."
            style={{
              width: '100%',
              background: 'white',
              border: '1px solid #E9ECF0',
              borderRadius: 12,
              padding: '12px 14px 12px 40px',
              fontSize: 13,
              color: '#111827',
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
        </div>

        {/* SOS Emergency Card */}
        <div
          onClick={() => navigate('sos', 'sos')}
          style={{
            background: '#FEF2F2',
            border: '1px solid #FECACA',
            borderRadius: 20,
            padding: 18,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            cursor: 'pointer',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              right: -16,
              top: -16,
              width: 100,
              height: 100,
              borderRadius: '50%',
              background: 'rgba(239,68,68,0.06)',
            }}
          />
          <div>
            <div
              style={{
                display: 'inline-flex',
                padding: '3px 10px',
                background: '#FEE2E2',
                borderRadius: 20,
                marginBottom: 8,
              }}
            >
              <span style={{ fontSize: 10, color: DANGER, fontWeight: 700, letterSpacing: 0.8 }}>EMERGÊNCIA</span>
            </div>
            <div style={{ fontSize: 17, fontWeight: 700, color: '#991B1B' }}>SOS Emergência</div>
            <div style={{ fontSize: 12, color: '#B91C1C', marginTop: 3, opacity: 0.8 }}>
              Encontrar clínica veterinária próxima
            </div>
          </div>
          <div
            style={{
              width: 52,
              height: 52,
              background: DANGER,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 2px 8px rgba(239,68,68,0.35)',
            }}
          >
            <AlertTriangle size={24} color="white" />
          </div>
        </div>

        {/* Quick access shortcuts */}
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 12,
            }}
          >
            <div style={{ fontSize: 15, fontWeight: 600, color: '#111827' }}>Acesso Rápido</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {shortcuts.map(({ Icon, label, sub, screen, nav, bg, iconColor }) => (
              <WireCard
                key={label}
                onClick={() => navigate(screen, nav)}
                style={{ padding: 16 }}
              >
                <div
                  style={{
                    width: 42,
                    height: 42,
                    background: bg,
                    borderRadius: 14,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 10,
                  }}
                >
                  <Icon size={21} color={iconColor} />
                </div>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>{label}</div>
                <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 3, lineHeight: 1.4 }}>{sub}</div>
              </WireCard>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 12,
            }}
          >
            <div style={{ fontSize: 15, fontWeight: 600, color: '#111827' }}>Alertas Recentes</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 2, cursor: 'pointer' }}>
              <span style={{ fontSize: 12, color: ACCENT }}>Ver todos</span>
              <ChevronRight size={13} color={ACCENT} />
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {notifications.map((n, i) => (
              <WireCard key={i} style={{ padding: '12px 14px', display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: n.dot,
                    flexShrink: 0,
                    marginTop: 4,
                  }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, color: '#374151', lineHeight: 1.45 }}>{n.text}</div>
                  <div style={{ fontSize: 10, color: '#9CA3AF', marginTop: 4 }}>{n.time}</div>
                </div>
              </WireCard>
            ))}
          </div>
        </div>

        <div style={{ height: 8 }} />
      </div>
    </div>
  );
}
