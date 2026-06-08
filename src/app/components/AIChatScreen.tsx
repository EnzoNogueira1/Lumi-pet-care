import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import { NavigateFn, ACCENT, ACCENT_LIGHT } from './WireframeUtils';

const initialMessages = [
  {
    role: 'assistant',
    text: 'Olá! Sou a LUMI IA, sua especialista em cuidados pet. Como posso ajudar você e seu pet hoje?',
  },
  {
    role: 'user',
    text: 'Meu cachorro não está comendo bem há 2 dias. Devo me preocupar?',
  },
  {
    role: 'assistant',
    text: 'Entendo sua preocupação! A falta de apetite pode ter várias causas. Algumas perguntas importantes: ele está bebendo água? Há vômitos ou diarreia? Alguma mudança de comportamento?',
  },
  {
    role: 'user',
    text: 'Ele bebe água, mas parece um pouco apático.',
  },
  {
    role: 'assistant',
    text: 'Considerando a apatia junto com a falta de apetite, recomendo visitar um veterinário em até 24 horas. Pode ser problema digestivo, mas uma consulta é importante. Quer que eu encontre uma clínica próxima?',
  },
];

const autoReplies = [
  'Entendido! Posso ajudar com isso. Você poderia me dar mais detalhes?',
  'Ótima pergunta! Para pets, é sempre bom consultar um veterinário de confiança.',
  'Entendo! Com base no que você descreveu, recomendo observar por mais 24 horas e, se piorar, visitar um veterinário.',
  'Claro! Estou aqui para ajudar com qualquer dúvida sobre o cuidado do seu pet. 🐾',
];

const suggestions = ['Encontrar veterinário', 'Dicas de vacinas', 'Nutrição', 'Sinais de emergência'];

export function AIChatScreen({ navigate }: { navigate: NavigateFn }) {
  const [messages, setMessages] = useState(initialMessages);
  const [inputText, setInputText] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setInputText('');
    setTimeout(() => {
      const reply = autoReplies[Math.floor(Math.random() * autoReplies.length)];
      setMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
    }, 800);
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#F8F9FB' }}>
      {/* Header */}
      <div
        style={{
          background: 'white',
          padding: '12px 16px',
          borderBottom: '1px solid #F0F1F3',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            background: ACCENT_LIGHT,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <Bot size={20} color={ACCENT} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#111827' }}>LUMI AI</div>
            <Sparkles size={12} color={ACCENT} />
          </div>
          <div style={{ fontSize: 11, color: '#16A34A', display: 'flex', alignItems: 'center', gap: 3, marginTop: 1 }}>
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: '#16A34A',
              }}
            />
            Online · Especialista em Cuidados Pet
          </div>
        </div>
      </div>

      {/* Messages */}
      <div
        style={{
          flex: 1,
          overflow: 'auto',
          padding: '14px 14px 8px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        {/* Date label */}
        <div style={{ textAlign: 'center', marginBottom: -4 }}>
          <span
            style={{
              fontSize: 10,
              color: '#9CA3AF',
              background: '#F0F1F3',
              padding: '3px 10px',
              borderRadius: 10,
            }}
          >
            Hoje
          </span>
        </div>

        {messages.map((msg, i) => {
          const isAssistant = msg.role === 'assistant';
          return (
            <div
              key={i}
              style={{
                display: 'flex',
                flexDirection: isAssistant ? 'row' : 'row-reverse',
                gap: 8,
                alignItems: 'flex-end',
              }}
            >
              {/* Avatar */}
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  background: isAssistant ? ACCENT_LIGHT : '#E5E7EB',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {isAssistant ? (
                  <Bot size={14} color={ACCENT} />
                ) : (
                  <User size={14} color="#6B7280" />
                )}
              </div>

              {/* Bubble */}
              <div
                style={{
                  maxWidth: '76%',
                  padding: '10px 13px',
                  borderRadius: isAssistant ? '16px 16px 16px 4px' : '16px 16px 4px 16px',
                  background: isAssistant ? 'white' : ACCENT,
                  color: isAssistant ? '#374151' : 'white',
                  fontSize: 13,
                  lineHeight: 1.55,
                  boxShadow: isAssistant ? '0 1px 3px rgba(0,0,0,0.05)' : '0 1px 6px rgba(124,58,237,0.2)',
                  border: isAssistant ? '1px solid #F0F1F3' : 'none',
                }}
              >
                {msg.text}
              </div>
            </div>
          );
        })}

        {/* Typing indicator */}
        <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              background: ACCENT_LIGHT,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Bot size={14} color={ACCENT} />
          </div>
          <div
            style={{
              padding: '10px 14px',
              background: 'white',
              borderRadius: '16px 16px 16px 4px',
              border: '1px solid #F0F1F3',
              display: 'flex',
              gap: 4,
              alignItems: 'center',
            }}
          >
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: '#C4C7CC',
                }}
              />
            ))}
          </div>
        </div>
        <div ref={bottomRef} />
      </div>

      {/* Quick suggestions */}
      <div
        style={{
          padding: '8px 14px',
          display: 'flex',
          gap: 7,
          overflowX: 'auto',
          background: 'white',
          borderTop: '1px solid #F0F1F3',
          flexShrink: 0,
        }}
      >
        {suggestions.map((s) => (
          <div
            key={s}
            onClick={() => sendMessage(s)}
            style={{
              padding: '6px 12px',
              background: '#F3F4F6',
              borderRadius: 20,
              fontSize: 11,
              color: '#374151',
              cursor: 'pointer',
              flexShrink: 0,
              border: '1px solid #E9ECF0',
            }}
          >
            {s}
          </div>
        ))}
      </div>

      {/* Input bar */}
      <div
        style={{
          padding: '10px 12px',
          background: 'white',
          borderTop: '1px solid #F0F1F3',
          display: 'flex',
          gap: 8,
          alignItems: 'center',
          flexShrink: 0,
        }}
      >
        <input
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') sendMessage(inputText); }}
          placeholder="Pergunte à LUMI qualquer coisa..."
          style={{
            flex: 1,
            background: '#F3F4F6',
            borderRadius: 24,
            padding: '10px 16px',
            fontSize: 13,
            color: '#111827',
            border: 'none',
            outline: 'none',
            boxSizing: 'border-box',
          }}
        />
        <div
          onClick={() => sendMessage(inputText)}
          style={{
            width: 38,
            height: 38,
            background: inputText.trim() ? ACCENT : '#D1D5DB',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: inputText.trim() ? 'pointer' : 'default',
            flexShrink: 0,
            boxShadow: inputText.trim() ? '0 2px 6px rgba(124,58,237,0.25)' : 'none',
            transition: 'background 0.2s',
          }}
        >
          <Send size={15} color="white" />
        </div>
      </div>
    </div>
  );
}
