import { ChevronRight, PawPrint, Bell, Shield, Lock, HelpCircle, LogOut, Edit3 } from 'lucide-react';
import { NavigateFn, WireCard, ACCENT, ACCENT_LIGHT, DANGER } from './WireframeUtils';

const menuSections = [
  {
    items: [
      { Icon: PawPrint, label: 'Meus Pets', sub: '2 pets cadastrados', badge: null, bg: ACCENT_LIGHT, iconColor: ACCENT, screen: 'my-pets' as const },
      { Icon: Bell, label: 'Notificações', sub: 'Gerenciar alertas', badge: '3', bg: '#FEF3C7', iconColor: '#D97706', screen: 'notifications' as const },
    ],
  },
  {
    items: [
      { Icon: Shield, label: 'Privacidade', sub: 'Dados & permissões', badge: null, bg: '#DCFCE7', iconColor: '#16A34A', screen: null },
      { Icon: Lock, label: 'Segurança', sub: 'Senha & verificação em 2 etapas', badge: null, bg: '#DBEAFE', iconColor: '#2563EB', screen: null },
      { Icon: HelpCircle, label: 'Ajuda & Suporte', sub: 'FAQ & fale conosco', badge: null, bg: '#F3F4F6', iconColor: '#6B7280', screen: null },
    ],
  },
];

export function ProfileScreen({ navigate }: { navigate: NavigateFn }) {
  return (
    <div style={{ height: '100%', overflow: 'auto', background: '#F8F9FB' }}>
      {/* Profile header card */}
      <div
        style={{
          background: 'white',
          padding: '24px 20px 20px',
          borderBottom: '1px solid #F0F1F3',
        }}
      >
        {/* Avatar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
          <div style={{ position: 'relative' }}>
            <div
              style={{
                width: 68,
                height: 68,
                background: '#E5E7EB',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 26,
                fontWeight: 700,
                color: '#6B7280',
              }}
            >
              CM
            </div>
            <button
              style={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                width: 24,
                height: 24,
                background: ACCENT,
                border: '2px solid white',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <Edit3 size={11} color="white" />
            </button>
          </div>

          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#111827' }}>Camila Maneira</div>
            <div style={{ fontSize: 12, color: '#9CA3AF', marginTop: 2 }}>xxxx@gmail.com</div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                marginTop: 6,
                padding: '3px 8px',
                background: ACCENT_LIGHT,
                borderRadius: 10,
              }}
            >
              <PawPrint size={10} color={ACCENT} />
              <span style={{ fontSize: 10, color: ACCENT, fontWeight: 600 }}>Amante de Pets</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div
          style={{
            display: 'flex',
            borderRadius: 14,
            background: '#F8F9FB',
            padding: '12px 0',
            border: '1px solid #F0F1F3',
          }}
        >
          {[
            { label: 'Meus Pets', value: '2' },
            { label: 'Adotados', value: '1' },
            { label: 'Ajudados', value: '5' },
          ].map(({ label, value }, i) => (
            <div
              key={label}
              style={{
                flex: 1,
                textAlign: 'center',
                borderRight: i < 2 ? '1px solid #E9ECF0' : 'none',
              }}
            >
              <div style={{ fontSize: 20, fontWeight: 800, color: '#111827' }}>{value}</div>
              <div style={{ fontSize: 10, color: '#9CA3AF', marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Menu sections */}
      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
        {menuSections.map((section, si) => (
          <WireCard key={si} style={{ overflow: 'hidden' }}>
            {section.items.map(({ Icon, label, sub, badge, bg, iconColor, screen: itemScreen }, i) => (
              <div key={label}>
                <div
                  onClick={() => { if (itemScreen) navigate(itemScreen); }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '13px 16px',
                    cursor: 'pointer',
                  }}
                >
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      background: bg,
                      borderRadius: 11,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={18} color={iconColor} />
                  </div>

                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>{label}</div>
                    <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 1 }}>{sub}</div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {badge && (
                      <div
                        style={{
                          width: 20,
                          height: 20,
                          background: ACCENT,
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 10,
                          color: 'white',
                          fontWeight: 700,
                        }}
                      >
                        {badge}
                      </div>
                    )}
                    <ChevronRight size={15} color="#C4C7CC" />
                  </div>
                </div>

                {i < section.items.length - 1 && (
                  <div style={{ height: 1, background: '#F3F4F6', marginLeft: 66 }} />
                )}
              </div>
            ))}
          </WireCard>
        ))}

        {/* Version info */}
        <div style={{ textAlign: 'center', padding: '4px 0' }}>
          <div style={{ fontSize: 11, color: '#D1D5DB' }}>LUMI v1.0.0 · Feito com carinho</div>
        </div>

        {/* Logout */}
        <WireCard style={{ overflow: 'hidden' }}>
          <button
            onClick={() => navigate('auth')}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '13px 16px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            <div
              style={{
                width: 38,
                height: 38,
                background: '#FEE2E2',
                borderRadius: 11,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <LogOut size={18} color={DANGER} />
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: DANGER }}>Sair</div>
            <div style={{ flex: 1 }} />
            <ChevronRight size={15} color="#FCA5A5" />
          </button>
        </WireCard>

        <div style={{ height: 8 }} />
      </div>
    </div>
  );
}
