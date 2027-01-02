'use client';
import { useState } from 'react';
import * as shop from '../../lib/restaurant';

const views = ['Order', 'Kitchen', 'Inventory', 'Reservations', 'Report'] as const;
const next = { New: 'Start preparing', Preparing: 'Mark ready', Ready: 'Mark served', Served: 'Done' };
const money = (value: number) => `₹${value.toLocaleString('en-IN')}`;

export default function RestoVynDemo() {
  const [houses, setHouses] = useState(shop.start);
  const [tenant, setTenant] = useState(0);
  const [view, setView] = useState<(typeof views)[number]>('Order');
  const [cart, setCart] = useState<shop.Cart>({});
  const [table, setTable] = useState(shop.tables[0]);
  const [declined, setDeclined] = useState(false);
  const [rtl, setRtl] = useState(false);
  const [message, setMessage] = useState('Add something from the menu to begin.');
  const house = houses[tenant];
  const figures = shop.report(house);
  const picked = shop.lines(house, cart);
  const update = (next: shop.House) => setHouses(houses.map((item, index) => index === tenant ? next : item));
  const open = house.orders.filter(order => order.status !== 'Served').length;

  function pay() {
    if (declined) { setMessage('Payment declined. The cart is kept and nothing reaches the kitchen.'); return; }
    update(shop.place(house, cart, table));
    setCart({});
    setMessage(`Order ${shop.place(house, cart, table).orders.at(-1)!.number} paid and sent to the kitchen. Stock at ${house.name} was reduced.`);
  }
  function reset() {
    setHouses(shop.start()); setTenant(0); setView('Order'); setCart({}); setTable(shop.tables[0]); setDeclined(false); setRtl(false); setMessage('Add something from the menu to begin.');
  }

  return <div className="demo" dir={rtl ? 'rtl' : 'ltr'}>
    <p className="demo-note" dir="ltr"><strong>Sandbox with invented data.</strong> Two made-up restaurants that show the ideas behind restaurant software. It is not the RESTOVYN product, interface or code.</p>
    <div className="demo-steps" role="group" aria-label="Restaurant">
      {houses.map((item, index) => <button key={item.name} type="button" aria-pressed={tenant === index} onClick={() => { setTenant(index); setCart({}); setMessage(`Now at ${item.name}. Its menu, stock and orders are its own.`); }}>{item.name}</button>)}
      <button type="button" aria-pressed={rtl} onClick={() => setRtl(!rtl)}>Right-to-left</button>
    </div>
    <div className="demo-steps demo-views" role="group" aria-label="Screen">{views.map(item => <button key={item} type="button" aria-pressed={view === item} onClick={() => setView(item)}>{item}{item === 'Kitchen' && open > 0 ? ` (${open})` : ''}</button>)}</div>

    {view === 'Order' && <>
      <ul className="demo-menu">{house.menu.map(item => <li key={item.id}>
        <span>{item.name}<small>{money(item.price)}, {item.stock} left</small></span>
        <button type="button" aria-label={`Remove one ${item.name}`} disabled={!cart[item.id]} onClick={() => setCart(shop.add(house, cart, item.id, -1))}>-</button>
        <b>{cart[item.id] ?? 0}</b>
        <button type="button" aria-label={`Add one ${item.name}`} disabled={(cart[item.id] ?? 0) >= item.stock} onClick={() => setCart(shop.add(house, cart, item.id, 1))}>+</button>
      </li>)}</ul>
      <p className="demo-total">{picked.length ? picked.map(line => `${line.count} × ${line.name}`).join(', ') : 'The cart is empty'} <strong>{money(shop.total(house, cart))}</strong></p>
      <div className="demo-steps" role="group" aria-label="Table">{shop.tables.map(item => <button key={item} type="button" aria-pressed={table === item} onClick={() => setTable(item)}>{item}</button>)}</div>
      <div className="demo-steps" role="group" aria-label="Payment result to simulate">{['Payment succeeds', 'Payment fails'].map((label, index) => <button key={label} type="button" aria-pressed={declined === Boolean(index)} onClick={() => setDeclined(Boolean(index))}>{label}</button>)}</div>
      <button type="button" className="button primary small" disabled={!picked.length} onClick={pay}>Pay and send to kitchen</button>
    </>}

    {view === 'Kitchen' && (house.orders.length ? <ul className="demo-tickets">{house.orders.map(order => <li key={order.number} data-status={order.status}>
      <p><strong>Order {order.number}</strong> {order.table} <span>{order.status}</span></p>
      <p>{order.lines.map(line => `${line.count} × ${line.name}`).join(', ')}</p>
      <button type="button" className="button secondary small" aria-label={`${next[order.status]}, order ${order.number}`} disabled={order.status === 'Served'} onClick={() => update(shop.advance(house, order.number))}>{next[order.status]}</button>
      {order.status === 'New' && <button type="button" className="demo-cancel" aria-label={`Cancel order ${order.number}`} onClick={() => { update(shop.cancel(house, order.number)); setMessage(`Order ${order.number} cancelled. Its stock went back.`); }}>Cancel</button>}
    </li>)}</ul> : <p className="demo-empty">No orders yet. Place one from the Order screen.</p>)}

    {view === 'Inventory' && <ul className="demo-menu">{house.menu.map(item => <li key={item.id} data-low={item.stock <= shop.LOW || undefined}>
      <span>{item.name}<small>{item.stock} left{item.stock <= shop.LOW ? ', running low' : ''}</small></span>
      <button type="button" className="demo-wide" aria-label={`Restock 10 ${item.name}`} onClick={() => update(shop.restock(house, item.id))}>Restock 10</button>
    </li>)}</ul>}

    {view === 'Reservations' && <table className="demo-grid"><caption>Choose a free slot to book it, or a booked one to cancel.</caption>
      <thead><tr><th scope="col">Table</th>{shop.times.map(time => <th key={time} scope="col">{time}</th>)}</tr></thead>
      <tbody>{shop.tables.map(item => <tr key={item}><th scope="row">{item}</th>{shop.times.map(time => {
        const taken = shop.booked(house, item, time);
        return <td key={time}><button type="button" aria-pressed={Boolean(taken)} aria-label={`${item} at ${time}`} onClick={() => update(shop.toggleBooking(house, item, time))}>{taken ? 'Booked' : 'Free'}</button></td>;
      })}</tr>)}</tbody></table>}

    {view === 'Report' && <dl className="demo-report">
      <div><dt>Orders</dt><dd>{figures.orders}</dd></div>
      <div><dt>Served</dt><dd>{figures.served}</dd></div>
      <div><dt>Sample revenue</dt><dd>{money(figures.revenue)}</dd></div>
      <div><dt>Bookings</dt><dd>{figures.bookings}</dd></div>
      <div><dt>Most ordered</dt><dd>{figures.top}</dd></div>
      <div><dt>Running low</dt><dd>{figures.low.join(', ') || 'Nothing'}</dd></div>
    </dl>}

    <p className="demo-result" role="status">{message}</p>
    <button type="button" className="demo-reset" onClick={reset}>Reset</button>
  </div>;
}
