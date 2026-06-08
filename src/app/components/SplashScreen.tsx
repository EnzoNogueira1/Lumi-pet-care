import { useEffect, useState } from 'react';
import { NavigateFn } from './WireframeUtils';
import logoImg from '../../imports/Design_sem_nome-removebg-preview.png';

export function SplashScreen({ navigate }: { navigate: NavigateFn }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const fadeIn = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(fadeIn);
  }, []);

  return (
    <div
      onClick={() => navigate('onboarding')}
      style={{
        height: '100%',
        background: '#FFFFFF',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Logo */}
      <img
        src={logoImg}
        alt="LUMI"
        style={{
          width: 340,
          objectFit: 'contain',
          opacity: visible ? 1 : 0,
          transform: visible ? 'scale(1)' : 'scale(0.92)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }}
      />

      {/* Tap hint */}
      <div
        style={{
          position: 'absolute',
          bottom: 48,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.6s ease 1s',
        }}
      >
        <div style={{ display: 'flex', gap: 6 }}>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                width: i === 1 ? 22 : 7,
                height: 7,
                borderRadius: 4,
                background: i === 1 ? '#7C3AED' : '#D8B4FE',
                transition: 'width 0.3s ease',
              }}
            />
          ))}
        </div>
        <div style={{ fontSize: 12, color: '#A78BFA', letterSpacing: 0.8 }}>
          Toque em qualquer lugar para começar
        </div>
      </div>
    </div>
  );
}
