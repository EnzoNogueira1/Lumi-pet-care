import { AlertCircle, MapPin, PawPrint, ChevronRight, CheckCircle2 } from 'lucide-react';
import { NavigateFn, MapPlaceholder, WireCard, WireButton, DANGER, ACCENT } from './WireframeUtils';
import { FoundPetAlert } from './ReportFoundPetScreen';

const initialLostPets = [
  { name: 'Bobby',    breed: 'Labrador Mix',            lastSeen: 'Parque Ibirapuera',  days: 3, distance: '0,5 km', color: 'Marrom',        urgent: false },
  { name: 'Whiskers', breed: 'Gato Tigrado Laranja',    lastSeen: 'Rua Augusta, 1200',  days: 1, distance: '1,2 km', color: 'Laranja',       urgent: false },
  { name: 'Rocky',    breed: 'Pastor Alemão',           lastSeen: 'Vila Madalena',       days: 7, distance: '2,0 km', color: 'Preto & Marrom', urgent: true  },
];

const alertPins = [
  { left: '24%', top: '36%' },
  { left: '58%', top: '60%' },
  { left: '72%', top: '22%' },
];

interface Props {
  navigate: NavigateFn;
  foundAlerts?: FoundPetAlert[];
}

export function LostPetsScreen({ navigate, foundAlerts = [] }: Props) {
  const totalAlerts = initialLostPets.length + foundAlerts.length;

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#F8F9FB' }}>
      {/* Header */}
      <div style={{ background: 'white', padding: '16px', borderBottom: '1px solid #F0F1F3', flexShrink: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#111827' }}>Pets Perdidos</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '5px 11px', background: '#FEE2E2', borderRadius: 20 }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: DANGER }} />
            <span style={{ fontSize: 11, color: DANGER, fontWeight: 600 }}>{totalAlerts} alertas próximos</span>
          </div>
        </div>
      </div>

      <div style={{ flex: 1, overflow: 'auto' }}>
        {/* Map */}
        <div style={{ position: 'relative' }}>
          <MapPlaceholder height={210} />
          {alertPins.map((pin, i) => (
            <div key={i} style={{ position: 'absolute', left: pin.left, top: pin.top, transform: 'translate(-50%, -50%)', zIndex: 5 }}>
              <div style={{ width: 22, height: 22, background: '#FEE2E2', border: `2px solid ${DANGER}`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 6px rgba(239,68,68,0.25)' }}>
                <PawPrint size={10} color={DANGER} />
              </div>
            </div>
          ))}
          <div style={{ position: 'absolute', left: '50%', top: '55%', transform: 'translate(-50%, -50%)', zIndex: 6 }}>
            <div style={{ width: 14, height: 14, borderRadius: '50%', background: '#3B82F6', border: '2.5px solid white', boxShadow: '0 0 0 6px rgba(59,130,246,0.15)' }} />
          </div>
        </div>

        <div style={{ padding: '14px 16px' }}>
          {/* Report CTA banner */}
          <div style={{ background: '#FFF7ED', border: '1px solid #FED7AA', borderRadius: 14, padding: '13px 14px', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
            <div style={{ width: 40, height: 40, background: '#FFEDD5', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <AlertCircle size={20} color="#EA580C" />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>Encontrou um pet perdido?</div>
              <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 2 }}>Publique um alerta para ajudar a encontrar o dono</div>
            </div>
            <button
              onClick={() => navigate('report-found-pet')}
              style={{ padding: '7px 14px', background: '#EA580C', border: 'none', borderRadius: 20, color: 'white', fontSize: 12, fontWeight: 700, cursor: 'pointer', flexShrink: 0 }}
            >
              Reportar
            </button>
          </div>

          {/* Found alerts (user-submitted) */}
          {foundAlerts.length > 0 && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: '#111827' }}>Animais Encontrados</div>
                <div style={{ padding: '2px 8px', background: '#DCFCE7', borderRadius: 20, fontSize: 10, color: '#16A34A', fontWeight: 600 }}>
                  {foundAlerts.length} novo{foundAlerts.length > 1 ? 's' : ''}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
                {foundAlerts.map((alert) => (
                  <WireCard key={alert.id} style={{ padding: 14 }}>
                    <div style={{ display: 'flex', gap: 12 }}>
                      {/* Photo or placeholder */}
                      <div style={{ width: 58, height: 58, borderRadius: 14, overflow: 'hidden', flexShrink: 0, background: '#DCFCE7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {alert.photoUrl
                          ? <img src={alert.photoUrl} alt="Animal encontrado" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          : <PawPrint size={22} color="#16A34A" />
                        }
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div style={{ fontSize: 13, fontWeight: 700, color: '#111827' }}>Animal Encontrado</div>
                          <div style={{ padding: '2px 8px', background: '#DCFCE7', borderRadius: 20, fontSize: 10, color: '#16A34A', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
                            <CheckCircle2 size={9} color="#16A34A" /> Encontrado
                          </div>
                        </div>
                        <div style={{ fontSize: 11, color: '#6B7280', marginTop: 3, lineHeight: 1.5, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' as const }}>
                          {alert.description}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 3, marginTop: 5 }}>
                          <MapPin size={10} color="#9CA3AF" />
                          <span style={{ fontSize: 10, color: '#9CA3AF' }}>{alert.location}</span>
                        </div>
                        <div style={{ fontSize: 10, color: '#9CA3AF', marginTop: 2 }}>
                          {alert.date}{alert.time ? ` às ${alert.time}` : ''}
                          {alert.contactPhone ? ` · ${alert.contactPhone}` : ''}
                        </div>
                      </div>
                    </div>
                  </WireCard>
                ))}
              </div>
            </>
          )}

          {/* Recent alerts (lost pets) */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#111827' }}>Alertas Recentes</div>
            <div style={{ fontSize: 11, color: ACCENT, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 2 }}>
              Ver no mapa <ChevronRight size={12} color={ACCENT} />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {initialLostPets.map((pet, i) => (
              <WireCard key={i} style={{ padding: 14 }}>
                <div style={{ display: 'flex', gap: 12 }}>
                  <div style={{ width: 58, height: 58, background: pet.urgent ? '#FEE2E2' : '#F0F4FF', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <PawPrint size={22} color={pet.urgent ? '#F87171' : '#93A3C8'} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: '#111827' }}>{pet.name}</div>
                      <div style={{ padding: '2px 8px', background: pet.urgent ? '#FEE2E2' : '#FEF3C7', borderRadius: 20, fontSize: 10, color: pet.urgent ? DANGER : '#D97706', fontWeight: 600 }}>
                        {pet.days}d desaparecido
                      </div>
                    </div>
                    <div style={{ fontSize: 11, color: '#6B7280', marginTop: 2 }}>{pet.breed}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 3, marginTop: 5 }}>
                      <MapPin size={10} color="#9CA3AF" />
                      <span style={{ fontSize: 10, color: '#9CA3AF' }}>Visto pela última vez: {pet.lastSeen}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 3, marginTop: 3 }}>
                      <div style={{ width: 8, height: 8, borderRadius: 2, background: '#D1D5DB', flexShrink: 0 }} />
                      <span style={{ fontSize: 10, color: '#9CA3AF' }}>Cor: {pet.color} · a {pet.distance}</span>
                    </div>
                    <div style={{ display: 'flex', gap: 7, marginTop: 9 }}>
                      <button style={{ flex: 1, padding: '6px 0', background: '#F3F4F6', border: '1px solid #E9ECF0', borderRadius: 8, fontSize: 11, color: '#374151', cursor: 'pointer', fontWeight: 500 }}>
                        Eu vi este pet
                      </button>
                      <button style={{ flex: 1, padding: '6px 0', background: '#EDE9FE', border: 'none', borderRadius: 8, fontSize: 11, color: ACCENT, fontWeight: 600, cursor: 'pointer' }}>
                        Compartilhar alerta
                      </button>
                    </div>
                  </div>
                </div>
              </WireCard>
            ))}
          </div>

          <div style={{ height: 16 }} />
        </div>
      </div>
    </div>
  );
}
