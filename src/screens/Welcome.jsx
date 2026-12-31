import { GlobeIcon } from '../components/Icons.jsx';

export default function Welcome({ v }) {
  return (
    <div style={{ position: 'absolute', inset: '0', display: 'flex', flexDirection: 'column', padding: '0 24px', background: '#FFFFFF' }}>
      <button
        type="button"
        onClick={v.goLanguages}
        style={{
          alignSelf: 'flex-end',
          marginTop: '16px',
          height: '44px',
          padding: '0 14px',
          borderRadius: '22px',
          border: '1px solid #D1D5DB',
          background: '#FFFFFF',
          color: '#111827',
          fontSize: '14px',
          fontWeight: '600',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <GlobeIcon size="20"></GlobeIcon>
        {v.langName}
      </button>
      <div style={{ flex: '1', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '28px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
            <rect width="56" height="56" rx="16" fill="#0F766E"></rect>
            <circle cx="23" cy="28" r="10" fill="none" stroke="#FFFFFF" strokeWidth="3"></circle>
            <circle cx="33" cy="28" r="10" fill="none" stroke="#99F6E4" strokeWidth="3"></circle>
          </svg>
          <h1 style={{ margin: '0', fontSize: '30px', fontWeight: '700', letterSpacing: '-0.02em' }}>BillAdda</h1>
          <p style={{ margin: '0', fontSize: '16px', lineHeight: '1.5', color: '#4B5563' }}>{v.t.splitGroupExpensesAndShareThe}</p>
        </div>
        <button
          type="button"
          onClick={v.start}
          style={{
            height: '50px',
            borderRadius: '12px',
            border: '0',
            background: '#0F766E',
            color: '#FFFFFF',
            fontSize: '15px',
            fontWeight: '600',
          }}
        >
          {v.t.getStarted}
        </button>
      </div>
      <p style={{ margin: '0 0 28px', fontSize: '13px', lineHeight: '1.5', color: '#6B7280', textAlign: 'center' }}>{v.t.noAccount}</p>
    </div>
  );
}
