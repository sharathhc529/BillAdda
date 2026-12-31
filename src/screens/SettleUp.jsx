import { BackIcon } from '../components/Icons.jsx';
import LangSwitch from '../components/LangSwitch.jsx';

export default function SettleUp({ v }) {
  return (
    <div style={{ position: 'absolute', inset: '0', display: 'flex', flexDirection: 'column' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          height: '60px',
          padding: '0 8px',
          background: '#FFFFFF',
          borderBottom: '1px solid #E5E7EB',
        }}
      >
        <button
          type="button"
          aria-label={v.t.back}
          onClick={v.back}
          style={{
            width: '44px',
            height: '44px',
            border: '0',
            background: 'transparent',
            color: '#111827',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <BackIcon size="22"></BackIcon>
        </button>
        <h1 style={{ flex: '1', minWidth: '0', margin: '0', fontSize: '18px', fontWeight: '600' }}>
          {v.t.settleUp} · {v.gName}
        </h1>
        <LangSwitch v={v}></LangSwitch>
      </div>
      <div style={{ flex: '1', overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <p style={{ margin: '0', fontSize: '14px', lineHeight: '1.5', color: '#4B5563' }}>{v.settleIntro}</p>
        {v.transferRows.map((r, index) => (
          <div
            key={index}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '10px 10px 10px 14px',
              background: '#FFFFFF',
              border: '1px solid #E5E7EB',
              borderRadius: '14px',
            }}
          >
            <div
              style={{ flex: '1', minWidth: '0', display: 'flex', alignItems: 'center', flexWrap: 'wrap', columnGap: '6px', rowGap: '2px' }}
            >
              <span style={{ fontSize: '15px', fontWeight: '600', color: '#C2410C' }}>{r.from}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" aria-label="→" role="img">
                <path d="M5 12h14M13 6l6 6-6 6"></path>
              </svg>
              <span style={{ fontSize: '15px', fontWeight: '600', color: '#0F766E' }}>{r.to}</span>
            </div>
            <span style={{ fontSize: '16px', fontWeight: '700', whiteSpace: 'nowrap' }}>{r.amount}</span>
            <button
              type="button"
              onClick={r.markPaid}
              style={{
                flexShrink: '0',
                height: '44px',
                padding: '0 10px',
                borderRadius: '10px',
                border: '1.5px solid #0F766E',
                background: '#FFFFFF',
                color: '#0F766E',
                fontSize: '13px',
                fontWeight: '600',
                whiteSpace: 'nowrap',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px',
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M5 12l5 5 9-10"></path>
              </svg>
              {v.t.paid}
            </button>
          </div>
        ))}
        {v.allSettled && (
          <>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '10px',
                padding: '32px 16px',
                background: '#FFFFFF',
                border: '1px solid #E5E7EB',
                borderRadius: '14px',
              }}
            >
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0F766E" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M7.5 12.5l3 3 6-6.5"></path>
              </svg>
              <span style={{ fontSize: '16px', fontWeight: '600' }}>{v.t.everyoneIsSettledUp}</span>
            </div>
          </>
        )}
      </div>
      <div style={{ padding: '12px 16px 20px', background: '#FFFFFF', borderTop: '1px solid #E5E7EB' }}>
        <button
          type="button"
          onClick={v.goShare}
          style={{
            width: '100%',
            height: '50px',
            borderRadius: '12px',
            border: '0',
            background: '#0F766E',
            color: '#FFFFFF',
            fontSize: '15px',
            fontWeight: '600',
          }}
        >
          {v.t.shareThisSummary}
        </button>
      </div>
    </div>
  );
}
