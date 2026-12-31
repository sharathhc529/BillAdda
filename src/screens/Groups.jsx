import { SavedIcon, PlusIcon } from '../components/Icons.jsx';
import LangSwitch from '../components/LangSwitch.jsx';

export default function Groups({ v }) {
  return (
    <div style={{ position: 'absolute', inset: '0', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px 16px 12px', background: '#FFFFFF' }}>
        <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <h1 style={{ margin: '0', fontSize: '22px', fontWeight: '700' }}>{v.t.groups}</h1>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#4B5563' }}>
            <SavedIcon size="14"></SavedIcon>
            {v.t.savedOnThisDevice}
          </span>
        </div>
        <LangSwitch v={v}></LangSwitch>
        <button
          type="button"
          aria-label={v.t.profileAndSavedLists}
          onClick={v.goSettings}
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '22px',
            border: '1px solid #E5E7EB',
            background: '#F9FAFB',
            color: '#374151',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <circle cx="12" cy="8" r="4"></circle>
            <path d="M4 21c0-4 4-6 8-6s8 2 8 6"></path>
          </svg>
        </button>
      </div>
      <div
        style={{
          display: 'flex',
          gap: '8px',
          padding: '4px 16px 12px',
          background: '#FFFFFF',
          borderBottom: '1px solid #E5E7EB',
          overflowX: 'auto',
        }}
      >
        {v.filters.map((f, index) => (
          <button
            key={index}
            type="button"
            aria-pressed={f.pressed}
            onClick={f.pick}
            style={{
              height: '36px',
              padding: '0 14px',
              borderRadius: '18px',
              fontSize: '13px',
              fontWeight: '600',
              whiteSpace: 'nowrap',
              border: `1px solid ${f.bd}`,
              background: f.bg,
              color: f.fg,
            }}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div style={{ flex: '1', overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {v.groupRows.map((g, index) => (
          <button
            key={index}
            type="button"
            onClick={g.open}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              width: '100%',
              padding: '14px',
              background: '#FFFFFF',
              border: '1px solid #E5E7EB',
              borderRadius: '14px',
              textAlign: 'left',
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: '44px',
                height: '44px',
                flexShrink: '0',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '700',
                fontSize: '17px',
                background: g.bg,
                color: g.fg,
              }}
            >
              {g.initial}
            </span>
            <span style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '16px', fontWeight: '600', color: '#111827' }}>{g.name}</span>
                <span
                  style={{ fontSize: '11px', fontWeight: '600', padding: '2px 8px', borderRadius: '999px', background: g.bg, color: g.fg }}
                >
                  {g.typeLabel}
                </span>
              </span>
              <span style={{ fontSize: '13px', color: '#4B5563' }}>{g.meta}</span>
            </span>
            <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '2px' }}>
              <span style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>{g.total}</span>
              <span style={{ fontSize: '11px', color: '#6B7280' }}>{v.t.spent}</span>
            </span>
          </button>
        ))}
        {v.noGroups && (
          <>
            <p style={{ margin: '24px 0', textAlign: 'center', fontSize: '14px', color: '#4B5563' }}>{v.t.noGroupsHereYet}</p>
          </>
        )}
      </div>
      <div style={{ padding: '12px 16px 20px', background: '#FFFFFF', borderTop: '1px solid #E5E7EB' }}>
        <button
          type="button"
          onClick={v.goCreate}
          style={{
            width: '100%',
            height: '50px',
            borderRadius: '12px',
            border: '0',
            background: '#0F766E',
            color: '#FFFFFF',
            fontSize: '15px',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
          }}
        >
          <PlusIcon size="20"></PlusIcon>
          {v.t.createGroup}
        </button>
      </div>
    </div>
  );
}
