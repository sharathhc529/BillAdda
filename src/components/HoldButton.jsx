// Active only while pressed, by touch, mouse, or the Space or Enter key.
export default function HoldButton({ active, onHold, onRelease, children }) {
  const isHoldKey = (ev) => ev.key === ' ' || ev.key === 'Enter';
  return (
    <button
      type="button"
      className="mic-button hold-button"
      aria-pressed={active}
      onPointerDown={(ev) => {
        if (ev.button !== 0) return;
        ev.currentTarget.setPointerCapture(ev.pointerId); // still counts as held if the finger slides off
        onHold();
      }}
      onPointerUp={onRelease}
      onPointerCancel={onRelease}
      onKeyDown={(ev) => {
        if (!isHoldKey(ev)) return;
        ev.preventDefault();
        if (!ev.repeat) onHold();
      }}
      onKeyUp={(ev) => isHoldKey(ev) && onRelease()}
      onBlur={onRelease}
      onContextMenu={(ev) => ev.preventDefault()}
    >
      {children}
    </button>
  );
}
