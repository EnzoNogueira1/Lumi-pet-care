import { useState } from 'react';
import { Plus, CheckCircle2, Clock, AlertCircle, ChevronRight, PawPrint, X, Check } from 'lucide-react';
import { NavigateFn, WireCard, ACCENT, ACCENT_LIGHT } from './WireframeUtils';

type VaccineStatus = 'done' | 'overdue' | 'schedule';

type Vaccine = {
  id: number;
  name: string;
  status: VaccineStatus;
  lastDate: string | null;
  nextDate: string;
};

type PetRecord = {
  name: string;
  emoji: string;
  vaccines: Vaccine[];
};

const statusMap = {
  done:     { Icon: CheckCircle2, color: '#16A34A', bg: '#DCFCE7', label: 'Em dia' },
  overdue:  { Icon: AlertCircle,  color: '#EF4444', bg: '#FEE2E2', label: 'Atrasada' },
  schedule: { Icon: Clock,        color: '#D97706', bg: '#FEF3C7', label: 'Agendar' },
};

const initialRecords: PetRecord[] = [
  {
    name: 'Max',
    emoji: '🐶',
    vaccines: [
      { id: 1, name: 'Antirrábica',           status: 'done',     lastDate: '15 jan. 2025', nextDate: '15 jan. 2026' },
      { id: 2, name: 'V10 (Polivalente)',      status: 'done',     lastDate: '3 nov. 2024',  nextDate: '3 nov. 2025'  },
      { id: 3, name: 'Teste de Dirofilariose', status: 'done',     lastDate: '10 mar. 2025', nextDate: '10 mar. 2026' },
      { id: 4, name: 'Tosse dos Canis',        status: 'overdue',  lastDate: null,           nextDate: 'Atrasada'     },
      { id: 5, name: 'Leptospirose',           status: 'schedule', lastDate: null,           nextDate: 'Recomendada'  },
      { id: 6, name: 'Antipulgas & Carrapatos',status: 'schedule', lastDate: null,           nextDate: 'Agendar'      },
    ],
  },
  {
    name: 'Luna',
    emoji: '🐱',
    vaccines: [
      { id: 1, name: 'Antirrábica',           status: 'done',     lastDate: '8 fev. 2025',  nextDate: '8 fev. 2026'  },
      { id: 2, name: 'V4 (Polivalente Felina)',status: 'done',     lastDate: '12 abr. 2025', nextDate: '12 abr. 2026' },
      { id: 3, name: 'Leucemia Felina (FeLV)', status: 'done',     lastDate: '20 mai. 2025', nextDate: '20 mai. 2026' },
      { id: 4, name: 'Vermifugação',           status: 'schedule', lastDate: null,           nextDate: 'Recomendada'  },
    ],
  },
];

const statusOptions: VaccineStatus[] = ['done', 'overdue', 'schedule'];
const statusLabels: Record<VaccineStatus, string> = {
  done: 'Em dia', overdue: 'Atrasada', schedule: 'Pendente',
};

export function VaccinationScreen({ navigate }: { navigate: NavigateFn }) {
  const [activePet, setActivePet] = useState(0);
  const [records, setRecords] = useState<PetRecord[]>(initialRecords);
  const [showForm, setShowForm] = useState(false);

  // form state
  const [formPet, setFormPet] = useState(0);
  const [formName, setFormName] = useState('');
  const [formStatus, setFormStatus] = useState<VaccineStatus>('done');
  const [formDate, setFormDate] = useState('');
  const [formNext, setFormNext] = useState('');

  const currentPet = records[activePet];
  const vaccines = currentPet.vaccines;

  const doneCount     = vaccines.filter((v) => v.status === 'done').length;
  const overdueCount  = vaccines.filter((v) => v.status === 'overdue').length;
  const scheduleCount = vaccines.filter((v) => v.status === 'schedule').length;

  const saveVaccine = () => {
    if (!formName.trim()) return;
    const newVaccine: Vaccine = {
      id: Date.now(),
      name: formName.trim(),
      status: formStatus,
      lastDate: formStatus === 'done' ? formDate || '—' : null,
      nextDate: formStatus === 'done' ? formNext || '—' : formStatus === 'overdue' ? 'Atrasada' : 'Recomendada',
    };
    setRecords((prev) =>
      prev.map((rec, i) =>
        i === formPet ? { ...rec, vaccines: [...rec.vaccines, newVaccine] } : rec
      )
    );
    // switch to the pet the vaccine was added to
    setActivePet(formPet);
    // reset form
    setFormName('');
    setFormStatus('done');
    setFormDate('');
    setFormNext('');
    setShowForm(false);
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

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#F8F9FB', position: 'relative' }}>
      {/* Header */}
      <div style={{ background: 'white', padding: '16px', borderBottom: '1px solid #F0F1F3', flexShrink: 0 }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: '#111827', marginBottom: 14 }}>
          Carteira de Vacinação
        </div>

        {/* Pet selector */}
        <div style={{ display: 'flex', gap: 8 }}>
          {records.map((pet, i) => (
            <button
              key={pet.name}
              onClick={() => setActivePet(i)}
              style={{
                padding: '7px 16px',
                borderRadius: 20,
                border: activePet === i ? 'none' : '1px solid #E9ECF0',
                background: activePet === i ? ACCENT : 'white',
                color: activePet === i ? 'white' : '#6B7280',
                fontSize: 13,
                fontWeight: activePet === i ? 600 : 400,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <PawPrint size={13} color={activePet === i ? 'white' : '#9CA3AF'} />
              {pet.name}
            </button>
          ))}
        </div>
      </div>

      {/* Summary strip */}
      <div style={{ background: ACCENT_LIGHT, padding: '12px 20px', display: 'flex', justifyContent: 'space-around', flexShrink: 0 }}>
        {[
          { label: 'Em Dia',    count: doneCount,     color: '#16A34A' },
          { label: 'Atrasadas', count: overdueCount,  color: '#EF4444' },
          { label: 'Pendentes', count: scheduleCount, color: '#D97706' },
        ].map(({ label, count, color }) => (
          <div key={label} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 22, fontWeight: 800, color }}>{count}</div>
            <div style={{ fontSize: 10, color: '#6B7280', marginTop: 1 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Vaccine list */}
      <div style={{ flex: 1, overflow: 'auto', padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 9 }}>
        {vaccines.map((vaccine) => {
          const cfg = statusMap[vaccine.status];
          const StatusIcon = cfg.Icon;

          return (
            <WireCard key={vaccine.id} style={{ padding: 13 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 42, height: 42, background: cfg.bg, borderRadius: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <StatusIcon size={21} color={cfg.color} />
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>{vaccine.name}</div>
                  <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 3 }}>
                    {vaccine.status === 'done'
                      ? `Última: ${vaccine.lastDate}`
                      : `Próxima: ${vaccine.nextDate}`}
                  </div>
                </div>

                <div style={{ padding: '3px 9px', background: cfg.bg, borderRadius: 20, fontSize: 10, color: cfg.color, fontWeight: 600 }}>
                  {cfg.label}
                </div>
              </div>

              {vaccine.status !== 'done' && (
                <div style={{ marginTop: 10, padding: '8px 11px', background: '#F9FAFB', borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                  <span style={{ fontSize: 11, color: '#374151' }}>
                    {vaccine.status === 'overdue' ? 'Agendar vacina atrasada agora' : 'Toque para agendar consulta'}
                  </span>
                  <ChevronRight size={13} color="#9CA3AF" />
                </div>
              )}

              {vaccine.status === 'done' && (
                <div style={{ marginTop: 8, padding: '5px 10px', background: '#F9FAFB', borderRadius: 8, fontSize: 11, color: '#6B7280' }}>
                  Próximo vencimento: {vaccine.nextDate}
                </div>
              )}
            </WireCard>
          );
        })}

        <div style={{ height: 72 }} />
      </div>

      {/* FAB */}
      <button
        onClick={() => { setFormPet(activePet); setShowForm(true); }}
        style={{
          position: 'absolute', bottom: 16, right: 16,
          width: 52, height: 52,
          background: ACCENT, border: 'none', borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', boxShadow: '0 4px 14px rgba(124,58,237,0.35)', zIndex: 10,
        }}
      >
        <Plus size={22} color="white" />
      </button>

      {/* Add vaccine modal */}
      {showForm && (
        <>
          <div
            onClick={() => setShowForm(false)}
            style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 30 }}
          />
          <div
            style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              background: 'white', borderRadius: '20px 20px 0 0',
              padding: '20px 20px 36px', zIndex: 40,
              maxHeight: '90%', overflowY: 'auto',
            }}
          >
            {/* Modal header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#111827' }}>Adicionar Vacina</div>
              <button
                onClick={() => setShowForm(false)}
                style={{ background: '#F3F4F6', border: 'none', borderRadius: '50%', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
              >
                <X size={15} color="#374151" />
              </button>
            </div>

            {/* Pet selector inside modal */}
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#9CA3AF', letterSpacing: 0.7, marginBottom: 8 }}>PARA QUAL PET?</div>
              <div style={{ display: 'flex', gap: 8 }}>
                {records.map((pet, i) => (
                  <button
                    key={pet.name}
                    onClick={() => setFormPet(i)}
                    style={{
                      padding: '8px 16px', borderRadius: 20,
                      border: formPet === i ? `2px solid ${ACCENT}` : '1.5px solid #E5E7EB',
                      background: formPet === i ? ACCENT_LIGHT : 'white',
                      color: formPet === i ? ACCENT : '#374151',
                      fontSize: 13, fontWeight: formPet === i ? 600 : 400,
                      cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6,
                    }}
                  >
                    <span>{pet.emoji}</span> {pet.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Vaccine name */}
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#9CA3AF', letterSpacing: 0.7, marginBottom: 7 }}>NOME DA VACINA</div>
              <input
                placeholder="Ex: Antirrábica, V10, FeLV..."
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                style={inputStyle}
              />
            </div>

            {/* Status */}
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#9CA3AF', letterSpacing: 0.7, marginBottom: 7 }}>STATUS</div>
              <div style={{ display: 'flex', gap: 8 }}>
                {statusOptions.map((s) => {
                  const cfg = statusMap[s];
                  const sel = formStatus === s;
                  return (
                    <button
                      key={s}
                      onClick={() => setFormStatus(s)}
                      style={{
                        flex: 1, padding: '9px 0', borderRadius: 12,
                        border: sel ? `2px solid ${cfg.color}` : '1.5px solid #E5E7EB',
                        background: sel ? cfg.bg : 'white',
                        color: sel ? cfg.color : '#374151',
                        fontSize: 11, fontWeight: sel ? 700 : 400, cursor: 'pointer',
                      }}
                    >
                      {statusLabels[s]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dates (only when done) */}
            {formStatus === 'done' && (
              <>
                <div style={{ marginBottom: 14 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#9CA3AF', letterSpacing: 0.7, marginBottom: 7 }}>DATA DE APLICAÇÃO</div>
                  <input placeholder="Ex: 10 jan. 2025" value={formDate} onChange={(e) => setFormDate(e.target.value)} style={inputStyle} />
                </div>
                <div style={{ marginBottom: 18 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#9CA3AF', letterSpacing: 0.7, marginBottom: 7 }}>PRÓXIMO VENCIMENTO</div>
                  <input placeholder="Ex: 10 jan. 2026" value={formNext} onChange={(e) => setFormNext(e.target.value)} style={inputStyle} />
                </div>
              </>
            )}

            {/* Save button */}
            <button
              onClick={saveVaccine}
              disabled={!formName.trim()}
              style={{
                width: '100%', padding: '14px 0',
                background: formName.trim() ? ACCENT : '#E5E7EB',
                border: 'none', borderRadius: 14,
                color: formName.trim() ? 'white' : '#9CA3AF',
                fontSize: 14, fontWeight: 700,
                cursor: formName.trim() ? 'pointer' : 'default',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
                boxShadow: formName.trim() ? '0 4px 14px rgba(124,58,237,0.3)' : 'none',
              }}
            >
              <Check size={16} />
              Salvar Vacina
            </button>
          </div>
        </>
      )}
    </div>
  );
}
