
const { addItem, removeItem, getTotalItems } = require('../cart');

describe("Shopping-Cart",() =>
 {
  // Positive test case
  
  test("addItem adds a new item with correct quantity",() => {
    const cart = {};
    addItem(cart, "Ball",5);
    expect(cart.Ball).toBe(5);
  });

  test("removeItem removes existing item",() => {
    const cart = {Ball:2};
    removeItem(cart, "Ball");
    expect(cart.Ball).toBeUndefined();
  });

  test("getTotalItems returns total",() => {
    const cart = {CricketBall:3, Bat: 3,BasketBall:5};
    expect(getTotalItems(cart)).toBe(11);
  });

    // Negative test cases for additem,
 
  test("removeItem does nothing if item does not exist",() => {
    const cart = {Ball:2};
    removeItem(cart,"Bat");
    expect(cart.Ball).toBe(2);
  });

  test("getTotalItems returns 0 if the cart is empty",() => {
    const cart = {};
    expect(getTotalItems(cart)).toBe(0);
  });

  
  // Edgee cases 

  test("addItem with quantity 0 does not change cart", () => {
    const cart = {};
    addItem(cart,"Ball", 0);
    expect(cart.Ball).toBeUndefined();
  });

  test("removeItem on last item leaves cart empty", () => {
    const cart = {Ball:5};
    removeItem(cart,"Ball");
    expect(Object.keys(cart).length).toBe(0);
  });

  test("getTotalItems handles large quantities", () => {
    const cart = { Ball:259, Bat:500 };
    expect(getTotalItems(cart)).toBe(759);
  });

});
