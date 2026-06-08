import { ArrowLeft, Heart, Share2, MapPin, PawPrint, Scale, Activity, CheckCircle2, XCircle, Phone } from 'lucide-react';
import { NavigateFn, WireCard, ACCENT, ACCENT_LIGHT } from './WireframeUtils';
import { AdoptionPet } from './adoptionData';

interface Props {
  navigate: NavigateFn;
  pet: AdoptionPet;
}

export function PetProfileScreen({ navigate, pet }: Props) {
  return (
    <div style={{ height: '100%', overflow: 'auto', background: '#F8F9FB' }}>
      {/* Hero image */}
      <div style={{ position: 'relative' }}>
        <div style={{ height: 260, background: pet.heroBg, overflow: 'hidden', position: 'relative' }}>
          <img
            src={pet.photoUrl}
            alt={pet.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          {/* gradient overlay */}
          <div
            style={{
              position: 'absolute', bottom: 0, left: 0, right: 0, height: 90,
              background: 'linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 100%)',
            }}
          />
        </div>

        {/* Back button */}
        <button
          onClick={() => navigate('adoption', 'adoption')}
          style={{
            position: 'absolute', top: 12, left: 16,
            width: 36, height: 36,
            background: 'white', border: 'none', borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', boxShadow: '0 1px 8px rgba(0,0,0,0.15)',
          }}
        >
          <ArrowLeft size={17} color="#374151" />
        </button>

        {/* Action buttons */}
        <div style={{ position: 'absolute', top: 12, right: 16, display: 'flex', gap: 8 }}>
          {[Heart, Share2].map((Icon, i) => (
            <button
              key={i}
              style={{
                width: 36, height: 36,
                background: 'white', border: 'none', borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', boxShadow: '0 1px 8px rgba(0,0,0,0.15)',
              }}
            >
              <Icon size={15} color={i === 0 ? '#EC4899' : '#374151'} />
            </button>
          ))}
        </div>

        {/* Name overlay */}
        <div style={{ position: 'absolute', bottom: 14, left: 18 }}>
          <div style={{ fontSize: 26, fontWeight: 800, color: 'white', textShadow: '0 1px 6px rgba(0,0,0,0.35)' }}>
            {pet.name}
          </div>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.88)', marginTop: 2 }}>
            {pet.breed} · {pet.sex}
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '18px 20px' }}>
        {/* Status + location row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <MapPin size={12} color="#9CA3AF" />
            <span style={{ fontSize: 12, color: '#9CA3AF' }}>{pet.shelter} · {pet.distanceLabel}</span>
          </div>
          <div
            style={{
              padding: '4px 10px',
              background: '#ECFDF5', borderRadius: 20,
              fontSize: 11, color: '#059669', fontWeight: 600,
              border: '1px solid #A7F3D0', flexShrink: 0,
            }}
          >
            Disponível
          </div>
        </div>

        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 18 }}>
          {[
            { Icon: PawPrint, value: pet.age, label: 'Idade' },
            { Icon: Scale, value: pet.weight, label: 'Peso' },
            { Icon: Activity, value: pet.energy, label: 'Energia' },
          ].map(({ Icon, value, label }) => (
            <WireCard key={label} style={{ padding: '12px 8px', textAlign: 'center' }}>
              <Icon size={17} color="#9CA3AF" style={{ margin: '0 auto 5px' }} />
              <div style={{ fontSize: 12, fontWeight: 600, color: '#111827' }}>{value}</div>
              <div style={{ fontSize: 10, color: '#9CA3AF', marginTop: 2 }}>{label}</div>
            </WireCard>
          ))}
        </div>

        {/* Info chips */}
        <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', marginBottom: 18 }}>
          {[
            { label: pet.speciesLabel, bg: '#EFF6FF', color: '#2563EB' },
            { label: pet.sizeLabel, bg: '#F0FDF4', color: '#16A34A' },
            { label: pet.color, bg: '#FFF7ED', color: '#EA580C' },
          ].map(({ label, bg, color }) => (
            <div key={label} style={{ padding: '5px 12px', background: bg, borderRadius: 20, fontSize: 11, color, fontWeight: 600 }}>
              {label}
            </div>
          ))}
        </div>

        {/* Temperament */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: '#111827', marginBottom: 10 }}>Temperamento</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
            {pet.tags.map((t) => (
              <div
                key={t}
                style={{
                  padding: '5px 12px', background: ACCENT_LIGHT,
                  borderRadius: 20, fontSize: 11, color: ACCENT, fontWeight: 500,
                }}
              >
                {t}
              </div>
            ))}
          </div>
        </div>

        {/* About */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: '#111827', marginBottom: 8 }}>Sobre {pet.name}</div>
          <div style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.65 }}>{pet.about}</div>
        </div>

        {/* Health */}
        <WireCard style={{ padding: '14px 16px', marginBottom: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#111827', marginBottom: 12 }}>Situação de Saúde</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {[
              { label: 'Vacinado(a)', ok: pet.vaccinated },
              { label: 'Castrado(a)', ok: pet.neutered },
              { label: 'Microchipado(a)', ok: pet.microchipped },
              { label: 'Vermifugado(a)', ok: pet.vaccinated },
            ].map(({ label, ok }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                {ok
                  ? <CheckCircle2 size={15} color="#16A34A" />
                  : <XCircle size={15} color="#EF4444" />}
                <span style={{ fontSize: 12, color: '#374151' }}>{label}</span>
              </div>
            ))}
          </div>
        </WireCard>

        {/* CTAs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button
            onClick={() => navigate('adoption-form')}
            style={{
              width: '100%', padding: '14px 0',
              background: ACCENT, border: 'none', borderRadius: 16,
              color: 'white', fontSize: 14, fontWeight: 700, cursor: 'pointer',
              boxShadow: '0 4px 14px rgba(124,58,237,0.3)',
            }}
          >
            Tenho Interesse
          </button>
          <button
            style={{
              width: '100%', padding: '13px 0',
              background: 'white', border: `1.5px solid ${ACCENT}`, borderRadius: 16,
              color: ACCENT, fontSize: 14, fontWeight: 600, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
            }}
          >
            <Phone size={15} />
            Entrar em Contato
          </button>
        </div>

        <div style={{ height: 24 }} />
      </div>
    </div>
  );
}
