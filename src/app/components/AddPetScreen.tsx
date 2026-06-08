import { useState } from 'react';
import { ArrowLeft, ChevronRight, ChevronLeft, Check, PawPrint, Camera } from 'lucide-react';
import { NavigateFn, ACCENT, ACCENT_LIGHT } from './WireframeUtils';

const inputStyle: React.CSSProperties = {
  width: '100%',
  background: '#F3F4F6',
  border: '1.5px solid #E5E7EB',
  borderRadius: 12,
  padding: '12px 14px',
  fontSize: 13,
  color: '#111827',
  outline: 'none',
  boxSizing: 'border-box',
};

const STEPS = [
  'Informações Básicas',
  'Características',
  'Saúde',
  'Complementares',
  'Revisão',
];

type FormData = {
  // Etapa 1
  name: string;
  species: string;
  breed: string;
  sex: string;
  age: string;
  // Etapa 2
  color: string;
  weight: string;
  size: string;
  // Etapa 3
  neutered: string;
  vaccinated: string;
  allergies: string;
  medication: string;
  // Etapa 4
  microchip: string;
  notes: string;
  vet: string;
};

const emptyForm: FormData = {
  name: '', species: '', breed: '', sex: '', age: '',
  color: '', weight: '', size: '',
  neutered: '', vaccinated: '', allergies: '', medication: '',
  microchip: '', notes: '', vet: '',
};

interface Props {
  navigate: NavigateFn;
}

function OptionButton({
  label, selected, onClick,
}: { label: string; selected: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '10px 16px',
        borderRadius: 12,
        border: selected ? `2px solid ${ACCENT}` : '1.5px solid #E5E7EB',
        background: selected ? ACCENT_LIGHT : 'white',
        color: selected ? ACCENT : '#374151',
        fontSize: 13,
        fontWeight: selected ? 600 : 400,
        cursor: 'pointer',
        flex: 1,
        transition: 'all 0.15s',
      }}
    >
      {label}
    </button>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontSize: 12, fontWeight: 600, color: '#9CA3AF', marginBottom: 6, letterSpacing: 0.5 }}>
      {children}
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '9px 0',
        borderBottom: '1px solid #F3F4F6',
      }}
    >
      <span style={{ fontSize: 12, color: '#9CA3AF' }}>{label}</span>
      <span style={{ fontSize: 13, fontWeight: 500, color: '#111827' }}>{value || '—'}</span>
    </div>
  );
}

export function AddPetScreen({ navigate }: Props) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormData>(emptyForm);

  const set = (key: keyof FormData, val: string) =>
    setForm((f) => ({ ...f, [key]: val }));

  const progress = ((step + 1) / STEPS.length) * 100;

  const goNext = () => {
    if (step < STEPS.length - 1) setStep((s) => s + 1);
  };
  const goBack = () => {
    if (step > 0) setStep((s) => s - 1);
    else navigate('my-pets');
  };

  const handleSave = () => {
    navigate('my-pets');
  };

  const renderStep = () => {
    switch (step) {
      /* ── Etapa 1 ── */
      case 0:
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <SectionLabel>NOME DO PET</SectionLabel>
              <input
                placeholder="Ex: Max, Luna, Bella..."
                value={form.name}
                onChange={(e) => set('name', e.target.value)}
                style={inputStyle}
              />
            </div>

            <div>
              <SectionLabel>ESPÉCIE</SectionLabel>
              <div style={{ display: 'flex', gap: 8 }}>
                {['Cão', 'Gato', 'Ave', 'Outro'].map((s) => (
                  <OptionButton key={s} label={s} selected={form.species === s} onClick={() => set('species', s)} />
                ))}
              </div>
            </div>

            <div>
              <SectionLabel>RAÇA</SectionLabel>
              <input
                placeholder="Ex: Labrador, Siamês..."
                value={form.breed}
                onChange={(e) => set('breed', e.target.value)}
                style={inputStyle}
              />
            </div>

            <div>
              <SectionLabel>SEXO</SectionLabel>
              <div style={{ display: 'flex', gap: 8 }}>
                {['Macho', 'Fêmea'].map((s) => (
                  <OptionButton key={s} label={s} selected={form.sex === s} onClick={() => set('sex', s)} />
                ))}
              </div>
            </div>

            <div>
              <SectionLabel>IDADE</SectionLabel>
              <input
                placeholder="Ex: 2 anos, 6 meses..."
                value={form.age}
                onChange={(e) => set('age', e.target.value)}
                style={inputStyle}
              />
            </div>
          </div>
        );

      /* ── Etapa 2 ── */
      case 1:
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Photo upload area */}
            <div>
              <SectionLabel>FOTO DO PET</SectionLabel>
              <div
                style={{
                  height: 120,
                  background: ACCENT_LIGHT,
                  borderRadius: 16,
                  border: `2px dashed ${ACCENT}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  cursor: 'pointer',
                  opacity: 0.7,
                }}
              >
                <Camera size={28} color={ACCENT} />
                <span style={{ fontSize: 12, color: ACCENT, fontWeight: 500 }}>Adicionar foto</span>
              </div>
            </div>

            <div>
              <SectionLabel>COR PREDOMINANTE</SectionLabel>
              <input
                placeholder="Ex: Caramelo, Preto e branco..."
                value={form.color}
                onChange={(e) => set('color', e.target.value)}
                style={inputStyle}
              />
            </div>

            <div>
              <SectionLabel>PESO (KG)</SectionLabel>
              <input
                placeholder="Ex: 12 kg"
                value={form.weight}
                onChange={(e) => set('weight', e.target.value)}
                style={inputStyle}
              />
            </div>

            <div>
              <SectionLabel>PORTE</SectionLabel>
              <div style={{ display: 'flex', gap: 8 }}>
                {['Pequeno', 'Médio', 'Grande'].map((s) => (
                  <OptionButton key={s} label={s} selected={form.size === s} onClick={() => set('size', s)} />
                ))}
              </div>
            </div>
          </div>
        );

      /* ── Etapa 3 ── */
      case 2:
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {[
              { label: 'CASTRADO(A)?', key: 'neutered' as keyof FormData },
              { label: 'VACINAÇÃO EM DIA?', key: 'vaccinated' as keyof FormData },
              { label: 'POSSUI ALERGIAS?', key: 'allergies' as keyof FormData },
              { label: 'FAZ USO DE MEDICAMENTOS?', key: 'medication' as keyof FormData },
            ].map(({ label, key }) => (
              <div key={key}>
                <SectionLabel>{label}</SectionLabel>
                <div style={{ display: 'flex', gap: 8 }}>
                  {['Sim', 'Não', 'Não sei'].map((opt) => (
                    <OptionButton
                      key={opt}
                      label={opt}
                      selected={form[key] === opt}
                      onClick={() => set(key, opt)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        );

      /* ── Etapa 4 ── */
      case 3:
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <SectionLabel>MICROCHIPADO(A)?</SectionLabel>
              <div style={{ display: 'flex', gap: 8 }}>
                {['Sim', 'Não', 'Não sei'].map((opt) => (
                  <OptionButton key={opt} label={opt} selected={form.microchip === opt} onClick={() => set('microchip', opt)} />
                ))}
              </div>
            </div>

            <div>
              <SectionLabel>VETERINÁRIO DE REFERÊNCIA (OPCIONAL)</SectionLabel>
              <input
                placeholder="Nome da clínica ou veterinário..."
                value={form.vet}
                onChange={(e) => set('vet', e.target.value)}
                style={inputStyle}
              />
            </div>

            <div>
              <SectionLabel>OBSERVAÇÕES IMPORTANTES</SectionLabel>
              <div
                style={{
                  background: 'white',
                  border: '1.5px solid #E5E7EB',
                  borderRadius: 12,
                  padding: '12px 14px',
                  minHeight: 90,
                  fontSize: 13,
                  color: '#9CA3AF',
                }}
              >
                {form.notes || 'Comportamento especial, medos, restrições alimentares...'}
              </div>
            </div>
          </div>
        );

      /* ── Etapa 5 – Revisão ── */
      case 4:
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Pet avatar */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '20px 0 8px',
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
                  marginBottom: 10,
                }}
              >
                <PawPrint size={32} color={ACCENT} />
              </div>
              <div style={{ fontSize: 20, fontWeight: 700, color: '#111827' }}>
                {form.name || 'Sem nome'}
              </div>
              <div style={{ fontSize: 13, color: '#9CA3AF', marginTop: 2 }}>
                {[form.species, form.breed].filter(Boolean).join(' • ')}
              </div>
            </div>

            {/* Review sections */}
            {[
              {
                title: 'Informações Básicas',
                rows: [
                  { label: 'Nome', value: form.name },
                  { label: 'Espécie', value: form.species },
                  { label: 'Raça', value: form.breed },
                  { label: 'Sexo', value: form.sex },
                  { label: 'Idade', value: form.age },
                ],
              },
              {
                title: 'Características',
                rows: [
                  { label: 'Cor', value: form.color },
                  { label: 'Peso', value: form.weight },
                  { label: 'Porte', value: form.size },
                ],
              },
              {
                title: 'Saúde',
                rows: [
                  { label: 'Castrado(a)', value: form.neutered },
                  { label: 'Vacinação em dia', value: form.vaccinated },
                  { label: 'Alergias', value: form.allergies },
                  { label: 'Medicamentos', value: form.medication },
                ],
              },
              {
                title: 'Complementares',
                rows: [
                  { label: 'Microchip', value: form.microchip },
                  { label: 'Veterinário', value: form.vet },
                  { label: 'Observações', value: form.notes },
                ],
              },
            ].map(({ title, rows }) => (
              <div
                key={title}
                style={{
                  background: 'white',
                  borderRadius: 16,
                  padding: '12px 16px',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
                  border: '1px solid #F0F1F3',
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 700, color: ACCENT, marginBottom: 4, letterSpacing: 0.5 }}>
                  {title.toUpperCase()}
                </div>
                {rows.map(({ label, value }) => (
                  <ReviewRow key={label} label={label} value={value} />
                ))}
              </div>
            ))}

            <div style={{ height: 8 }} />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#F8F9FB' }}>
      {/* Header */}
      <div
        style={{
          background: 'white',
          padding: '14px 16px',
          borderBottom: '1px solid #F0F1F3',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
          <button
            onClick={goBack}
            style={{
              width: 34,
              height: 34,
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
            <ArrowLeft size={16} color="#374151" />
          </button>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: '#111827' }}>Adicionar Pet</div>
            <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 1 }}>
              Etapa {step + 1} de {STEPS.length} — {STEPS[step]}
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div style={{ height: 5, background: '#F0F1F3', borderRadius: 3, overflow: 'hidden' }}>
          <div
            style={{
              height: '100%',
              width: `${progress}%`,
              background: `linear-gradient(90deg, ${ACCENT} 0%, #A78BFA 100%)`,
              borderRadius: 3,
              transition: 'width 0.3s ease',
            }}
          />
        </div>

        {/* Step dots */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
          {STEPS.map((label, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
              <div
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: '50%',
                  background: i < step ? ACCENT : i === step ? ACCENT : '#E5E7EB',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: i === step ? `2px solid ${ACCENT}` : 'none',
                  boxShadow: i === step ? `0 0 0 3px ${ACCENT}22` : 'none',
                }}
              >
                {i < step ? (
                  <Check size={10} color="white" />
                ) : (
                  <span style={{ fontSize: 9, color: i === step ? 'white' : '#9CA3AF', fontWeight: 700 }}>
                    {i + 1}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Step content */}
      <div style={{ flex: 1, overflow: 'auto', padding: '20px 16px' }}>
        {renderStep()}
        <div style={{ height: 100 }} />
      </div>

      {/* Navigation buttons */}
      <div
        style={{
          background: 'white',
          borderTop: '1px solid #F0F1F3',
          padding: '14px 16px',
          display: 'flex',
          gap: 10,
          flexShrink: 0,
        }}
      >
        {step > 0 && (
          <button
            onClick={goBack}
            style={{
              flex: 1,
              padding: '13px 0',
              background: '#F3F4F6',
              border: 'none',
              borderRadius: 14,
              color: '#374151',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
            }}
          >
            <ChevronLeft size={16} />
            Voltar
          </button>
        )}

        {step < STEPS.length - 1 ? (
          <button
            onClick={goNext}
            style={{
              flex: 2,
              padding: '13px 0',
              background: ACCENT,
              border: 'none',
              borderRadius: 14,
              color: 'white',
              fontSize: 14,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              boxShadow: '0 4px 14px rgba(124,58,237,0.3)',
            }}
          >
            Próximo
            <ChevronRight size={16} />
          </button>
        ) : (
          <button
            onClick={handleSave}
            style={{
              flex: 2,
              padding: '13px 0',
              background: ACCENT,
              border: 'none',
              borderRadius: 14,
              color: 'white',
              fontSize: 14,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              boxShadow: '0 4px 14px rgba(124,58,237,0.3)',
            }}
          >
            <Check size={16} />
            Salvar Pet
          </button>
        )}
      </div>
    </div>
  );
}
