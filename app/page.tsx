import ProductCard from "./components/ProductCard";

type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
};

async function getProducts(): Promise<Product[]> {
  const res = await fetch("https://fakestoreapi.com/products?limit=10", {
    cache: "no-store",
  });
  return res.json();
}

const ProductsPage = async () => {
  const products = await getProducts();

  return (
    <main style={{ padding: "32px 40px" }}>
      <h2 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "24px" }}>
        Our Products
      </h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {products.map((product: Product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
};

export default ProductsPage;