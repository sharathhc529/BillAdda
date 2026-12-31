import { TrashIcon } from './Icons.jsx';

// One saved food order, laid out like a bill: heading, a line per item, then the total.
export default function SavedOrder({ order, labels }) {
  return (
    <article className="order">
      <header className="order-head">
        <div className="order-title">
          <h3>{order.name}</h3>
          <span>{order.meta}</span>
        </div>
        <button type="button" className="order-edit" aria-label={order.editLabel} onClick={order.edit}>
          {labels.edit}
        </button>
        <button type="button" className="delete-button" aria-label={order.removeLabel} onClick={order.remove}>
          <TrashIcon size="18" />
        </button>
      </header>
      <ul className="order-items">
        {order.lines.map((line) => (
          <li key={line.id}>
            <span className="order-qty">{line.qty}×</span>
            <span className="order-name">{line.name}</span>
            <span className="order-price">{line.amount}</span>
          </li>
        ))}
      </ul>
      <footer className="order-total">
        <span>
          {labels.total}
          {order.priceNote && <small>{order.priceNote}</small>}
        </span>
        <strong className={order.priced ? '' : 'is-empty'}>{order.total}</strong>
      </footer>
    </article>
  );
}
