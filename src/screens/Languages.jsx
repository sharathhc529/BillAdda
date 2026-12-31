import { BackIcon, TrashIcon } from '../components/Icons.jsx';
import LangSwitch from '../components/LangSwitch.jsx';

export default function Languages({ v }) {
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
        <h1 style={{ flex: '1', minWidth: '0', margin: '0', fontSize: '18px', fontWeight: '600' }}>{v.t.language}</h1>
        <LangSwitch v={v}></LangSwitch>
      </div>
      <div style={{ flex: '1', overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <p style={{ margin: '0', fontSize: '14px', lineHeight: '1.5', color: '#4B5563' }}>{v.t.languageIntro}</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <h2 style={{ margin: '0', fontSize: '14px', fontWeight: '600', color: '#374151' }}>{v.t.defaultLanguage}</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {v.defOptions.map((df, index) => (
              <button
                key={index}
                type="button"
                aria-pressed={df.pressed}
                onClick={df.pick}
                style={{
                  height: '44px',
                  padding: '0 16px',
                  borderRadius: '22px',
                  fontSize: '14px',
                  fontWeight: '600',
                  border: `1.5px solid ${df.bd}`,
                  background: df.bg,
                  color: df.fg,
                }}
              >
                {df.label}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <h2 style={{ margin: '0', fontSize: '14px', fontWeight: '600', color: '#374151' }}>{v.t.secondLanguage}</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {v.secOptions.map((sl, index) => (
              <button
                key={index}
                type="button"
                aria-pressed={sl.pressed}
                onClick={sl.pick}
                style={{
                  height: '44px',
                  padding: '0 16px',
                  borderRadius: '22px',
                  fontSize: '14px',
                  fontWeight: '600',
                  border: `1.5px solid ${sl.bd}`,
                  background: sl.bg,
                  color: sl.fg,
                }}
              >
                {sl.label}
              </button>
            ))}
          </div>
        </div>
        <h2 style={{ margin: '8px 0 0', fontSize: '14px', fontWeight: '600', color: '#374151' }}>{v.t.allLanguages}</h2>
        {v.langRows.map((ln, index) => (
          <div
            key={index}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              minHeight: '48px',
              padding: '10px 10px 10px 14px',
              background: '#FFFFFF',
              border: `1.5px solid ${ln.bd}`,
              borderRadius: '14px',
            }}
          >
            <span style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <span lang={ln.code} style={{ fontSize: '16px', fontWeight: '600' }}>
                {ln.native}
              </span>
              <span role="status" style={{ fontSize: '12px', color: '#4B5563' }}>
                {ln.meta}
              </span>
            </span>
            {ln.canRemove && (
              <>
                <button
                  type="button"
                  aria-label={ln.removeLabel}
                  onClick={ln.remove}
                  style={{
                    width: '44px',
                    height: '44px',
                    border: '0',
                    background: 'transparent',
                    color: '#6B7280',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <TrashIcon size="18"></TrashIcon>
                </button>
              </>
            )}
            {ln.showAct && (
              <>
                <button
                  type="button"
                  aria-label={ln.actLabel}
                  onClick={ln.act}
                  style={{
                    flexShrink: '0',
                    height: '44px',
                    padding: '0 14px',
                    borderRadius: '10px',
                    border: '1.5px solid #0F766E',
                    background: ln.bg,
                    color: ln.fg,
                    fontSize: '14px',
                    fontWeight: '600',
                  }}
                >
                  {ln.actText}
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
