import { useState, useRef } from 'react';
import { ArrowLeft, Camera, Check, CheckCircle2, MapPin, Clock, Calendar } from 'lucide-react';
import { NavigateFn, ACCENT, ACCENT_LIGHT, WireCard } from './WireframeUtils';

export type FoundPetAlert = {
  id: number;
  description: string;
  location: string;
  date: string;
  time: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  photoUrl: string | null;
};

interface Props {
  navigate: NavigateFn;
  onPublish: (alert: FoundPetAlert) => void;
  initialData?: Partial<FoundPetAlert>;
}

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
  fontFamily: 'inherit',
};

function Label({ children, optional }: { children: React.ReactNode; optional?: boolean }) {
  return (
    <div style={{ fontSize: 11, fontWeight: 700, color: '#9CA3AF', letterSpacing: 0.7, marginBottom: 7, display: 'flex', gap: 6, alignItems: 'center' }}>
      {children}
      {optional && <span style={{ fontWeight: 400, fontSize: 10, letterSpacing: 0 }}>(opcional)</span>}
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontSize: 14, fontWeight: 700, color: '#111827', marginBottom: 14, paddingBottom: 8, borderBottom: '1px solid #F0F1F3' }}>
      {children}
    </div>
  );
}

export function ReportFoundPetScreen({ navigate, onPublish, initialData }: Props) {
  const [description, setDescription] = useState(initialData?.description ?? '');
  const [location, setLocation] = useState(initialData?.location ?? '');
  const [date, setDate] = useState(initialData?.date ?? '');
  const [time, setTime] = useState(initialData?.time ?? '');
  const [contactName, setContactName] = useState(initialData?.contactName ?? '');
  const [contactPhone, setContactPhone] = useState(initialData?.contactPhone ?? '');
  const [contactEmail, setContactEmail] = useState(initialData?.contactEmail ?? '');
  const [photoUrl, setPhotoUrl] = useState<string | null>(initialData?.photoUrl ?? null);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPhotoUrl(url);
  };

  const publish = () => {
    const errs: string[] = [];
    if (!description.trim()) errs.push('description');
    if (!location.trim()) errs.push('location');
    if (!date.trim()) errs.push('date');
    if (errs.length > 0) { setErrors(errs); return; }

    const alert: FoundPetAlert = {
      id: Date.now(),
      description: description.trim(),
      location: location.trim(),
      date: date.trim(),
      time: time.trim(),
      contactName: contactName.trim(),
      contactPhone: contactPhone.trim(),
      contactEmail: contactEmail.trim(),
      photoUrl,
    };
    onPublish(alert);
    setSubmitted(true);
  };

  const hasError = (f: string) => errors.includes(f);
  const fieldStyle = (f: string): React.CSSProperties => ({
    ...inputStyle,
    border: hasError(f) ? '1.5px solid #EF4444' : '1.5px solid #E5E7EB',
  });

  if (submitted) {
    return (
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#F8F9FB', padding: '32px 24px', textAlign: 'center' }}>
        <div style={{ width: 80, height: 80, background: '#DCFCE7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
          <CheckCircle2 size={40} color="#16A34A" />
        </div>
        <div style={{ fontSize: 20, fontWeight: 800, color: '#111827', marginBottom: 10 }}>
          Alerta Publicado!
        </div>
        <div style={{ fontSize: 14, color: '#6B7280', lineHeight: 1.65, marginBottom: 8 }}>
          Alerta publicado com sucesso.
        </div>
        <div style={{ fontSize: 13, color: '#9CA3AF', lineHeight: 1.65, marginBottom: 32 }}>
          Outros usuários poderão visualizar as informações do animal encontrado e entrar em contato.
        </div>
        <button
          onClick={() => navigate('lost-pets', 'lost-pets')}
          style={{
            padding: '14px 32px',
            background: ACCENT, border: 'none', borderRadius: 16,
            color: 'white', fontSize: 14, fontWeight: 700, cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(124,58,237,0.3)',
          }}
        >
          Ver Pets Perdidos
        </button>
      </div>
    );
  }

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#F8F9FB' }}>
      {/* Header */}
      <div style={{ background: 'white', padding: '14px 16px', borderBottom: '1px solid #F0F1F3', display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
        <button
          onClick={() => navigate('lost-pets', 'lost-pets')}
          style={{ width: 36, height: 36, background: '#F3F4F6', border: 'none', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}
        >
          <ArrowLeft size={17} color="#374151" />
        </button>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#111827' }}>Notificar Pet Encontrado</div>
          <div style={{ fontSize: 11, color: '#9CA3AF' }}>Ajude a encontrar o dono</div>
        </div>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: 16 }}>

        {/* Photo upload */}
        <WireCard style={{ padding: 16, marginBottom: 14 }}>
          <SectionTitle>📷 Foto do Animal</SectionTitle>
          <input ref={fileRef} type="file" accept="image/*" onChange={handlePhoto} style={{ display: 'none' }} />
          {photoUrl ? (
            <div style={{ position: 'relative' }}>
              <img src={photoUrl} alt="Animal" style={{ width: '100%', height: 180, objectFit: 'cover', borderRadius: 12, display: 'block' }} />
              <button
                onClick={() => fileRef.current?.click()}
                style={{ position: 'absolute', bottom: 10, right: 10, background: 'rgba(0,0,0,0.55)', border: 'none', borderRadius: 20, padding: '6px 12px', color: 'white', fontSize: 11, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5 }}
              >
                <Camera size={12} /> Trocar foto
              </button>
            </div>
          ) : (
            <button
              onClick={() => fileRef.current?.click()}
              style={{ width: '100%', height: 150, background: '#F3F4F6', border: '2px dashed #D1D5DB', borderRadius: 14, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, cursor: 'pointer' }}
            >
              <div style={{ width: 48, height: 48, background: ACCENT_LIGHT, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Camera size={22} color={ACCENT} />
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#374151' }}>Adicionar foto do animal</div>
                <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 3 }}>Toque para inserir uma imagem</div>
              </div>
            </button>
          )}
        </WireCard>

        {/* Descrição */}
        <WireCard style={{ padding: 16, marginBottom: 14 }}>
          <SectionTitle>🐾 Informações do Animal</SectionTitle>
          <div style={{ marginBottom: 14 }}>
            <Label>DESCRIÇÃO DO ANIMAL</Label>
            <textarea
              placeholder="Descreva o animal: cor, porte, raça (se conhecida), características físicas, coleira ou identificação, comportamento observado..."
              value={description}
              onChange={(e) => { setDescription(e.target.value); setErrors((p) => p.filter((x) => x !== 'description')); }}
              rows={5}
              style={{ ...fieldStyle('description'), resize: 'none', lineHeight: 1.6 }}
            />
            {hasError('description') && <div style={{ fontSize: 11, color: '#EF4444', marginTop: 4 }}>Campo obrigatório</div>}
          </div>
        </WireCard>

        {/* Local */}
        <WireCard style={{ padding: 16, marginBottom: 14 }}>
          <SectionTitle>📍 Informações do Local</SectionTitle>
          <div style={{ marginBottom: 14 }}>
            <Label>ONDE ENCONTROU O ANIMAL?</Label>
            <div style={{ position: 'relative' }}>
              <MapPin size={14} color="#9CA3AF" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
              <input
                placeholder="Ex: Praça Central de Santos"
                value={location}
                onChange={(e) => { setLocation(e.target.value); setErrors((p) => p.filter((x) => x !== 'location')); }}
                style={{ ...fieldStyle('location'), paddingLeft: 34 }}
              />
            </div>
            {hasError('location') && <div style={{ fontSize: 11, color: '#EF4444', marginTop: 4 }}>Campo obrigatório</div>}
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <div style={{ flex: 1, marginBottom: 14 }}>
              <Label>DATA EM QUE ENCONTROU</Label>
              <div style={{ position: 'relative' }}>
                <Calendar size={14} color="#9CA3AF" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                <input
                  placeholder="DD/MM/AAAA"
                  value={date}
                  onChange={(e) => { setDate(e.target.value); setErrors((p) => p.filter((x) => x !== 'date')); }}
                  style={{ ...fieldStyle('date'), paddingLeft: 34 }}
                />
              </div>
              {hasError('date') && <div style={{ fontSize: 11, color: '#EF4444', marginTop: 4 }}>Obrigatório</div>}
            </div>
            <div style={{ flex: 1, marginBottom: 14 }}>
              <Label>HORÁRIO</Label>
              <div style={{ position: 'relative' }}>
                <Clock size={14} color="#9CA3AF" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                <input
                  placeholder="HH:MM"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  style={{ ...inputStyle, paddingLeft: 34 }}
                />
              </div>
            </div>
          </div>
        </WireCard>

        {/* Contato */}
        <WireCard style={{ padding: 16, marginBottom: 20 }}>
          <SectionTitle>📞 Contato</SectionTitle>
          <div style={{ background: ACCENT_LIGHT, borderRadius: 10, padding: '8px 12px', marginBottom: 14 }}>
            <span style={{ fontSize: 11, color: ACCENT }}>Esses dados poderão ser utilizados para contato sobre o animal.</span>
          </div>
          <div style={{ marginBottom: 14 }}>
            <Label optional>NOME</Label>
            <input placeholder="Seu nome" value={contactName} onChange={(e) => setContactName(e.target.value)} style={inputStyle} />
          </div>
          <div style={{ marginBottom: 14 }}>
            <Label optional>TELEFONE</Label>
            <input placeholder="(11) 99999-9999" value={contactPhone} onChange={(e) => setContactPhone(e.target.value)} style={inputStyle} />
          </div>
          <div style={{ marginBottom: 0 }}>
            <Label optional>E-MAIL</Label>
            <input type="email" placeholder="seu@email.com" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} style={inputStyle} />
          </div>
        </WireCard>

        {/* Publish button */}
        <button
          onClick={publish}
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
          Publicar Alerta
        </button>
      </div>
    </div>
  );
}
