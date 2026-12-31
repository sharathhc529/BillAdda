// Flips between the default and the second language chosen in Profile.
export default function LangSwitch({ v }) {
  return (
    <div style={{ flexShrink: '0', display: 'flex', padding: '2px', borderRadius: '12px', background: '#E5E7EB' }}>
      {v.langPair.map((lp, index) => (
        <button
          key={index}
          type="button"
          aria-label={lp.aria}
          aria-pressed={lp.pressed}
          onClick={lp.pick}
          style={{
            width: '44px',
            height: '44px',
            padding: '0',
            border: '0',
            borderRadius: '10px',
            fontSize: '15px',
            fontWeight: '700',
            background: lp.bg,
            color: lp.fg,
          }}
        >
          {lp.label}
        </button>
      ))}
    </div>
  );
}
