import { useState } from 'react';
import { Mail, Lock, User } from 'lucide-react';
import { NavigateFn, WireInput, WireButton, ACCENT } from './WireframeUtils';

export function AuthScreen({ navigate }: { navigate: NavigateFn }) {
  const [tab, setTab] = useState<'login' | 'register'>('login');

  return (
    <div style={{ height: '100%', overflow: 'auto', background: 'white' }}>
      {/* Header */}
      <div style={{ padding: '32px 24px 24px', textAlign: 'center' }}>
        <div
          style={{
            width: 52,
            height: 52,
            background: '#EDE9FE',
            borderRadius: 16,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px',
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 800, color: ACCENT }}>L</div>
        </div>
        <div style={{ fontSize: 22, fontWeight: 700, color: '#111827' }}>Bem-vindo ao LUMI</div>
        <div style={{ fontSize: 13, color: '#9CA3AF', marginTop: 5 }}>Seu companheiro de cuidados pet</div>
      </div>

      {/* Tabs */}
      <div
        style={{
          display: 'flex',
          margin: '0 24px 24px',
          background: '#F3F4F6',
          borderRadius: 12,
          padding: 4,
        }}
      >
        {(['login', 'register'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              flex: 1,
              padding: '10px 0',
              borderRadius: 9,
              border: 'none',
              background: tab === t ? 'white' : 'transparent',
              color: tab === t ? '#111827' : '#9CA3AF',
              fontSize: 13,
              fontWeight: tab === t ? 600 : 400,
              cursor: 'pointer',
              boxShadow: tab === t ? '0 1px 4px rgba(0,0,0,0.08)' : 'none',
            }}
          >
            {t === 'login' ? 'Entrar' : 'Cadastrar'}
          </button>
        ))}
      </div>

      {/* Form */}
      <div style={{ padding: '0 24px 32px' }}>
        {tab === 'login' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <WireInput placeholder="E-mail" icon={<Mail size={16} color="#9CA3AF" />} />
            <WireInput placeholder="Senha" icon={<Lock size={16} color="#9CA3AF" />} />
            <div style={{ textAlign: 'right', marginTop: -4 }}>
              <span style={{ fontSize: 12, color: ACCENT, cursor: 'pointer' }}>Esqueceu a senha?</span>
            </div>
            <WireButton onClick={() => navigate('home', 'home')} style={{ marginTop: 4 }}>
              Entrar
            </WireButton>

            {/* Divider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '4px 0' }}>
              <div style={{ flex: 1, height: 1, background: '#E5E7EB' }} />
              <span style={{ fontSize: 12, color: '#9CA3AF' }}>ou continue com</span>
              <div style={{ flex: 1, height: 1, background: '#E5E7EB' }} />
            </div>

            {/* Google */}
            <WireButton variant="secondary" onClick={() => navigate('home', 'home')}>
              <div
                style={{
                  width: 18,
                  height: 18,
                  background: '#E5E7EB',
                  borderRadius: '50%',
                  flexShrink: 0,
                }}
              />
              Continuar com o Google
            </WireButton>

            <div style={{ textAlign: 'center', marginTop: 8 }}>
              <span style={{ fontSize: 13, color: '#9CA3AF' }}>Não tem uma conta? </span>
              <span
                style={{ fontSize: 13, color: ACCENT, cursor: 'pointer', fontWeight: 600 }}
                onClick={() => setTab('register')}
              >
                Cadastre-se
              </span>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <WireInput placeholder="Nome completo" icon={<User size={16} color="#9CA3AF" />} />
            <WireInput placeholder="E-mail" icon={<Mail size={16} color="#9CA3AF" />} />
            <WireInput placeholder="Senha" icon={<Lock size={16} color="#9CA3AF" />} />
            <WireInput placeholder="Confirmar senha" icon={<Lock size={16} color="#9CA3AF" />} />

            {/* Terms placeholder */}
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 10,
                padding: '10px 12px',
                background: '#F9FAFB',
                borderRadius: 10,
                border: '1px dashed #E5E7EB',
              }}
            >
              <div
                style={{
                  width: 16,
                  height: 16,
                  border: '1.5px solid #D1D5DB',
                  borderRadius: 4,
                  flexShrink: 0,
                  marginTop: 1,
                }}
              />
              <span style={{ fontSize: 11, color: '#6B7280', lineHeight: 1.5 }}>
                Concordo com os Termos de Uso e Política de Privacidade
              </span>
            </div>

            <WireButton onClick={() => navigate('home', 'home')}>Criar Conta</WireButton>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ flex: 1, height: 1, background: '#E5E7EB' }} />
              <span style={{ fontSize: 12, color: '#9CA3AF' }}>or</span>
              <div style={{ flex: 1, height: 1, background: '#E5E7EB' }} />
            </div>

            <WireButton variant="secondary" onClick={() => navigate('home', 'home')}>
              <div style={{ width: 18, height: 18, background: '#E5E7EB', borderRadius: '50%', flexShrink: 0 }} />
              Cadastrar com o Google
            </WireButton>

            <div style={{ textAlign: 'center', marginTop: 4 }}>
              <span style={{ fontSize: 13, color: '#9CA3AF' }}>Já tem uma conta? </span>
              <span
                style={{ fontSize: 13, color: ACCENT, cursor: 'pointer', fontWeight: 600 }}
                onClick={() => setTab('login')}
              >
                Entrar
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
