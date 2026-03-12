import { useState } from "react";

export default function StuffForm({AddItem}) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');

  function handleSubmit(e) {
      e.preventDefault();

      const item = {
        name: name,
        price: price
      };  
      AddItem(item);
    }

  return (
    <form className="stuff-form" onSubmit={handleSubmit}>
      <p>Stuff name</p>
      <input type="search" placeholder="Banana" onChange={(e) => {
        setName(e.target.value);
      }}/>

      <p>Stuff price</p>
      <input type="search" placeholder="15" onChange={(e) => {
        setPrice(e.target.value);
      }} />
      <button type="submit" >Add Stuff</button>
    </form>
  );
}
