import { BackIcon, SavedIcon, GlobeIcon, TrashIcon } from '../components/Icons.jsx';
import LangSwitch from '../components/LangSwitch.jsx';

export default function Profile({ v }) {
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
          aria-label={v.t.backToGroups}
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
        <h1 style={{ flex: '1', minWidth: '0', margin: '0', fontSize: '18px', fontWeight: '600' }}>{v.t.profile}</h1>
        <LangSwitch v={v}></LangSwitch>
      </div>
      <div style={{ flex: '1', overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            padding: '16px',
            background: '#FFFFFF',
            border: '1px solid #E5E7EB',
            borderRadius: '14px',
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: '52px',
              height: '52px',
              borderRadius: '26px',
              background: '#0F766E',
              color: '#FFFFFF',
              fontSize: '20px',
              fontWeight: '700',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {v.ownerInitial}
          </span>
          <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontSize: '16px', fontWeight: '600' }}>{v.t.youOwner}</span>
            <span style={{ fontSize: '13px', color: '#4B5563' }}>{v.t.noAccount}</span>
          </span>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '14px 16px',
            background: '#FFFFFF',
            border: '1px solid #E5E7EB',
            borderRadius: '14px',
          }}
        >
          <SavedIcon size="22"></SavedIcon>
          <span style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '14px', fontWeight: '600' }}>{v.t.savedOnThisDevice}</span>
            <span style={{ fontSize: '12px', color: '#4B5563' }}>{v.syncText}</span>
          </span>
        </div>
        <button
          type="button"
          onClick={v.goLanguages}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            width: '100%',
            minHeight: '56px',
            padding: '10px 16px',
            background: '#FFFFFF',
            border: '1px solid #E5E7EB',
            borderRadius: '14px',
            color: '#0F766E',
            textAlign: 'left',
          }}
        >
          <GlobeIcon size="20"></GlobeIcon>
          <span style={{ flex: '1', fontSize: '14px', fontWeight: '600', color: '#111827' }}>{v.t.language}</span>
          <span style={{ fontSize: '14px', color: '#4B5563' }}>{v.langName}</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" aria-hidden="true">
            <path d="M9 6l6 6-6 6"></path>
          </svg>
        </button>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <h2 style={{ margin: '0', fontSize: '14px', fontWeight: '600', color: '#374151' }}>{v.t.keptForLater}</h2>
          {v.noSaved && (
            <>
              <p
                style={{
                  margin: '0',
                  padding: '16px',
                  fontSize: '14px',
                  color: '#4B5563',
                  background: '#FFFFFF',
                  border: '1px dashed #D1D5DB',
                  borderRadius: '12px',
                }}
              >
                {v.t.nothingKeptYet}
              </p>
            </>
          )}
          {v.savedRows.map((k, index) => (
            <div
              key={index}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 4px 8px 14px',
                background: '#FFFFFF',
                border: '1px solid #E5E7EB',
                borderRadius: '12px',
              }}
            >
              <span style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '14px', fontWeight: '600' }}>{k.title}</span>
                <span style={{ fontSize: '12px', color: '#4B5563' }}>{k.meta}</span>
              </span>
              <button
                type="button"
                onClick={k.forward}
                style={{
                  height: '40px',
                  padding: '0 12px',
                  borderRadius: '10px',
                  border: '1.5px solid #0F766E',
                  background: '#FFFFFF',
                  color: '#0F766E',
                  fontSize: '13px',
                  fontWeight: '600',
                }}
              >
                {v.t.forward}
              </button>
              <button
                type="button"
                aria-label={k.removeLabel}
                onClick={k.remove}
                style={{
                  width: '40px',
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
            </div>
          ))}
        </div>
        {v.showInstall && (
          <>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                padding: '14px 16px',
                background: '#FFFFFF',
                border: '1px solid #E5E7EB',
                borderRadius: '14px',
              }}
            >
              <span style={{ fontSize: '14px', lineHeight: '1.5', color: '#374151' }}>{v.t.installHint}</span>
              {v.canInstall && (
                <button
                  type="button"
                  onClick={v.installApp}
                  style={{
                    height: '48px',
                    borderRadius: '12px',
                    border: '0',
                    background: '#0F766E',
                    color: '#FFFFFF',
                    fontSize: '15px',
                    fontWeight: '600',
                  }}
                >
                  {v.t.installApp}
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
