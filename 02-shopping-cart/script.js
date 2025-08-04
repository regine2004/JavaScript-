const cart = [
  { name: "Pen", price: 20, quantity: 3 },
  { name: "Notebook", price: 50, quantity: 2 },
  { name: "Pencil", price: 10, quantity: 5 }
];

const pesoFmt = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  minimumFractionDigits: 0
});

const cartWithItemTotals = cart.map(item => ({
  ...item,
  total: item.price * item.quantity
}));

cartWithItemTotals.forEach(
  ({ name, price, quantity, total }) =>
    console.log(
      `${name}: ${quantity} × ${pesoFmt.format(price)} = ${pesoFmt.format(total)}`
    )
);

const descriptions = cart.map(
  ({ name, price }) => `${name} - ${pesoFmt.format(price)}`
);
console.log("Descriptions:", descriptions);

const totalCartValue = cartWithItemTotals.reduce(
  (sum, { total }) => sum + total,
  0
);
console.log("Total cart value:", pesoFmt.format(totalCartValue));

