import { useState } from 'react';
import { ArrowLeft, MapPin, Check, CheckCircle2 } from 'lucide-react';
import { NavigateFn, ACCENT, ACCENT_LIGHT, WireCard } from './WireframeUtils';
import { AdoptionPet } from './adoptionData';

interface Props {
  navigate: NavigateFn;
  pet: AdoptionPet;
}

type FormData = {
  // Dados Pessoais
  fullName: string;
  email: string;
  phone: string;
  birthDate: string;
  // Endereço
  cep: string;
  street: string;
  number: string;
  complement: string;
  neighborhood: string;
  city: string;
  state: string;
  // Informações do Lar
  homeType: string;
  ownership: string;
  hasYard: string;
  allAgree: string;
  // Experiência
  hadPetsBefore: string;
  hasCurrentPets: string;
  currentPetsCount: string;
  experience: string;
  // Compromisso
  awareFinancial: string;
  commitFood: string;
  commitVet: string;
  agreeVisit: string;
  // Motivação
  motivation: string;
};

const empty: FormData = {
  fullName: '', email: '', phone: '', birthDate: '',
  cep: '', street: '', number: '', complement: '', neighborhood: '', city: '', state: '',
  homeType: '', ownership: '', hasYard: '', allAgree: '',
  hadPetsBefore: '', hasCurrentPets: '', currentPetsCount: '', experience: '',
  awareFinancial: '', commitFood: '', commitVet: '', agreeVisit: '',
  motivation: '',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  background: '#F3F4F6',
  border: '1.5px solid #E5E7EB',
  borderRadius: 12,
  padding: '11px 14px',
  fontSize: 13,
  color: '#111827',
  outline: 'none',
  boxSizing: 'border-box',
};

function Label({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontSize: 11, fontWeight: 700, color: '#9CA3AF', letterSpacing: 0.7, marginBottom: 7 }}>
      {children}
    </div>
  );
}

function Field({ children, half }: { children: React.ReactNode; half?: boolean }) {
  return (
    <div style={{ marginBottom: 14, width: half ? 'calc(50% - 5px)' : '100%' }}>
      {children}
    </div>
  );
}

function OptionPill({
  label, selected, onClick,
}: { label: string; selected: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '8px 16px',
        borderRadius: 20,
        border: selected ? `2px solid ${ACCENT}` : '1.5px solid #E5E7EB',
        background: selected ? ACCENT_LIGHT : 'white',
        color: selected ? ACCENT : '#374151',
        fontSize: 12,
        fontWeight: selected ? 700 : 400,
        cursor: 'pointer',
        flexShrink: 0,
      }}
    >
      {label}
    </button>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontSize: 14, fontWeight: 700, color: '#111827', marginBottom: 14, paddingBottom: 8, borderBottom: '1px solid #F0F1F3' }}>
      {children}
    </div>
  );
}

export function AdoptionFormScreen({ navigate, pet }: Props) {
  const [form, setForm] = useState<FormData>(empty);
  const [submitted, setSubmitted] = useState(false);

  const set = (key: keyof FormData, val: string) =>
    setForm((f) => ({ ...f, [key]: val }));

  const toggle = (key: keyof FormData, val: string) =>
    setForm((f) => ({ ...f, [key]: f[key] === val ? '' : val }));

  if (submitted) {
    return (
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#F8F9FB', padding: '32px 24px', textAlign: 'center' }}>
        <div style={{ width: 80, height: 80, background: '#DCFCE7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
          <CheckCircle2 size={40} color="#16A34A" />
        </div>
        <div style={{ fontSize: 20, fontWeight: 800, color: '#111827', marginBottom: 10 }}>
          Solicitação Enviada!
        </div>
        <div style={{ fontSize: 14, color: '#6B7280', lineHeight: 1.6, marginBottom: 8 }}>
          Sua solicitação de adoção de <span style={{ fontWeight: 700, color: ACCENT }}>{pet.name}</span> foi encaminhada para análise.
        </div>
        <div style={{ fontSize: 13, color: '#9CA3AF', lineHeight: 1.6, marginBottom: 32 }}>
          O responsável pela adoção entrará em contato em breve pelo e-mail ou telefone informados. 🐾
        </div>
        <button
          onClick={() => navigate('adoption', 'adoption')}
          style={{
            padding: '14px 32px',
            background: ACCENT, border: 'none', borderRadius: 16,
            color: 'white', fontSize: 14, fontWeight: 700, cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(124,58,237,0.3)',
          }}
        >
          Voltar para Adoção
        </button>
      </div>
    );
  }

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#F8F9FB' }}>
      {/* Header */}
      <div style={{ background: 'white', padding: '14px 16px', borderBottom: '1px solid #F0F1F3', display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
        <button
          onClick={() => navigate('pet-profile')}
          style={{ width: 36, height: 36, background: '#F3F4F6', border: 'none', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}
        >
          <ArrowLeft size={17} color="#374151" />
        </button>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#111827' }}>Formulário de Adoção</div>
          <div style={{ fontSize: 11, color: '#9CA3AF' }}>Preencha com atenção</div>
        </div>
      </div>

      {/* Scrollable content */}
      <div style={{ flex: 1, overflow: 'auto', padding: '16px' }}>

        {/* Pet card */}
        <WireCard style={{ marginBottom: 20, overflow: 'hidden', padding: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', background: ACCENT_LIGHT }}>
            <img
              src={pet.photoUrl}
              alt={pet.name}
              style={{ width: 60, height: 60, borderRadius: 14, objectFit: 'cover', border: '2px solid white', boxShadow: '0 2px 8px rgba(0,0,0,0.12)', flexShrink: 0 }}
            />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, color: ACCENT, fontWeight: 600, marginBottom: 3 }}>
                Você está demonstrando interesse em adotar
              </div>
              <div style={{ fontSize: 17, fontWeight: 800, color: '#111827' }}>{pet.name}</div>
              <div style={{ fontSize: 12, color: '#6B7280', marginTop: 2 }}>{pet.breed} · {pet.age}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
                <MapPin size={10} color="#9CA3AF" />
                <span style={{ fontSize: 11, color: '#9CA3AF' }}>{pet.distanceLabel} · {pet.shelter}</span>
              </div>
            </div>
          </div>
        </WireCard>

        {/* 1. Dados Pessoais */}
        <WireCard style={{ padding: '16px', marginBottom: 14 }}>
          <SectionTitle>👤 Dados Pessoais</SectionTitle>
          <Field>
            <Label>NOME COMPLETO</Label>
            <input placeholder="Seu nome completo" value={form.fullName} onChange={(e) => set('fullName', e.target.value)} style={inputStyle} />
          </Field>
          <Field>
            <Label>E-MAIL</Label>
            <input type="email" placeholder="seu@email.com" value={form.email} onChange={(e) => set('email', e.target.value)} style={inputStyle} />
          </Field>
          <div style={{ display: 'flex', gap: 10 }}>
            <Field half>
              <Label>TELEFONE</Label>
              <input placeholder="(11) 99999-9999" value={form.phone} onChange={(e) => set('phone', e.target.value)} style={inputStyle} />
            </Field>
            <Field half>
              <Label>DATA DE NASCIMENTO</Label>
              <input placeholder="DD/MM/AAAA" value={form.birthDate} onChange={(e) => set('birthDate', e.target.value)} style={inputStyle} />
            </Field>
          </div>
        </WireCard>

        {/* 2. Endereço */}
        <WireCard style={{ padding: '16px', marginBottom: 14 }}>
          <SectionTitle>📍 Endereço</SectionTitle>
          <div style={{ display: 'flex', gap: 10 }}>
            <Field half>
              <Label>CEP</Label>
              <input placeholder="00000-000" value={form.cep} onChange={(e) => set('cep', e.target.value)} style={inputStyle} />
            </Field>
            <Field half>
              <Label>NÚMERO</Label>
              <input placeholder="123" value={form.number} onChange={(e) => set('number', e.target.value)} style={inputStyle} />
            </Field>
          </div>
          <Field>
            <Label>RUA</Label>
            <input placeholder="Nome da rua" value={form.street} onChange={(e) => set('street', e.target.value)} style={inputStyle} />
          </Field>
          <Field>
            <Label>COMPLEMENTO</Label>
            <input placeholder="Apto, bloco... (opcional)" value={form.complement} onChange={(e) => set('complement', e.target.value)} style={inputStyle} />
          </Field>
          <Field>
            <Label>BAIRRO</Label>
            <input placeholder="Seu bairro" value={form.neighborhood} onChange={(e) => set('neighborhood', e.target.value)} style={inputStyle} />
          </Field>
          <div style={{ display: 'flex', gap: 10 }}>
            <Field half>
              <Label>CIDADE</Label>
              <input placeholder="Cidade" value={form.city} onChange={(e) => set('city', e.target.value)} style={inputStyle} />
            </Field>
            <Field half>
              <Label>ESTADO</Label>
              <input placeholder="UF" value={form.state} onChange={(e) => set('state', e.target.value)} style={inputStyle} />
            </Field>
          </div>
        </WireCard>

        {/* 3. Informações do Lar */}
        <WireCard style={{ padding: '16px', marginBottom: 14 }}>
          <SectionTitle>🏠 Informações Sobre o Lar</SectionTitle>
          <Field>
            <Label>VOCÊ MORA EM:</Label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {['Casa', 'Apartamento', 'Outro'].map((o) => (
                <OptionPill key={o} label={o} selected={form.homeType === o} onClick={() => toggle('homeType', o)} />
              ))}
            </div>
          </Field>
          <Field>
            <Label>O IMÓVEL É:</Label>
            <div style={{ display: 'flex', gap: 8 }}>
              {['Próprio', 'Alugado'].map((o) => (
                <OptionPill key={o} label={o} selected={form.ownership === o} onClick={() => toggle('ownership', o)} />
              ))}
            </div>
          </Field>
          <Field>
            <Label>POSSUI QUINTAL OU ÁREA EXTERNA?</Label>
            <div style={{ display: 'flex', gap: 8 }}>
              {['Sim', 'Não'].map((o) => (
                <OptionPill key={o} label={o} selected={form.hasYard === o} onClick={() => toggle('hasYard', o)} />
              ))}
            </div>
          </Field>
          <Field>
            <Label>TODOS OS MORADORES CONCORDAM COM A ADOÇÃO?</Label>
            <div style={{ display: 'flex', gap: 8 }}>
              {['Sim', 'Não'].map((o) => (
                <OptionPill key={o} label={o} selected={form.allAgree === o} onClick={() => toggle('allAgree', o)} />
              ))}
            </div>
          </Field>
        </WireCard>

        {/* 4. Experiência */}
        <WireCard style={{ padding: '16px', marginBottom: 14 }}>
          <SectionTitle>🐾 Experiência com Animais</SectionTitle>
          <Field>
            <Label>JÁ TEVE PETS ANTERIORMENTE?</Label>
            <div style={{ display: 'flex', gap: 8 }}>
              {['Sim', 'Não'].map((o) => (
                <OptionPill key={o} label={o} selected={form.hadPetsBefore === o} onClick={() => toggle('hadPetsBefore', o)} />
              ))}
            </div>
          </Field>
          <Field>
            <Label>POSSUI OUTROS ANIMAIS ATUALMENTE?</Label>
            <div style={{ display: 'flex', gap: 8 }}>
              {['Sim', 'Não'].map((o) => (
                <OptionPill key={o} label={o} selected={form.hasCurrentPets === o} onClick={() => toggle('hasCurrentPets', o)} />
              ))}
            </div>
          </Field>
          <Field>
            <Label>QUANTOS ANIMAIS POSSUI?</Label>
            <input placeholder="Ex: 1, 2, nenhum..." value={form.currentPetsCount} onChange={(e) => set('currentPetsCount', e.target.value)} style={inputStyle} />
          </Field>
          <Field>
            <Label>QUAL EXPERIÊNCIA TEM COM CÃES E GATOS?</Label>
            <input placeholder="Ex: Tive por 5 anos, nunca tive, tenho atualmente..." value={form.experience} onChange={(e) => set('experience', e.target.value)} style={inputStyle} />
          </Field>
        </WireCard>

        {/* 5. Compromisso */}
        <WireCard style={{ padding: '16px', marginBottom: 14 }}>
          <SectionTitle>✅ Compromisso com a Adoção</SectionTitle>
          {[
            { key: 'awareFinancial' as keyof FormData, label: 'Está ciente das responsabilidades financeiras de um pet?' },
            { key: 'commitFood' as keyof FormData, label: 'Compromete-se a fornecer alimentação adequada?' },
            { key: 'commitVet' as keyof FormData, label: 'Compromete-se a manter vacinação e cuidados veterinários em dia?' },
            { key: 'agreeVisit' as keyof FormData, label: 'Concorda com uma possível entrevista ou visita da instituição responsável?' },
          ].map(({ key, label }) => (
            <Field key={key}>
              <Label>{label.toUpperCase()}</Label>
              <div style={{ display: 'flex', gap: 8 }}>
                {['Sim', 'Não'].map((o) => (
                  <OptionPill key={o} label={o} selected={form[key] === o} onClick={() => toggle(key, o)} />
                ))}
              </div>
            </Field>
          ))}
        </WireCard>

        {/* 6. Motivação */}
        <WireCard style={{ padding: '16px', marginBottom: 20 }}>
          <SectionTitle>💬 Motivação</SectionTitle>
          <Field>
            <Label>CONTE POR QUE DESEJA ADOTAR {pet.name.toUpperCase()}</Label>
            <textarea
              placeholder={`Descreva o que te motivou a querer adotar ${pet.name}, como será a rotina do pet na sua casa, e qualquer informação relevante...`}
              value={form.motivation}
              onChange={(e) => set('motivation', e.target.value)}
              rows={5}
              style={{
                ...inputStyle,
                resize: 'none',
                lineHeight: 1.6,
                fontFamily: 'inherit',
              }}
            />
          </Field>
        </WireCard>

        {/* Submit */}
        <button
          onClick={() => setSubmitted(true)}
          style={{
            width: '100%', padding: '15px 0',
            background: ACCENT, border: 'none', borderRadius: 16,
            color: 'white', fontSize: 15, fontWeight: 700, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            boxShadow: '0 4px 18px rgba(124,58,237,0.35)',
            marginBottom: 24,
          }}
        >
          <Check size={18} />
          Enviar Solicitação de Adoção
        </button>
      </div>
    </div>
  );
}
