import { Phone, AlertCircle, Navigation } from 'lucide-react';
import { NavigateFn, MapPlaceholder, WireCard, ScreenHeader, ACCENT, DANGER } from './WireframeUtils';

const clinics = [
  { name: 'VetCare Emergências', distance: '0,8 km', rating: '4.9', status: 'Aberto 24h', type: 'Emergência', urgent: true },
  { name: 'Hospital Animal Plus', distance: '1,2 km', rating: '4.7', status: 'Aberto 24h', type: 'Especialidade', urgent: false },
  { name: 'Clínica Pet da Cidade', distance: '2,1 km', rating: '4.5', status: 'Aberto agora', type: 'Geral', urgent: false },
];

const mapPins = [
  { left: '36%', top: '38%', isUser: false, isFirst: true },
  { left: '58%', top: '28%', isUser: false, isFirst: false },
  { left: '54%', top: '63%', isUser: false, isFirst: false },
  { left: '50%', top: '52%', isUser: true, isFirst: false },
];

export function SOSScreen({ navigate }: { navigate: NavigateFn }) {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#F8F9FB', position: 'relative' }}>
      <ScreenHeader title="SOS Emergência" subtitle="Encontre ajuda perto de você" />

      <div style={{ flex: 1, overflow: 'auto' }}>
        {/* Map */}
        <div style={{ position: 'relative' }}>
          <MapPlaceholder height={218} />

          {/* Map pins */}
          {mapPins.map((pin, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: pin.left,
                top: pin.top,
                transform: 'translate(-50%, -50%)',
                zIndex: 5,
              }}
            >
              {pin.isUser ? (
                <div style={{ position: 'relative' }}>
                  <div
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: '50%',
                      background: '#3B82F6',
                      border: '2.5px solid white',
                      boxShadow: '0 0 0 6px rgba(59,130,246,0.18)',
                    }}
                  />
                </div>
              ) : (
                <div
                  style={{
                    width: pin.isFirst ? 22 : 16,
                    height: pin.isFirst ? 22 : 16,
                    borderRadius: '50%',
                    background: pin.isFirst ? DANGER : '#6B7280',
                    border: '2.5px solid white',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {pin.isFirst && <AlertCircle size={10} color="white" />}
                </div>
              )}
            </div>
          ))}

          {/* Locate me button */}
          <div
            style={{
              position: 'absolute',
              top: 10,
              right: 10,
              width: 34,
              height: 34,
              background: 'white',
              borderRadius: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 1px 6px rgba(0,0,0,0.12)',
              cursor: 'pointer',
            }}
          >
            <Navigation size={16} color={ACCENT} />
          </div>
        </div>

        {/* Clinics list */}
        <div style={{ padding: '14px 16px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 12,
            }}
          >
            <div style={{ fontSize: 15, fontWeight: 600, color: '#111827' }}>Clínicas Próximas</div>
            <span
              style={{
                fontSize: 11,
                color: '#9CA3AF',
                background: '#F3F4F6',
                padding: '3px 8px',
                borderRadius: 20,
              }}
            >
              {clinics.length} encontradas
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {clinics.map((clinic, i) => (
              <WireCard key={i} style={{ padding: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  {/* Clinic icon */}
                  <div
                    style={{
                      width: 46,
                      height: 46,
                      background: clinic.urgent ? '#FEE2E2' : '#F3F4F6',
                      borderRadius: 14,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <AlertCircle size={22} color={clinic.urgent ? DANGER : '#6B7280'} />
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>{clinic.name}</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
                      <span style={{ fontSize: 11, color: '#9CA3AF' }}>{clinic.distance}</span>
                      <span style={{ fontSize: 11, color: '#9CA3AF' }}>·</span>
                      <span style={{ fontSize: 11, color: '#16A34A', fontWeight: 500 }}>{clinic.status}</span>
                      <span style={{ fontSize: 11, color: '#9CA3AF' }}>·</span>
                      <span style={{ fontSize: 11, color: '#D97706' }}>★ {clinic.rating}</span>
                    </div>
                    <div
                      style={{
                        marginTop: 5,
                        display: 'inline-block',
                        padding: '2px 8px',
                        background: clinic.urgent ? '#FEE2E2' : '#F3F4F6',
                        borderRadius: 20,
                        fontSize: 10,
                        color: clinic.urgent ? DANGER : '#6B7280',
                        fontWeight: 500,
                      }}
                    >
                      {clinic.type}
                    </div>
                  </div>

                  {/* Call button */}
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      background: '#F0FDF4',
                      borderRadius: 12,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      cursor: 'pointer',
                    }}
                  >
                    <Phone size={16} color="#16A34A" />
                  </div>
                </div>
              </WireCard>
            ))}
          </div>

          <div style={{ height: 68 }} />
        </div>
      </div>

      {/* Floating SOS button */}
      <div
        style={{
          position: 'absolute',
          bottom: 16,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 20,
        }}
      >
        <button
          style={{
            background: DANGER,
            color: 'white',
            border: 'none',
            borderRadius: 50,
            padding: '14px 36px',
            fontSize: 14,
            fontWeight: 700,
            cursor: 'pointer',
            boxShadow: '0 4px 18px rgba(239,68,68,0.45)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            letterSpacing: 0.5,
          }}
        >
          <Phone size={17} />
          LIGAR PARA EMERGÊNCIA
        </button>
      </div>
    </div>
  );
}
