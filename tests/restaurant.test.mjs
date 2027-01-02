/* The restaurant sandbox rules. */
import assert from 'node:assert/strict';
import test from 'node:test';
import { add, advance, cancel, place, report, restock, start, toggleBooking, total, booked } from '../app/lib/restaurant.ts';

test('the cart stops at the stock on hand', () => {
  const [, cafe] = start();
  assert.equal(add(cafe, {}, 'sandwich', 9).sandwich, 2);
  assert.equal(add(cafe, { sandwich: 1 }, 'sandwich', -5).sandwich, 0);
});

test('placing an order takes stock from that restaurant only', () => {
  const [yard, cafe] = start();
  const after = place(yard, { wrap: 2 }, 'T1');
  assert.equal(after.menu[0].stock, 6);
  assert.equal(after.orders[0].total, total(yard, { wrap: 2 }));
  assert.equal(cafe.menu[0].stock, 2);
  assert.equal(place(yard, {}, 'T1'), yard);
});

test('an order moves one step at a time and stops at served', () => {
  let house = place(start()[0], { dosa: 1 }, 'T1');
  for (const status of ['Preparing', 'Ready', 'Served', 'Served']) {
    house = advance(house, 1);
    assert.equal(house.orders[0].status, status);
  }
  assert.equal(report(house).served, 1);
  assert.equal(report(house).revenue, 140);
});

test('a table cannot be booked twice, and a booking can be cancelled', () => {
  const once = toggleBooking(start()[1], 'T1', '19:00');
  assert.ok(booked(once, 'T1', '19:00'));
  assert.equal(toggleBooking(once, 'T1', '19:00').bookings.length, 0);
});

test('restocking lifts a dish off the low list', () => {
  const cafe = start()[1];
  assert.deepEqual(report(cafe).low, ['Veg sandwich']);
  assert.deepEqual(report(restock(cafe, 'sandwich')).low, []);
});

test('cancelling a new order returns its stock, but not once cooking has started', () => {
  const placed = place(start()[0], { wrap: 3 }, 'T1');
  const back = cancel(placed, 1);
  assert.equal(back.menu[0].stock, 8);
  assert.equal(back.orders.length, 0);
  assert.equal(cancel(advance(placed, 1), 1).orders.length, 1);
});
