import React from "react";

export default function OrderCard({ product, price, quantity, updateQuan }) {

  const handleAdd = () => { 
    updateQuan(product, quantity + 1);
  };

  const handleSub = () => { 
    if (quantity > 0) updateQuan(product, quantity - 1);
  };

  return (
    <div className="order">
      <div>
        <h4>{product}</h4>
        <small>{price}</small>
      </div>

      <div className="order-quantity">
        <div className={"order-button " + (quantity === 0 ? "disable" : "")}  onClick={handleSub}>-</div>
        <h4>{quantity}</h4>
        <div className="order-button" onClick={handleAdd}>+</div>
      </div>
    </div>
  );
}