import { ArrowLeft, Plus, PawPrint, ChevronRight, Settings } from 'lucide-react';
import { NavigateFn, WireCard, ACCENT, ACCENT_LIGHT } from './WireframeUtils';
import { petsData, Pet } from './petsData';

interface Props {
  navigate: NavigateFn;
  onSelectPet: (id: number) => void;
  pets?: Pet[];
}

export function MyPetsScreen({ navigate, onSelectPet, pets = petsData }: Props) {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#F8F9FB', position: 'relative' }}>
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
          onClick={() => navigate('home', 'home')}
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
        <div style={{ flex: 1, fontSize: 18, fontWeight: 700, color: '#111827' }}>Meus Pets</div>
        <button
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
          }}
        >
          <Settings size={16} color="#6B7280" />
        </button>
      </div>

      {/* Summary strip */}
      <div
        style={{
          background: ACCENT_LIGHT,
          padding: '12px 20px',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          flexShrink: 0,
        }}
      >
        <PawPrint size={16} color={ACCENT} />
        <span style={{ fontSize: 13, color: ACCENT, fontWeight: 600 }}>
          {pets.length} {pets.length === 1 ? 'pet cadastrado' : 'pets cadastrados'}
        </span>
      </div>

      {/* Pet list */}
      <div style={{ flex: 1, overflow: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {pets.map((pet) => (
          <WireCard
            key={pet.id}
            onClick={() => {
              onSelectPet(pet.id);
              navigate('my-pet-detail');
            }}
            style={{ padding: 0, overflow: 'hidden' }}
          >
            <div style={{ display: 'flex', alignItems: 'center' }}>
              {/* Pet photo */}
              <div
                style={{
                  width: 84,
                  height: 84,
                  flexShrink: 0,
                  overflow: 'hidden',
                  background: pet.heroBg,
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
              </div>

              {/* Info */}
              <div style={{ flex: 1, padding: '12px 14px' }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#111827' }}>{pet.name}</div>
                <div style={{ fontSize: 12, color: '#6B7280', marginTop: 2 }}>{pet.breed} • {pet.age}</div>
                <div style={{ display: 'flex', gap: 6, marginTop: 7 }}>
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 600,
                      color: pet.iconColor,
                      background: pet.iconBg,
                      padding: '2px 8px',
                      borderRadius: 10,
                    }}
                  >
                    {pet.species}
                  </span>
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 500,
                      color: '#6B7280',
                      background: '#F3F4F6',
                      padding: '2px 8px',
                      borderRadius: 10,
                    }}
                  >
                    {pet.sex}
                  </span>
                </div>
              </div>

              <ChevronRight size={16} color="#C4C7CC" style={{ marginRight: 14 }} />
            </div>
          </WireCard>
        ))}

        {pets.length === 0 && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '48px 24px',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                width: 72,
                height: 72,
                background: ACCENT_LIGHT,
                borderRadius: 24,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 16,
              }}
            >
              <PawPrint size={32} color={ACCENT} />
            </div>
            <div style={{ fontSize: 16, fontWeight: 700, color: '#111827', marginBottom: 6 }}>
              Nenhum pet cadastrado
            </div>
            <div style={{ fontSize: 13, color: '#9CA3AF', lineHeight: 1.5 }}>
              Adicione seu primeiro pet para começar a gerenciar os cuidados dele.
            </div>
          </div>
        )}

        <div style={{ height: 80 }} />
      </div>

      {/* Botão Adicionar Pet */}
      <div
        style={{
          position: 'absolute',
          bottom: 20,
          left: 16,
          right: 16,
        }}
      >
        <button
          onClick={() => navigate('add-pet')}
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
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            boxShadow: '0 4px 16px rgba(124,58,237,0.35)',
          }}
        >
          <Plus size={18} />
          Adicionar Pet
        </button>
      </div>
    </div>
  );
}
