import { Link, Route, Routes, useParams } from "react-router-dom";

const products = [
  { id: "101", name: "Laptop", price: 55000 },
  { id: "102", name: "Keyboard", price: 1500 },
  { id: "103", name: "Mouse", price: 700 }
];

function ProductDetails() {
  const { productId } = useParams();
  const product = products.find(item => item.id === productId);
  if (!product) return <p>Product not found.</p>;
  return <p>{product.name} | Product ID: {product.id} | Price: ₹{product.price}</p>;
}

export default function DynamicRoutes() {
  return (
    <section>
      <h2>Router 06 - Dynamic Routes and URL Parameters</h2>
      <p>Select a product:</p>
      {products.map(product => (
        <p key={product.id}><Link to={`/products/${product.id}`}>{product.name}</Link></p>
      ))}
      <Routes>
        <Route path="/products/:productId" element={<ProductDetails />} />
      </Routes>
    </section>
  );
}
