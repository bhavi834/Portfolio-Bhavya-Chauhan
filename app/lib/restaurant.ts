/** Rules for the restaurant sandbox in the Engineering Lab. Invented data; not the RESTOVYN product. */
export type Dish = { id: string; name: string; price: number; stock: number };
export type Status = 'New' | 'Preparing' | 'Ready' | 'Served';
export type Order = { number: number; table: string; lines: { id: string; name: string; price: number; count: number }[]; total: number; status: Status };
export type Booking = { table: string; time: string; name: string };
export type House = { name: string; menu: Dish[]; orders: Order[]; bookings: Booking[] };
export type Cart = Record<string, number>;

export const tables = ['T1', 'T2', 'T3', 'T4'];
export const times = ['19:00', '20:00', '21:00'];
export const LOW = 3;
const flow: Status[] = ['New', 'Preparing', 'Ready', 'Served'];

const dish = (id: string, name: string, price: number, stock: number): Dish => ({ id, name, price, stock });
export const start = (): House[] => [
  { name: 'Spice Yard', menu: [dish('wrap', 'Paneer wrap', 180, 8), dish('dosa', 'Masala dosa', 140, 5), dish('coffee', 'Cold coffee', 120, 12)], orders: [], bookings: [{ table: 'T2', time: '20:00', name: 'Sample guest' }] },
  { name: 'Harbour Cafe', menu: [dish('sandwich', 'Veg sandwich', 160, 2), dish('soup', 'Tomato soup', 110, 9), dish('tea', 'Lemon tea', 70, 20)], orders: [], bookings: [] },
];

/** The cart can never hold more of a dish than is left. */
export function add(house: House, cart: Cart, id: string, by: number): Cart {
  const left = house.menu.find(item => item.id === id)?.stock ?? 0;
  return { ...cart, [id]: Math.min(Math.max((cart[id] ?? 0) + by, 0), left) };
}

export const lines = (house: House, cart: Cart) => house.menu.filter(item => cart[item.id]).map(item => ({ id: item.id, name: item.name, price: item.price, count: cart[item.id] }));
export const total = (house: House, cart: Cart) => lines(house, cart).reduce((sum, line) => sum + line.price * line.count, 0);

/** A paid order goes to the kitchen and comes out of stock. An empty cart changes nothing. */
export function place(house: House, cart: Cart, table: string): House {
  const picked = lines(house, cart);
  if (!picked.length) return house;
  return {
    ...house,
    menu: house.menu.map(item => ({ ...item, stock: item.stock - (cart[item.id] ?? 0) })),
    orders: [...house.orders, { number: Math.max(0, ...house.orders.map(order => order.number)) + 1, table, lines: picked, total: total(house, cart), status: 'New' }],
  };
}

export const advance = (house: House, number: number): House => ({
  ...house,
  orders: house.orders.map(order => order.number === number ? { ...order, status: flow[Math.min(flow.indexOf(order.status) + 1, flow.length - 1)] } : order),
});

/** Only an order the kitchen has not started can be cancelled, and its stock goes back. */
export function cancel(house: House, number: number): House {
  const order = house.orders.find(item => item.number === number);
  if (order?.status !== 'New') return house;
  return {
    ...house,
    menu: house.menu.map(item => ({ ...item, stock: item.stock + (order.lines.find(line => line.id === item.id)?.count ?? 0) })),
    orders: house.orders.filter(item => item !== order),
  };
}

export const restock = (house: House, id: string): House => ({ ...house, menu: house.menu.map(item => item.id === id ? { ...item, stock: item.stock + 10 } : item) });

export const booked = (house: House, table: string, time: string) => house.bookings.find(item => item.table === table && item.time === time);

/** Books a free slot, or frees a booked one, so a table is never taken twice. */
export const toggleBooking = (house: House, table: string, time: string): House => ({
  ...house,
  bookings: booked(house, table, time) ? house.bookings.filter(item => item !== booked(house, table, time)) : [...house.bookings, { table, time, name: 'Your booking' }],
});

export function report(house: House) {
  const sold = new Map<string, number>();
  for (const order of house.orders) for (const line of order.lines) sold.set(line.name, (sold.get(line.name) ?? 0) + line.count);
  const top = [...sold].sort((a, b) => b[1] - a[1])[0];
  return {
    orders: house.orders.length,
    served: house.orders.filter(order => order.status === 'Served').length,
    revenue: house.orders.reduce((sum, order) => sum + order.total, 0),
    top: top ? `${top[0]} (${top[1]})` : 'Nothing sold yet',
    bookings: house.bookings.length,
    low: house.menu.filter(item => item.stock <= LOW).map(item => item.name),
  };
}
