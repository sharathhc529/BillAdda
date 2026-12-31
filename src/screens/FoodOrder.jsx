import { BackIcon, MinusIcon, PlusIcon, TrashIcon } from '../components/Icons.jsx';
import LangSwitch from '../components/LangSwitch.jsx';

export default function FoodOrder({ v }) {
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
          aria-label={v.t.backToFoodOrders}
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
        <div style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column' }}>
          <h1 style={{ margin: '0', fontSize: '18px', fontWeight: '600' }}>{v.orderTitle}</h1>
          <span style={{ fontSize: '12px', color: '#4B5563' }}>{v.gName}</span>
        </div>
        <LangSwitch v={v}></LangSwitch>
      </div>
      <div style={{ flex: '1', overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label htmlFor="oname" style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>
            {v.t.orderNameOptional}
          </label>
          <input
            id="oname"
            type="text"
            placeholder={v.t.eGFridayLunch}
            value={v.oName}
            onChange={v.onOName}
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
          <label htmlFor="ofood" style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>
            {v.t.foodName}
          </label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              id="ofood"
              type="text"
              placeholder={v.t.eGMasalaDosa}
              value={v.oItemName}
              onChange={v.onOItemName}
              style={{
                flex: '1',
                minWidth: '0',
                height: '48px',
                padding: '0 14px',
                border: '1px solid #D1D5DB',
                borderRadius: '12px',
                fontSize: '15px',
                background: '#FFFFFF',
              }}
            />
            <button
              type="button"
              onClick={v.addOItem}
              disabled={v.cantAddOItem}
              style={{
                height: '48px',
                padding: '0 20px',
                borderRadius: '12px',
                border: '1.5px solid #0F766E',
                background: '#FFFFFF',
                color: '#0F766E',
                fontSize: '15px',
                fontWeight: '600',
              }}
            >
              {v.t.add}
            </button>
          </div>
          <button
            type="button"
            aria-pressed={v.oListening}
            onClick={v.toggleVoice}
            style={{
              height: '48px',
              borderRadius: '12px',
              border: `1.5px solid ${v.micBd}`,
              background: v.micBg,
              color: v.micFg,
              fontSize: '15px',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="9" y="3" width="6" height="11" rx="3"></rect>
              <path d="M5 11a7 7 0 0014 0M12 18v3"></path>
            </svg>
            {v.micLabel}
          </button>
          <span role="status" style={{ fontSize: '13px', lineHeight: '1.5', color: '#4B5563' }}>
            {v.voiceNote}
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <h2 style={{ margin: '0', fontSize: '13px', fontWeight: '600', color: '#374151' }}>{v.oCountLabel}</h2>
          {v.noOItems && (
            <>
              <p
                style={{
                  margin: '0',
                  padding: '20px',
                  textAlign: 'center',
                  fontSize: '14px',
                  color: '#4B5563',
                  background: '#FFFFFF',
                  border: '1px dashed #D1D5DB',
                  borderRadius: '12px',
                }}
              >
                {v.t.addAFoodNameToStart}
              </p>
            </>
          )}
          {v.oItemRows.map((oi) => (
            <div
              key={oi.id}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                padding: '12px',
                background: '#FFFFFF',
                border: '1px solid #E5E7EB',
                borderRadius: '12px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ flex: '1', minWidth: '0', overflowWrap: 'anywhere', fontSize: '15px', fontWeight: '600' }}>{oi.name}</span>
                <span style={{ fontSize: '15px', fontWeight: '600' }}>{oi.lineTotal}</span>
                <button type="button" className="delete-button" aria-label={oi.removeLabel} onClick={oi.remove}>
                  <TrashIcon size="18" />
                </button>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div
                  style={{
                    flex: '1',
                    minWidth: '0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    height: '44px',
                    padding: '0 12px',
                    border: '1px solid #D1D5DB',
                    borderRadius: '10px',
                  }}
                >
                  <span aria-hidden="true" style={{ fontSize: '15px', color: '#4B5563' }}>
                    ₹
                  </span>
                  <input
                    type="text"
                    inputMode="decimal"
                    aria-label={oi.priceLabel}
                    placeholder={v.t.priceEach}
                    value={oi.price}
                    onChange={oi.onPrice}
                    style={{
                      flex: '1',
                      minWidth: '0',
                      width: '100%',
                      height: '40px',
                      padding: '0',
                      border: '0',
                      background: 'transparent',
                      fontSize: '15px',
                    }}
                  />
                </div>
                <button
                  type="button"
                  aria-label={oi.decLabel}
                  onClick={oi.dec}
                  style={{
                    width: '44px',
                    height: '44px',
                    flexShrink: '0',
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
                <span aria-live="polite" style={{ minWidth: '28px', textAlign: 'center', fontSize: '16px', fontWeight: '600' }}>
                  {oi.qty}
                </span>
                <button
                  type="button"
                  aria-label={oi.incLabel}
                  onClick={oi.inc}
                  style={{
                    width: '44px',
                    height: '44px',
                    flexShrink: '0',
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
            </div>
          ))}
        </div>
        {v.canDeleteOrder && (
          <button type="button" className="delete-order" onClick={v.deleteOrder}>
            <TrashIcon size="18" />
            {v.t.deleteOrder}
          </button>
        )}
      </div>
      <div style={{ padding: '12px 16px 20px', background: '#FFFFFF', borderTop: '1px solid #E5E7EB' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '12px', marginBottom: '10px' }}>
          <span style={{ minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontSize: '15px', fontWeight: '600' }}>{v.t.total}</span>
            <span style={{ fontSize: '12px', color: '#4B5563' }}>{v.oPriceNote}</span>
          </span>
          <span aria-live="polite" style={{ fontSize: '22px', fontWeight: '700' }}>
            {v.oTotal}
          </span>
        </div>
        <button
          type="button"
          onClick={v.saveOrder}
          disabled={v.cantSaveOrder}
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
          {v.orderSaveLabel}
        </button>
      </div>
    </div>
  );
}
