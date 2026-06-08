import { useId } from 'react';
import { Image, MapPin } from 'lucide-react';

export type Screen =
  | 'splash' | 'onboarding' | 'auth' | 'home' | 'sos'
  | 'adoption' | 'pet-profile' | 'ai-chat' | 'vaccination'
  | 'lost-pets' | 'profile' | 'my-pets' | 'add-pet' | 'my-pet-detail' | 'notifications' | 'adoption-form' | 'report-found-pet';

export type NavItem = 'home' | 'sos' | 'ai-chat' | 'lost-pets' | 'profile' | 'adoption' | 'vaccination';
export type NavigateFn = (screen: Screen, nav?: NavItem) => void;

export const ACCENT = '#7C3AED';
export const ACCENT_LIGHT = '#EDE9FE';
export const DANGER = '#EF4444';
export const DANGER_LIGHT = '#FEE2E2';

export function ImagePlaceholder({
  height = 100,
  label = 'Photo',
  style = {},
}: {
  height?: number;
  label?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        height,
        background: '#E5E7EB',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        borderRadius: 12,
        ...style,
      }}
    >
      <Image size={18} color="#9CA3AF" />
      <span style={{ fontSize: 10, color: '#9CA3AF' }}>{label}</span>
    </div>
  );
}

export function MapPlaceholder({ height = 200, style = {} }: { height?: number; style?: React.CSSProperties }) {
  const id = useId();
  return (
    <div style={{ height, position: 'relative', overflow: 'hidden', background: '#E9ECF0', ...style }}>
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <pattern id={`grid-${id}`} width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#D1D5DB" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${id})`} />
        <line x1="0" y1="42%" x2="100%" y2="46%" stroke="#C4C7CC" strokeWidth="5" />
        <line x1="33%" y1="0" x2="28%" y2="100%" stroke="#C4C7CC" strokeWidth="5" />
        <line x1="68%" y1="0" x2="72%" y2="100%" stroke="#C4C7CC" strokeWidth="4" />
        <line x1="0" y1="68%" x2="100%" y2="64%" stroke="#C4C7CC" strokeWidth="3" />
        <rect x="8%" y="12%" width="20%" height="15%" rx="3" fill="#D1D5DB" />
        <rect x="52%" y="52%" width="24%" height="12%" rx="3" fill="#D1D5DB" />
        <rect x="12%" y="58%" width="16%" height="10%" rx="3" fill="#D1D5DB" />
        <rect x="74%" y="14%" width="18%" height="20%" rx="3" fill="#D1D5DB" />
      </svg>
      <div
        style={{
          position: 'absolute',
          bottom: 10,
          right: 10,
          background: 'white',
          borderRadius: 8,
          padding: '4px 8px',
          fontSize: 10,
          color: '#6B7280',
          display: 'flex',
          alignItems: 'center',
          gap: 3,
          boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
        }}
      >
        <MapPin size={10} color="#6B7280" />
        Map View
      </div>
    </div>
  );
}

export function WireInput({
  placeholder,
  icon,
  style = {},
  type = 'text',
  value,
  onChange,
}: {
  placeholder: string;
  icon?: React.ReactNode;
  style?: React.CSSProperties;
  type?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div style={{ position: 'relative', ...style }}>
      {icon && (
        <div
          style={{
            position: 'absolute',
            left: 12,
            top: '50%',
            transform: 'translateY(-50%)',
            pointerEvents: 'none',
          }}
        >
          {icon}
        </div>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={{
          width: '100%',
          background: '#F3F4F6',
          border: '1px solid #E5E7EB',
          borderRadius: 12,
          padding: icon ? '12px 14px 12px 40px' : '12px 14px',
          fontSize: 13,
          color: '#111827',
          outline: 'none',
          boxSizing: 'border-box',
        }}
      />
    </div>
  );
}

export function WireButton({
  children,
  variant = 'primary',
  onClick,
  fullWidth = true,
  small = false,
  style = {},
}: {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  onClick?: () => void;
  fullWidth?: boolean;
  small?: boolean;
  style?: React.CSSProperties;
}) {
  const variantStyles: Record<string, React.CSSProperties> = {
    primary: { background: ACCENT, color: 'white' },
    secondary: { background: '#F3F4F6', color: '#374151', border: '1px solid #E5E7EB' },
    ghost: { background: ACCENT_LIGHT, color: ACCENT },
    danger: { background: DANGER, color: 'white' },
  };
  return (
    <button
      onClick={onClick}
      style={{
        ...variantStyles[variant],
        width: fullWidth ? '100%' : 'auto',
        padding: small ? '7px 14px' : '13px 20px',
        borderRadius: 12,
        fontSize: small ? 12 : 14,
        fontWeight: 600,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        cursor: 'pointer',
        border: 'none',
        ...style,
      }}
    >
      {children}
    </button>
  );
}

export function ScreenHeader({
  title,
  subtitle,
  onBack,
  right,
}: {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  right?: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 16px',
        background: 'white',
        borderBottom: '1px solid #F3F4F6',
        flexShrink: 0,
      }}
    >
      <div style={{ width: 32, display: 'flex', alignItems: 'center' }}>
        {onBack && (
          <button
            onClick={onBack}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex' }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2.5" strokeLinecap="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
        )}
      </div>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: '#111827' }}>{title}</div>
        {subtitle && <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 1 }}>{subtitle}</div>}
      </div>
      <div style={{ width: 32, display: 'flex', justifyContent: 'flex-end' }}>{right}</div>
    </div>
  );
}

export function WireCard({
  children,
  onClick,
  style = {},
}: {
  children: React.ReactNode;
  onClick?: () => void;
  style?: React.CSSProperties;
}) {
  return (
    <div
      onClick={onClick}
      style={{
        background: 'white',
        borderRadius: 16,
        border: '1px solid #F0F1F3',
        boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
        cursor: onClick ? 'pointer' : 'default',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function TextLines({ count = 3, widths }: { count?: number; widths?: string[] }) {
  const defaultWidths = ['100%', '90%', '75%', '85%', '60%'];
  const w = widths || defaultWidths.slice(0, count);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {w.map((width, i) => (
        <div key={i} style={{ height: 8, background: '#E5E7EB', borderRadius: 4, width }} />
      ))}
    </div>
  );
}

export function StatusBar() {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '10px 22px 6px',
        background: 'white',
        flexShrink: 0,
      }}
    >
      <span style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>9:41</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
        <div style={{ display: 'flex', gap: 2, alignItems: 'flex-end' }}>
          {[4, 6, 8, 10].map((h, i) => (
            <div key={i} style={{ width: 3, height: h, background: '#111827', borderRadius: 1, opacity: i < 3 ? 1 : 0.3 }} />
          ))}
        </div>
        <svg width="14" height="10" viewBox="0 0 14 10">
          <path d="M7 2C9 2 10.8 2.8 12 4.1L13.5 2.5C11.9 0.9 9.6 0 7 0S2.1 0.9 0.5 2.5L2 4.1C3.2 2.8 5 2 7 2z" fill="#111827" opacity="0.4"/>
          <path d="M7 4.5C8.4 4.5 9.6 5.1 10.4 6L12 4.4C10.8 3.2 9 2.5 7 2.5S3.2 3.2 2 4.4L3.6 6C4.4 5.1 5.6 4.5 7 4.5z" fill="#111827" opacity="0.7"/>
          <circle cx="7" cy="8.5" r="1.8" fill="#111827"/>
        </svg>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ width: 22, height: 11, border: '1.5px solid #374151', borderRadius: 3, padding: '1.5px', display: 'flex', alignItems: 'center' }}>
            <div style={{ width: '80%', height: '100%', background: '#374151', borderRadius: 1.5 }} />
          </div>
        </div>
      </div>
    </div>
  );
}
