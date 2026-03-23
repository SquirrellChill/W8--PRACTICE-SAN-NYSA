import React from "react";
import OrderCard from "./components/OrderCard";
import CheckoutButton from "./components/CheckoutButton";

const ORDERS = [
  { product: "Banana", price: 54.6, quantity: 3 },
  { product: "Computer", price: 100.5, quantity: 4 },
  { product: "Table", price: 1070, quantity: 3 },
];

export default function App() {
  const [orders, setOrders] = React.useState(ORDERS);

  const handleQuantityChange = (product, newQuantity) => {
    if (newQuantity < 0) return; // prevent negative quantities
    setOrders((prev) =>
      prev.map((order) =>
        order.product === product ? { ...order, quantity: newQuantity } : order
      )
    );
  };

  const total = orders.reduce(
    (sum, order) => sum + order.price * order.quantity,
    0
  );

  return (
    <>
      <header>
        <h1>Your orders</h1>
      </header>

      <div className="order-list">
        {orders.map((order) => (
          <OrderCard
            key={order.product}
            product={order.product}
            price={order.price}
            quantity={order.quantity}
            onChange={handleQuantityChange}
          />
        ))}
      </div>

      <CheckoutButton total={total} />
    </>
  );
}
