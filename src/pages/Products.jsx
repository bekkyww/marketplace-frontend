import ProductCard from "../components/ProductCard";

function Products({ cart, setCart }) {  // <-- обязательно принимаем props
  const products = [
    { id: 1, name: "Phone", price: 499 },
    { id: 2, name: "Laptop", price: 999 },
    { id: 3, name: "Headphones", price: 199 },
  ];

  return (
    <div>
      <h2>Product Catalog</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            cart={cart}        // <-- передаём cart
            setCart={setCart}  // <-- передаём setCart
          />
        ))}
      </div>
    </div>
  );
}

export default Products;
