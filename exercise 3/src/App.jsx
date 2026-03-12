import React from "react";

import OrderCard from "./components/OrderCard";
import CheckoutButton from "./components/CheckoutButton";

const ORDERS = [
  {
    product: "Banana",
    price: 54.6,
    quantity: 3,
  },
  {
    product: "Computer",
    price: 100.5,
    quantity: 4,
  },
  {
    product: "Table",
    price: 1070,
    quantity: 3,
  },
];

export default function App() {
  const [orders, setOrders] = React.useState(ORDERS);

  
  const updateQuantity = (product, newQuantity) => {
    setOrders((prev) => prev.map((item) => item.product === product ? { ...item, quantity: newQuantity } : item)
    );
  };

  const total = orders.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      <header>
        <h1>Your orders</h1>
      </header>

      <div className="order-list">
        {orders.map((card) => (
          <OrderCard
            key={card.product}
            product={card.product}
            price={card.price}
            quantity={card.quantity}
            updateQuan={updateQuantity}
          />
        ))}
      </div>

      <CheckoutButton total={total} />
    </>
  );
}