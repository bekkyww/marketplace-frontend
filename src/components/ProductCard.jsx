function ProductCard({ product, cart, setCart }) {
  const addToCart = () => {
    setCart([...cart, product]); // добавляем товар в корзину
  };

  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "10px",
      margin: "10px",
      borderRadius: "5px",
      width: "200px"
    }}>
      <h3>{product.name}</h3>
      <p>Price: ${product.price}</p>
      <button onClick={addToCart}>Add to Cart</button>
    </div>
  );
}

export default ProductCard;
