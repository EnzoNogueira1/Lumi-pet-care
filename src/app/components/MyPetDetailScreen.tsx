import { ArrowLeft, Share2, PawPrint, Scale, Activity, CheckCircle2, XCircle, Edit3 } from 'lucide-react';
import { NavigateFn, WireCard, ACCENT, ACCENT_LIGHT } from './WireframeUtils';
import { Pet } from './petsData';

interface Props {
  navigate: NavigateFn;
  pet: Pet;
}

export function MyPetDetailScreen({ navigate, pet }: Props) {
  return (
    <div style={{ height: '100%', overflow: 'auto', background: '#F8F9FB' }}>
      {/* Hero image */}
      <div style={{ position: 'relative' }}>
        <div
          style={{
            height: 260,
            background: pet.heroBg,
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          <img
            src={pet.photoUrl}
            alt={pet.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
          {/* Gradient overlay at bottom */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 80,
              background: 'linear-gradient(to top, rgba(0,0,0,0.35) 0%, transparent 100%)',
            }}
          />
        </div>

        {/* Back button */}
        <button
          onClick={() => navigate('my-pets')}
          style={{
            position: 'absolute',
            top: 12,
            left: 16,
            width: 36,
            height: 36,
            background: 'white',
            border: 'none',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 1px 8px rgba(0,0,0,0.15)',
          }}
        >
          <ArrowLeft size={17} color="#374151" />
        </button>

        {/* Action buttons */}
        <div style={{ position: 'absolute', top: 12, right: 16, display: 'flex', gap: 8 }}>
          {[Share2, Edit3].map((Icon, i) => (
            <button
              key={i}
              style={{
                width: 36,
                height: 36,
                background: 'white',
                border: 'none',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 1px 8px rgba(0,0,0,0.15)',
              }}
            >
              <Icon size={15} color="#374151" />
            </button>
          ))}
        </div>

        {/* Pet name overlay at bottom of hero */}
        <div style={{ position: 'absolute', bottom: 14, left: 18 }}>
          <div style={{ fontSize: 26, fontWeight: 800, color: 'white', textShadow: '0 1px 6px rgba(0,0,0,0.3)' }}>
            {pet.name}
          </div>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', marginTop: 2 }}>
            {pet.breed} · {pet.sex}
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '18px 20px' }}>

        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 20 }}>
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

        {/* Additional info chips */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
          {[
            { label: pet.species, bg: pet.iconBg, color: pet.iconColor },
            { label: pet.size, bg: '#EFF6FF', color: '#2563EB' },
            { label: pet.color, bg: '#F0FDF4', color: '#16A34A' },
          ].map(({ label, bg, color }) => (
            <div
              key={label}
              style={{
                padding: '5px 12px',
                background: bg,
                borderRadius: 20,
                fontSize: 11,
                color,
                fontWeight: 600,
              }}
            >
              {label}
            </div>
          ))}
        </div>

        {/* Temperament tags */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: '#111827', marginBottom: 10 }}>Personalidade</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
            {pet.tags.map((t) => (
              <div
                key={t}
                style={{
                  padding: '5px 12px',
                  background: ACCENT_LIGHT,
                  borderRadius: 20,
                  fontSize: 11,
                  color: ACCENT,
                  fontWeight: 500,
                }}
              >
                {t}
              </div>
            ))}
          </div>
        </div>

        {/* About */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: '#111827', marginBottom: 8 }}>
            Sobre {pet.name}
          </div>
          <div style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.65 }}>
            {pet.about}
          </div>
        </div>

        {/* Health status */}
        <WireCard style={{ padding: '14px 16px', marginBottom: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#111827', marginBottom: 12 }}>
            Situação de Saúde
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {pet.health.map(({ label, ok }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                {ok ? (
                  <CheckCircle2 size={15} color="#16A34A" />
                ) : (
                  <XCircle size={15} color="#EF4444" />
                )}
                <span style={{ fontSize: 12, color: '#374151' }}>{label}</span>
              </div>
            ))}
          </div>
        </WireCard>

        {/* CTA */}
        <button
          style={{
            width: '100%',
            padding: '14px 0',
            background: ACCENT,
            border: 'none',
            borderRadius: 16,
            color: 'white',
            fontSize: 14,
            fontWeight: 700,
            cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(124,58,237,0.3)',
          }}
          onClick={() => navigate('vaccination')}
        >
          Ver Carteira de Vacinação
        </button>

        <div style={{ height: 24 }} />
      </div>
    </div>
  );
}
