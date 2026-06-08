import { useState } from 'react';
import { Heart, Syringe, Shield, ChevronRight } from 'lucide-react';
import { NavigateFn, WireButton, ACCENT } from './WireframeUtils';

const slides = [
  {
    Icon: Heart,
    title: 'Adoção Responsável',
    desc: 'Encontre seu companheiro ideal. Veja pets verificados prontos para um lar cheio de amor.',
    bg: '#FDF2F8',
    iconBg: '#FCE7F3',
    iconColor: '#DB2777',
    label: '01',
  },
  {
    Icon: Syringe,
    title: 'Vacinas & Cuidados',
    desc: 'Acompanhe vacinas e registros de saúde. Nunca perca uma consulta importante.',
    bg: '#F0FDF4',
    iconBg: '#DCFCE7',
    iconColor: '#16A34A',
    label: '02',
  },
  {
    Icon: Shield,
    title: 'SOS & Proteção',
    desc: 'Encontre clínicas 24h de emergência e receba alertas em tempo real sobre pets perdidos.',
    bg: '#EEF2FF',
    iconBg: '#E0E7FF',
    iconColor: ACCENT,
    label: '03',
  },
];

export function OnboardingScreen({ navigate }: { navigate: NavigateFn }) {
  const [current, setCurrent] = useState(0);
  const slide = slides[current];
  const isLast = current === slides.length - 1;

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: 'white' }}>
      {/* Skip */}
      <div style={{ padding: '14px 20px', display: 'flex', justifyContent: 'flex-end' }}>
        <button
          onClick={() => navigate('auth')}
          style={{
            fontSize: 13,
            color: '#9CA3AF',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '4px 8px',
          }}
        >
          Pular
        </button>
      </div>

      {/* Illustration area */}
      <div style={{ flex: 1, padding: '0 28px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div
          style={{
            width: '100%',
            height: 230,
            background: slide.bg,
            borderRadius: 28,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 20,
            marginBottom: 36,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Slide number */}
          <div
            style={{
              position: 'absolute',
              top: 14,
              right: 16,
              fontSize: 11,
              color: 'rgba(0,0,0,0.2)',
              fontWeight: 700,
            }}
          >
            {slide.label}
          </div>

          {/* Icon */}
          <div
            style={{
              width: 84,
              height: 84,
              background: slide.iconBg,
              borderRadius: 24,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
            }}
          >
            <slide.Icon size={40} color={slide.iconColor} />
          </div>

          {/* Wireframe content placeholder */}
          <div style={{ width: '65%', display: 'flex', flexDirection: 'column', gap: 7, alignItems: 'center' }}>
            <div style={{ width: '80%', height: 8, background: 'rgba(0,0,0,0.07)', borderRadius: 4 }} />
            <div style={{ width: '60%', height: 8, background: 'rgba(0,0,0,0.05)', borderRadius: 4 }} />
            <div style={{ width: '70%', height: 8, background: 'rgba(0,0,0,0.04)', borderRadius: 4 }} />
          </div>
        </div>

        <h2 style={{ fontSize: 22, fontWeight: 700, color: '#111827', textAlign: 'center', marginBottom: 12, margin: '0 0 12px' }}>
          {slide.title}
        </h2>
        <p style={{ fontSize: 14, color: '#6B7280', textAlign: 'center', lineHeight: 1.65, margin: 0 }}>
          {slide.desc}
        </p>
      </div>

      {/* Navigation */}
      <div style={{ padding: '20px 28px 36px' }}>
        {/* Dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 7, marginBottom: 24 }}>
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              style={{
                width: i === current ? 28 : 8,
                height: 8,
                borderRadius: 4,
                background: i === current ? ACCENT : '#E5E7EB',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                transition: 'width 0.2s',
              }}
            />
          ))}
        </div>

        <WireButton onClick={() => (isLast ? navigate('auth') : setCurrent((c) => c + 1))}>
          {isLast ? 'Começar' : (
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              Próximo <ChevronRight size={16} />
            </span>
          )}
        </WireButton>
      </div>
    </div>
  );
}
