import { ArrowLeft, Bell, PawPrint, Info, ChevronRight } from 'lucide-react';
import { NavigateFn, ACCENT, ACCENT_LIGHT, DANGER } from './WireframeUtils';

type Notification = {
  id: number;
  icon: React.ComponentType<{ size: number; color: string }>;
  iconBg: string;
  iconColor: string;
  title: string;
  desc: string;
  time: string;
  read: boolean;
};

const notificationList: Notification[] = [
  {
    id: 1,
    icon: Bell,
    iconBg: '#FEE2E2',
    iconColor: DANGER,
    title: 'Reforço da vacina do Max em 5 dias!',
    desc: 'Agende a consulta para manter a vacinação do Max em dia.',
    time: 'há 1h',
    read: false,
  },
  {
    id: 2,
    icon: PawPrint,
    iconBg: '#FDF2F8',
    iconColor: '#DB2777',
    title: 'Novo pet para adoção com o seu perfil!',
    desc: 'Um Golden Retriever, 2 anos, disponível perto de você.',
    time: 'há 3h',
    read: false,
  },
  {
    id: 3,
    icon: Info,
    iconBg: ACCENT_LIGHT,
    iconColor: ACCENT,
    title: 'Comunicação geral do app',
    desc: 'Novidades e melhorias chegaram ao LUMI. Confira as atualizações!',
    time: 'há 1d',
    read: true,
  },
];

interface Props {
  navigate: NavigateFn;
  onRead: () => void;
}

export function NotificationsScreen({ navigate, onRead }: Props) {
  const unreadCount = notificationList.filter((n) => !n.read).length;

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#F8F9FB' }}>
      {/* Header */}
      <div
        style={{
          background: 'white',
          padding: '16px',
          borderBottom: '1px solid #F0F1F3',
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <button
          onClick={() => { onRead(); navigate('home', 'home'); }}
          style={{
            width: 36,
            height: 36,
            background: '#F3F4F6',
            border: 'none',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          <ArrowLeft size={17} color="#374151" />
        </button>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#111827' }}>Notificações</div>
          {unreadCount > 0 && (
            <div style={{ fontSize: 11, color: DANGER, fontWeight: 500, marginTop: 1 }}>
              {unreadCount} não {unreadCount === 1 ? 'lida' : 'lidas'}
            </div>
          )}
        </div>
      </div>

      {/* List */}
      <div style={{ flex: 1, overflow: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: 0 }}>
        {/* Section label */}
        <div style={{ fontSize: 11, fontWeight: 700, color: '#9CA3AF', letterSpacing: 0.8, marginBottom: 10 }}>
          RECENTES
        </div>

        <div
          style={{
            background: 'white',
            borderRadius: 16,
            border: '1px solid #F0F1F3',
            overflow: 'hidden',
            boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
          }}
        >
          {notificationList.map((notif, i) => {
            const Icon = notif.icon;
            return (
              <div key={notif.id}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 12,
                    padding: '14px 16px',
                    background: notif.read ? 'white' : '#FAFAFE',
                    cursor: 'pointer',
                    position: 'relative',
                  }}
                >
                  {/* Unread dot */}
                  {!notif.read && (
                    <div
                      style={{
                        position: 'absolute',
                        left: 6,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        background: ACCENT,
                      }}
                    />
                  )}

                  {/* Icon */}
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 14,
                      background: notif.iconBg,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={20} color={notif.iconColor} />
                  </div>

                  {/* Text */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: notif.read ? 500 : 700,
                        color: '#111827',
                        lineHeight: 1.4,
                        marginBottom: 3,
                      }}
                    >
                      {notif.title}
                    </div>
                    <div style={{ fontSize: 12, color: '#6B7280', lineHeight: 1.45 }}>
                      {notif.desc}
                    </div>
                    <div style={{ fontSize: 10, color: '#9CA3AF', marginTop: 5 }}>{notif.time}</div>
                  </div>

                  <ChevronRight size={14} color="#C4C7CC" style={{ flexShrink: 0, marginTop: 2 }} />
                </div>

                {/* Divider */}
                {i < notificationList.length - 1 && (
                  <div style={{ height: 1, background: '#F3F4F6', marginLeft: 70 }} />
                )}
              </div>
            );
          })}
        </div>

        {/* "Ver todas" button */}
        <button
          style={{
            marginTop: 20,
            width: '100%',
            padding: '13px 0',
            background: 'white',
            border: `1.5px solid ${ACCENT}`,
            borderRadius: 14,
            color: ACCENT,
            fontSize: 14,
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
          }}
        >
          Ver todas as notificações
        </button>

        <div style={{ height: 24 }} />
      </div>
    </div>
  );
}
