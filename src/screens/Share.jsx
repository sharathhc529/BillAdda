import { BackIcon } from '../components/Icons.jsx';
import LangSwitch from '../components/LangSwitch.jsx';

export default function Share({ v }) {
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
          {v.t.share} · {v.gName}
        </h1>
        <LangSwitch v={v}></LangSwitch>
      </div>
      <div style={{ flex: '1', overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            padding: '4px',
            borderRadius: '12px',
            background: '#E5E7EB',
          }}
        >
          {v.shareTabs.map((v, index) => (
            <button
              key={index}
              type="button"
              aria-pressed={v.pressed}
              onClick={v.pick}
              style={{
                height: '40px',
                border: '0',
                borderRadius: '9px',
                fontSize: '13px',
                fontWeight: '600',
                background: v.bg,
                color: v.fg,
              }}
            >
              {v.label}
            </button>
          ))}
        </div>
        {v.showTable && (
          <>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                padding: '14px',
                background: '#FFFFFF',
                border: '1px solid #E5E7EB',
                borderRadius: '14px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontSize: '16px', fontWeight: '700' }}>{v.gName}</span>
                <span style={{ fontSize: '12px', color: '#6B7280' }}>{v.today}</span>
              </div>
              <table className="t">
                <thead>
                  <tr>
                    <th scope="col" style={{ width: '31%', textAlign: 'left', fontSize: '11px', color: '#4B5563', fontWeight: '600' }}>
                      {v.t.member}
                    </th>
                    <th scope="col" style={{ width: '22%', textAlign: 'right', fontSize: '11px', color: '#4B5563', fontWeight: '600' }}>
                      {v.t.spentCol}
                    </th>
                    <th scope="col" style={{ width: '22%', textAlign: 'right', fontSize: '11px', color: '#4B5563', fontWeight: '600' }}>
                      {v.t.theirShare}
                    </th>
                    <th scope="col" style={{ width: '25%', textAlign: 'right', fontSize: '11px', color: '#4B5563', fontWeight: '600' }}>
                      {v.t.balance}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {v.tableRows.map((row, index) => (
                    <tr key={index}>
                      <th scope="row" style={{ textAlign: 'left', fontWeight: '600' }}>
                        {row.name}
                      </th>
                      <td style={{ textAlign: 'right' }}>{row.spent}</td>
                      <td style={{ textAlign: 'right' }}>{row.share}</td>
                      <td style={{ textAlign: 'right', fontWeight: '600' }}>
                        <span style={{ color: row.color }}>{row.balance}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <th scope="row" style={{ textAlign: 'left', fontWeight: '700' }}>
                      {v.t.total}
                    </th>
                    <td style={{ textAlign: 'right', fontWeight: '700' }}>
                      <span>{v.gTotal}</span>
                    </td>
                    <td style={{ textAlign: 'right', fontWeight: '700' }}>
                      <span>{v.gTotal}</span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <br />
                    </td>
                  </tr>
                </tfoot>
              </table>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontSize: '12px', fontWeight: '600', color: '#374151' }}>{v.t.toSettle}</span>
                {v.transferRows.map((r, index) => (
                  <span key={index} style={{ fontSize: '13px', color: '#111827' }}>
                    {r.line} <strong>{r.amount}</strong>
                  </span>
                ))}
                {v.allSettled && (
                  <>
                    <span style={{ fontSize: '13px', color: '#0F766E' }}>{v.t.everyoneIsSettledUp}</span>
                  </>
                )}
              </div>
            </div>
          </>
        )}
        {v.showText && (
          <>
            <div
              style={{
                padding: '14px',
                background: '#FFFFFF',
                border: '1px solid #E5E7EB',
                borderRadius: '14px',
                fontSize: '14px',
                lineHeight: '1.55',
                whiteSpace: 'pre-wrap',
                color: '#111827',
              }}
            >
              {v.waText}
            </div>
          </>
        )}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button
            type="button"
            onClick={v.sendWhatsApp}
            style={{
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
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M21 12a8 8 0 01-11.8 7L4 20l1.2-4.6A8 8 0 1121 12z"></path>
            </svg>
            {v.t.sendOnWhatsapp}
          </button>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '10px' }}>
            <button
              type="button"
              onClick={v.downloadImage}
              style={{
                height: '48px',
                borderRadius: '12px',
                border: '1px solid #D1D5DB',
                background: '#FFFFFF',
                color: '#111827',
                fontSize: '14px',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M12 4v11M7 10l5 5 5-5M5 20h14"></path>
              </svg>
              {v.t.saveImage}
            </button>
            <button
              type="button"
              onClick={v.saveForLater}
              style={{
                height: '48px',
                borderRadius: '12px',
                border: '1px solid #D1D5DB',
                background: '#FFFFFF',
                color: '#111827',
                fontSize: '14px',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M6 4h12v17l-6-4-6 4z"></path>
              </svg>
              {v.t.keepForLater}
            </button>
          </div>
          <span style={{ fontSize: '12px', lineHeight: '1.5', color: '#6B7280', textAlign: 'center' }}>
            {v.t.keptListsAreInProfileReady}
          </span>
        </div>
      </div>
    </div>
  );
}
