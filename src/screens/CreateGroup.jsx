import { BackIcon } from '../components/Icons.jsx';
import LangSwitch from '../components/LangSwitch.jsx';

export default function CreateGroup({ v }) {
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
        <h1 style={{ flex: '1', minWidth: '0', margin: '0', fontSize: '18px', fontWeight: '600' }}>{v.t.createGroup}</h1>
        <LangSwitch v={v}></LangSwitch>
      </div>
      <div style={{ flex: '1', overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label htmlFor="gname" style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>
            {v.t.groupName}
          </label>
          <input
            id="gname"
            type="text"
            placeholder={v.t.eGCoorgWeekend}
            value={v.cName}
            onChange={v.onCName}
            style={{
              height: '48px',
              padding: '0 14px',
              border: '1px solid #D1D5DB',
              borderRadius: '12px',
              fontSize: '15px',
              background: '#FFFFFF',
            }}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>{v.t.type}</span>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '8px' }}>
            {v.typeOptions.map((t, index) => (
              <button
                key={index}
                type="button"
                aria-pressed={t.pressed}
                onClick={t.pick}
                style={{
                  height: '44px',
                  borderRadius: '12px',
                  fontSize: '14px',
                  fontWeight: '600',
                  border: `1.5px solid ${t.bd}`,
                  background: t.bg,
                  color: t.fg,
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>{v.membersLabel}</span>
          <div
            style={{ display: 'flex', flexDirection: 'column', background: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: '12px' }}
          >
            {v.cMemberRows.map((m, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '8px 8px 8px 12px',
                  borderBottom: '1px solid #F3F4F6',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '16px',
                    background: '#CCFBF1',
                    color: '#115E59',
                    fontSize: '13px',
                    fontWeight: '700',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {m.initial}
                </span>
                <span style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '14px', fontWeight: '600' }}>{m.name}</span>
                  <span style={{ fontSize: '12px', color: '#6B7280' }}>{m.phone}</span>
                </span>
                {m.removable && (
                  <>
                    <button
                      type="button"
                      aria-label={m.removeLabel}
                      onClick={m.remove}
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
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M6 6l12 12M18 6L6 18"></path>
                      </svg>
                    </button>
                  </>
                )}
              </div>
            ))}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '12px' }}>
              <label htmlFor="mname" style={{ fontSize: '12px', fontWeight: '600', color: '#374151' }}>
                {v.t.addAMember}
              </label>
              <input
                id="mname"
                type="text"
                placeholder={v.t.name}
                value={v.mName}
                onChange={v.onMName}
                style={{ height: '44px', padding: '0 12px', border: '1px solid #D1D5DB', borderRadius: '10px', fontSize: '14px' }}
              />
              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  aria-label={v.t.phoneOptional}
                  type="tel"
                  placeholder={v.t.phoneOptional}
                  value={v.mPhone}
                  onChange={v.onMPhone}
                  style={{
                    flex: '1',
                    minWidth: '0',
                    height: '44px',
                    padding: '0 12px',
                    border: '1px solid #D1D5DB',
                    borderRadius: '10px',
                    fontSize: '14px',
                  }}
                />
                <button
                  type="button"
                  onClick={v.addMember}
                  disabled={v.cantAddMember}
                  style={{
                    height: '44px',
                    padding: '0 16px',
                    borderRadius: '10px',
                    border: '1.5px solid #0F766E',
                    background: '#FFFFFF',
                    color: '#0F766E',
                    fontSize: '14px',
                    fontWeight: '600',
                  }}
                >
                  {v.t.add}
                </button>
              </div>
            </div>
          </div>
          <span style={{ fontSize: '12px', lineHeight: '1.5', color: '#6B7280' }}>{v.t.membersDonTNeedTheApp}</span>
        </div>
      </div>
      <div style={{ padding: '12px 16px 20px', background: '#FFFFFF', borderTop: '1px solid #E5E7EB' }}>
        <button
          type="button"
          onClick={v.createGroup}
          disabled={v.cantCreate}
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
          {v.t.createGroup}
        </button>
      </div>
    </div>
  );
}
