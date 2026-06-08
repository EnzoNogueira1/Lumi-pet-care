import { useState } from 'react';
import { SlidersHorizontal, Heart, MapPin, X, Check } from 'lucide-react';
import { NavigateFn, ACCENT } from './WireframeUtils';
import { adoptionPets, AdoptionPet } from './adoptionData';

type FilterKey = 'all' | 'dog' | 'cat' | 'small' | 'medium' | 'large' | 'near';

const filterChips: { key: FilterKey; label: string }[] = [
  { key: 'all',    label: 'Todos' },
  { key: 'dog',    label: 'Cães' },
  { key: 'cat',    label: 'Gatos' },
  { key: 'small',  label: 'Pequeno Porte' },
  { key: 'medium', label: 'Médio Porte' },
  { key: 'large',  label: 'Grande Porte' },
  { key: 'near',   label: 'Perto de Mim' },
];

function applyFilter(pets: AdoptionPet[], filter: FilterKey): AdoptionPet[] {
  switch (filter) {
    case 'dog':    return pets.filter((p) => p.species === 'dog');
    case 'cat':    return pets.filter((p) => p.species === 'cat');
    case 'small':  return pets.filter((p) => p.size === 'small');
    case 'medium': return pets.filter((p) => p.size === 'medium');
    case 'large':  return pets.filter((p) => p.size === 'large');
    case 'near':   return [...pets].sort((a, b) => a.distanceKm - b.distanceKm);
    default:       return pets;
  }
}

type AdvancedFilters = {
  species: string;
  size: string;
  sex: string;
  age: string;
  maxDistance: string;
  neutered: string;
  vaccinated: string;
};

const emptyAdvanced: AdvancedFilters = {
  species: '',
  size: '',
  sex: '',
  age: '',
  maxDistance: '',
  neutered: '',
  vaccinated: '',
};

function ModalOption({
  label, selected, onClick,
}: { label: string; selected: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '8px 14px',
        borderRadius: 20,
        border: selected ? `2px solid ${ACCENT}` : '1.5px solid #E5E7EB',
        background: selected ? '#EDE9FE' : 'white',
        color: selected ? ACCENT : '#374151',
        fontSize: 12,
        fontWeight: selected ? 600 : 400,
        cursor: 'pointer',
        flexShrink: 0,
      }}
    >
      {label}
    </button>
  );
}

interface Props {
  navigate: NavigateFn;
  onSelectPet: (id: number) => void;
}

export function AdoptionScreen({ navigate, onSelectPet }: Props) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [likedIds, setLikedIds] = useState<Set<number>>(
    new Set(adoptionPets.filter((p) => p.liked).map((p) => p.id))
  );
  const [showModal, setShowModal] = useState(false);
  const [advanced, setAdvanced] = useState<AdvancedFilters>(emptyAdvanced);
  const [appliedAdvanced, setAppliedAdvanced] = useState<AdvancedFilters>(emptyAdvanced);

  const setAdv = (key: keyof AdvancedFilters, val: string) =>
    setAdvanced((f) => ({ ...f, [key]: f[key] === val ? '' : val }));

  const applyAdvanced = () => {
    setAppliedAdvanced(advanced);
    setShowModal(false);
  };

  const clearAdvanced = () => {
    setAdvanced(emptyAdvanced);
    setAppliedAdvanced(emptyAdvanced);
  };

  const toggleLike = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  let filtered = applyFilter(adoptionPets, activeFilter);

  // Apply advanced filters on top
  if (appliedAdvanced.species) filtered = filtered.filter((p) =>
    appliedAdvanced.species === 'Cão' ? p.species === 'dog' : p.species === 'cat'
  );
  if (appliedAdvanced.size) filtered = filtered.filter((p) => {
    const map: Record<string, string> = { Pequeno: 'small', Médio: 'medium', Grande: 'large' };
    return p.size === map[appliedAdvanced.size];
  });
  if (appliedAdvanced.sex) filtered = filtered.filter((p) => p.sex === appliedAdvanced.sex);
  if (appliedAdvanced.neutered) filtered = filtered.filter((p) =>
    appliedAdvanced.neutered === 'Sim' ? p.neutered : !p.neutered
  );
  if (appliedAdvanced.vaccinated) filtered = filtered.filter((p) =>
    appliedAdvanced.vaccinated === 'Sim' ? p.vaccinated : !p.vaccinated
  );

  const hasAdvanced = Object.values(appliedAdvanced).some(Boolean);

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#F8F9FB', position: 'relative' }}>
      {/* Header */}
      <div style={{ background: 'white', padding: '16px', borderBottom: '1px solid #F0F1F3', flexShrink: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#111827' }}>Adotar um Pet</div>
          <button
            onClick={() => setShowModal(true)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              background: hasAdvanced ? '#EDE9FE' : '#F3F4F6',
              padding: '6px 12px',
              borderRadius: 20,
              cursor: 'pointer',
              border: hasAdvanced ? `1.5px solid ${ACCENT}` : 'none',
            }}
          >
            <SlidersHorizontal size={13} color={hasAdvanced ? ACCENT : '#374151'} />
            <span style={{ fontSize: 12, color: hasAdvanced ? ACCENT : '#374151', fontWeight: 500 }}>
              Filtrar{hasAdvanced ? ' ✓' : ''}
            </span>
          </button>
        </div>

        {/* Filter chips */}
        <div style={{ display: 'flex', gap: 7, overflowX: 'auto', paddingBottom: 2 }}>
          {filterChips.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveFilter(key)}
              style={{
                padding: '6px 14px',
                borderRadius: 20,
                background: activeFilter === key ? ACCENT : '#F3F4F6',
                color: activeFilter === key ? 'white' : '#6B7280',
                fontSize: 12,
                fontWeight: activeFilter === key ? 600 : 400,
                cursor: 'pointer',
                flexShrink: 0,
                border: activeFilter === key ? 'none' : '1px solid #E9ECF0',
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <div style={{ padding: '10px 16px 0', fontSize: 12, color: '#9CA3AF', flexShrink: 0 }}>
        {filtered.length} {filtered.length === 1 ? 'pet disponível' : 'pets disponíveis'} perto de você
      </div>

      {/* Pet grid */}
      <div style={{ flex: 1, overflow: 'auto', padding: '10px 12px' }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px 24px', color: '#9CA3AF' }}>
            <div style={{ fontSize: 36, marginBottom: 12 }}>🐾</div>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#374151', marginBottom: 6 }}>
              Nenhum pet encontrado
            </div>
            <div style={{ fontSize: 13 }}>Tente remover alguns filtros.</div>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {filtered.map((pet) => (
              <div
                key={pet.id}
                onClick={() => { onSelectPet(pet.id); navigate('pet-profile'); }}
                style={{
                  background: 'white',
                  borderRadius: 16,
                  overflow: 'hidden',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                  border: '1px solid #F0F1F3',
                  cursor: 'pointer',
                }}
              >
                {/* Photo */}
                <div style={{ height: 118, position: 'relative', background: pet.heroBg }}>
                  <img
                    src={pet.photoUrl}
                    alt={pet.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />

                  {/* Heart */}
                  <button
                    onClick={(e) => toggleLike(pet.id, e)}
                    style={{
                      position: 'absolute', top: 8, right: 8,
                      width: 28, height: 28,
                      background: 'white', border: 'none', borderRadius: '50%',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      cursor: 'pointer', boxShadow: '0 1px 4px rgba(0,0,0,0.12)',
                    }}
                  >
                    <Heart
                      size={13}
                      color="#EC4899"
                      style={{ fill: likedIds.has(pet.id) ? '#EC4899' : 'transparent' }}
                    />
                  </button>

                  {/* Species badge */}
                  <div
                    style={{
                      position: 'absolute', bottom: 8, left: 8,
                      padding: '2px 8px',
                      background: 'rgba(255,255,255,0.92)',
                      borderRadius: 10, fontSize: 9,
                      color: '#6B7280', fontWeight: 600,
                      textTransform: 'uppercase', letterSpacing: 0.5,
                    }}
                  >
                    {pet.speciesLabel}
                  </div>
                </div>

                {/* Info */}
                <div style={{ padding: '10px 12px 12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 2 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: '#111827' }}>{pet.name}</div>
                    <div style={{ fontSize: 10, color: '#9CA3AF', background: '#F3F4F6', padding: '1px 6px', borderRadius: 6 }}>
                      {pet.age}
                    </div>
                  </div>
                  <div style={{ fontSize: 11, color: '#6B7280' }}>{pet.breed}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 3, marginTop: 7 }}>
                    <MapPin size={9} color="#9CA3AF" />
                    <span style={{ fontSize: 10, color: '#9CA3AF' }}>{pet.distanceLabel}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        <div style={{ height: 16 }} />
      </div>

      {/* Advanced filter modal */}
      {showModal && (
        <>
          {/* Backdrop */}
          <div
            onClick={() => setShowModal(false)}
            style={{
              position: 'absolute', inset: 0,
              background: 'rgba(0,0,0,0.4)',
              zIndex: 30,
            }}
          />

          {/* Sheet */}
          <div
            style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              background: 'white',
              borderRadius: '20px 20px 0 0',
              padding: '20px 20px 32px',
              zIndex: 40,
              maxHeight: '85%',
              overflowY: 'auto',
            }}
          >
            {/* Sheet header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#111827' }}>Filtros Avançados</div>
              <button
                onClick={() => setShowModal(false)}
                style={{ background: '#F3F4F6', border: 'none', borderRadius: '50%', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
              >
                <X size={15} color="#374151" />
              </button>
            </div>

            {/* Filter groups */}
            {[
              { label: 'ESPÉCIE', key: 'species' as keyof AdvancedFilters, opts: ['Cão', 'Gato'] },
              { label: 'PORTE', key: 'size' as keyof AdvancedFilters, opts: ['Pequeno', 'Médio', 'Grande'] },
              { label: 'SEXO', key: 'sex' as keyof AdvancedFilters, opts: ['Macho', 'Fêmea'] },
              { label: 'FAIXA ETÁRIA', key: 'age' as keyof AdvancedFilters, opts: ['Filhote', 'Jovem', 'Adulto', 'Idoso'] },
              { label: 'CASTRADO', key: 'neutered' as keyof AdvancedFilters, opts: ['Sim', 'Não'] },
              { label: 'VACINADO', key: 'vaccinated' as keyof AdvancedFilters, opts: ['Sim', 'Não'] },
            ].map(({ label, key, opts }) => (
              <div key={key} style={{ marginBottom: 18 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#9CA3AF', letterSpacing: 0.7, marginBottom: 8 }}>
                  {label}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                  {opts.map((opt) => (
                    <ModalOption
                      key={opt}
                      label={opt}
                      selected={advanced[key] === opt}
                      onClick={() => setAdv(key, opt)}
                    />
                  ))}
                </div>
              </div>
            ))}

            {/* Action buttons */}
            <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
              <button
                onClick={() => { clearAdvanced(); setShowModal(false); }}
                style={{
                  flex: 1, padding: '13px 0',
                  background: '#F3F4F6', border: 'none',
                  borderRadius: 14, fontSize: 14,
                  color: '#374151', fontWeight: 600, cursor: 'pointer',
                }}
              >
                Limpar Filtros
              </button>
              <button
                onClick={applyAdvanced}
                style={{
                  flex: 2, padding: '13px 0',
                  background: ACCENT, border: 'none',
                  borderRadius: 14, fontSize: 14,
                  color: 'white', fontWeight: 700, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                  boxShadow: '0 4px 14px rgba(124,58,237,0.3)',
                }}
              >
                <Check size={15} />
                Aplicar Filtros
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
