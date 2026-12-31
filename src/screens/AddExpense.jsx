import { BackIcon, MinusIcon, PlusIcon } from '../components/Icons.jsx';
import LangSwitch from '../components/LangSwitch.jsx';

export default function AddExpense({ v }) {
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
          {v.addTitle} · {v.gName}
        </h1>
        <LangSwitch v={v}></LangSwitch>
      </div>
      <div style={{ flex: '1', overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label htmlFor="amt" style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>
            {v.t.amount}
          </label>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              height: '60px',
              padding: '0 14px',
              border: '1px solid #D1D5DB',
              borderRadius: '12px',
              background: '#FFFFFF',
            }}
          >
            <span style={{ fontSize: '26px', fontWeight: '600', color: '#6B7280' }}>₹</span>
            <input
              id="amt"
              type="text"
              inputMode="decimal"
              placeholder="0"
              value={v.aAmount}
              onChange={v.onAmount}
              style={{ flex: '1', minWidth: '0', border: '0', fontSize: '26px', fontWeight: '600', background: 'transparent' }}
            />
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label htmlFor="desc" style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>
            {v.t.whatWasItFor}
          </label>
          <input
            id="desc"
            type="text"
            placeholder={v.t.eGDinnerCabTickets}
            value={v.aDesc}
            onChange={v.onDesc}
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
          <label htmlFor="item" style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>
            {v.t.foodOrderedOptional}
          </label>
          <div
            style={{ display: 'flex', flexDirection: 'column', background: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: '12px' }}
          >
            {v.itemRows.map((it, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '6px 8px 6px 12px',
                  borderBottom: '1px solid #F3F4F6',
                }}
              >
                <span style={{ flex: '1', minWidth: '0', fontSize: '14px', fontWeight: '500' }}>{it.name}</span>
                <button
                  type="button"
                  aria-label={it.decLabel}
                  onClick={it.dec}
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '10px',
                    border: '1.5px solid #0F766E',
                    background: '#FFFFFF',
                    color: '#0F766E',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <MinusIcon size="18"></MinusIcon>
                </button>
                <span aria-live="polite" style={{ minWidth: '24px', textAlign: 'center', fontSize: '15px', fontWeight: '600' }}>
                  {it.qty}
                </span>
                <button
                  type="button"
                  aria-label={it.incLabel}
                  onClick={it.inc}
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '10px',
                    border: '0',
                    background: '#0F766E',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <PlusIcon size="18"></PlusIcon>
                </button>
              </div>
            ))}
            <div style={{ display: 'flex', gap: '8px', padding: '12px' }}>
              <input
                id="item"
                type="text"
                placeholder={v.t.eGChickenBiryani}
                value={v.aItemName}
                onChange={v.onItemName}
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
                onClick={v.addItem}
                disabled={v.cantAddItem}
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
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>{v.t.paidBy}</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {v.payerOptions.map((p, index) => (
              <button
                key={index}
                type="button"
                aria-pressed={p.pressed}
                onClick={p.pick}
                style={{
                  height: '38px',
                  padding: '0 14px',
                  borderRadius: '19px',
                  fontSize: '13px',
                  fontWeight: '600',
                  border: `1.5px solid ${p.bd}`,
                  background: p.bg,
                  color: p.fg,
                }}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>{v.t.splitBetween}</span>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '0',
              padding: '4px',
              borderRadius: '12px',
              background: '#E5E7EB',
            }}
          >
            {v.modeOptions.map((o, index) => (
              <button
                key={index}
                type="button"
                aria-pressed={o.pressed}
                onClick={o.pick}
                style={{
                  height: '40px',
                  border: '0',
                  borderRadius: '9px',
                  fontSize: '13px',
                  fontWeight: '600',
                  background: o.bg,
                  color: o.fg,
                }}
              >
                {o.label}
              </button>
            ))}
          </div>
          <div
            style={{ display: 'flex', flexDirection: 'column', background: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: '12px' }}
          >
            {v.splitRows.map((s, index) => (
              <label
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  minHeight: '48px',
                  padding: '0 12px',
                  borderBottom: '1px solid #F3F4F6',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={s.checked}
                  onChange={s.toggle}
                  style={{ width: '20px', height: '20px', accentColor: '#0F766E' }}
                />
                <span style={{ flex: '1', fontSize: '14px', fontWeight: '500', color: s.nameColor }}>{s.name}</span>
                <span style={{ fontSize: '14px', fontWeight: '600', color: s.nameColor }}>{s.share}</span>
              </label>
            ))}
          </div>
          <span style={{ fontSize: '13px', color: '#4B5563' }}>{v.splitSummary}</span>
        </div>
      </div>
      <div style={{ padding: '12px 16px 20px', background: '#FFFFFF', borderTop: '1px solid #E5E7EB' }}>
        <button
          type="button"
          onClick={v.saveExpense}
          disabled={v.cantSave}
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
          {v.saveLabel}
        </button>
      </div>
    </div>
  );
}
