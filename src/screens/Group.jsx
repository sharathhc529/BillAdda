import { BackIcon, TrashIcon, PlusIcon } from '../components/Icons.jsx';
import LangSwitch from '../components/LangSwitch.jsx';

export default function Group({ v }) {
  return (
    <div style={{ position: 'absolute', inset: '0', display: 'flex', flexDirection: 'column' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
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
        <div style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column' }}>
          <h1 style={{ margin: '0', fontSize: '18px', fontWeight: '600' }}>{v.gName}</h1>
          <span style={{ fontSize: '12px', color: '#4B5563' }}>
            {v.gTypeLabel} · {v.gMembersText}
          </span>
        </div>
        <LangSwitch v={v}></LangSwitch>
        <button
          type="button"
          onClick={v.goShare}
          style={{
            height: '40px',
            padding: '0 12px',
            borderRadius: '10px',
            border: '1px solid #D1D5DB',
            background: '#FFFFFF',
            color: '#111827',
            fontSize: '14px',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7M12 3v12M7 8l5-5 5 5"></path>
          </svg>
          {v.t.share}
        </button>
      </div>
      <div style={{ padding: '10px 16px', background: '#FFFFFF', borderBottom: '1px solid #E5E7EB' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            padding: '4px',
            borderRadius: '12px',
            background: '#E5E7EB',
          }}
        >
          {v.groupTabs.map((gt, index) => (
            <button
              key={index}
              type="button"
              aria-pressed={gt.pressed}
              onClick={gt.pick}
              style={{
                height: '44px',
                border: '0',
                borderRadius: '9px',
                fontSize: '14px',
                fontWeight: '600',
                background: gt.bg,
                color: gt.fg,
              }}
            >
              {gt.label}
            </button>
          ))}
        </div>
      </div>
      <div style={{ flex: '1', overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {v.tabExpenses && (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                  padding: '16px',
                  borderRadius: '14px',
                  background: '#0F766E',
                  color: '#FFFFFF',
                }}
              >
                <span style={{ fontSize: '13px', color: '#CCFBF1' }}>{v.t.totalSpent}</span>
                <span style={{ fontSize: '28px', fontWeight: '700', letterSpacing: '-0.02em' }}>{v.gTotal}</span>
                <span style={{ fontSize: '13px', color: '#CCFBF1' }}>{v.gSettleNote}</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <h2 style={{ margin: '0', fontSize: '14px', fontWeight: '600', color: '#374151' }}>{v.t.balances}</h2>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    background: '#FFFFFF',
                    border: '1px solid #E5E7EB',
                    borderRadius: '12px',
                  }}
                >
                  {v.balanceRows.map((b, index) => (
                    <div
                      key={index}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '10px 12px',
                        borderBottom: '1px solid #F3F4F6',
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '16px',
                          background: '#F3F4F6',
                          color: '#374151',
                          fontSize: '13px',
                          fontWeight: '700',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {b.initial}
                      </span>
                      <span style={{ flex: '1', fontSize: '14px', fontWeight: '500' }}>{b.name}</span>
                      <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                        <span style={{ fontSize: '11px', color: b.color }}>{b.label}</span>
                        <span style={{ fontSize: '14px', fontWeight: '600', color: b.color }}>{b.amount}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <h2 style={{ margin: '0', fontSize: '14px', fontWeight: '600', color: '#374151' }}>{v.t.expenses}</h2>
                {v.noExpenses && (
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
                      {v.t.noExpensesYetAddTheFirst}
                    </p>
                  </>
                )}
                {v.expenseRows.map((x, index) => (
                  <div
                    key={index}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '10px 4px 10px 12px',
                      background: '#FFFFFF',
                      border: '1px solid #E5E7EB',
                      borderRadius: '12px',
                    }}
                  >
                    <button
                      type="button"
                      onClick={x.edit}
                      aria-label={x.editLabel}
                      style={{
                        flex: '1',
                        minWidth: '0',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        minHeight: '44px',
                        padding: '0',
                        border: '0',
                        background: 'transparent',
                        textAlign: 'left',
                        color: 'inherit',
                        fontSize: 'inherit',
                      }}
                    >
                      <span
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          width: '34px',
                          fontSize: '11px',
                          color: '#6B7280',
                          lineHeight: '1.2',
                        }}
                      >
                        <span style={{ fontSize: '15px', fontWeight: '700', color: '#374151' }}>{x.day}</span>
                        {x.month}
                      </span>
                      <span style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        <span style={{ fontSize: '14px', fontWeight: '600', color: x.titleColor }}>{x.desc}</span>
                        <span style={{ fontSize: '12px', lineHeight: '1.4', color: '#4B5563' }}>{x.sub}</span>
                        {x.hasItems && (
                          <>
                            <span style={{ fontSize: '12px', lineHeight: '1.4', color: '#4B5563' }}>{x.itemsLine}</span>
                          </>
                        )}
                      </span>
                      <span style={{ fontSize: '14px', fontWeight: '600', color: x.titleColor }}>{x.amount}</span>
                    </button>
                    <button
                      type="button"
                      aria-label={x.removeLabel}
                      onClick={x.remove}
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
              <button
                type="button"
                onClick={v.deleteGroup}
                style={{ height: '44px', border: '0', background: 'transparent', color: '#C2410C', fontSize: '14px', fontWeight: '600' }}
              >
                {v.t.deleteGroup}
              </button>
            </div>
          </>
        )}
        {v.tabFood && (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <h2 style={{ margin: '0', fontSize: '14px', fontWeight: '600', color: '#374151' }}>{v.t.savedOrders}</h2>
              {v.noOrders && (
                <>
                  <p
                    style={{
                      margin: '0',
                      padding: '20px',
                      textAlign: 'center',
                      fontSize: '14px',
                      lineHeight: '1.5',
                      color: '#4B5563',
                      background: '#FFFFFF',
                      border: '1px dashed #D1D5DB',
                      borderRadius: '12px',
                    }}
                  >
                    {v.t.noFoodOrdersYetStartThe}
                  </p>
                </>
              )}
              {v.orderRows.map((od, index) => (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '10px 4px 10px 14px',
                    background: '#FFFFFF',
                    border: '1px solid #E5E7EB',
                    borderRadius: '12px',
                  }}
                >
                  <button
                    type="button"
                    onClick={od.edit}
                    aria-label={od.editLabel}
                    style={{
                      flex: '1',
                      minWidth: '0',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      minHeight: '44px',
                      padding: '0',
                      border: '0',
                      background: 'transparent',
                      textAlign: 'left',
                      color: 'inherit',
                      fontSize: 'inherit',
                    }}
                  >
                    <span style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                      <span style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>{od.name}</span>
                      <span style={{ fontSize: '12px', color: '#4B5563' }}>{od.meta}</span>
                      <span style={{ fontSize: '13px', lineHeight: '1.45', color: '#374151' }}>{od.itemsLine}</span>
                    </span>
                    <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                      <span style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>{od.total}</span>
                      <span style={{ fontSize: '13px', fontWeight: '600', color: '#0F766E' }}>{v.t.edit}</span>
                    </span>
                  </button>
                  <button
                    type="button"
                    aria-label={od.removeLabel}
                    onClick={od.remove}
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
                </div>
              ))}
            </div>
          </>
        )}
      </div>
      {v.tabFood && (
        <>
          <div style={{ padding: '12px 16px 20px', background: '#FFFFFF', borderTop: '1px solid #E5E7EB' }}>
            <button
              type="button"
              onClick={v.goOrder}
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
              {v.t.newFoodOrder}
            </button>
          </div>
        </>
      )}
      {v.tabExpenses && (
        <>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '10px',
              padding: '12px 16px 20px',
              background: '#FFFFFF',
              borderTop: '1px solid #E5E7EB',
            }}
          >
            <button
              type="button"
              onClick={v.goSettle}
              style={{
                height: '50px',
                borderRadius: '12px',
                border: '1.5px solid #0F766E',
                background: '#FFFFFF',
                color: '#0F766E',
                fontSize: '15px',
                fontWeight: '600',
              }}
            >
              {v.t.settleUp}
            </button>
            <button
              type="button"
              onClick={v.goAdd}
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
              {v.t.addExpense}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
