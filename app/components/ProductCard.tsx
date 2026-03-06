import Image from "next/image";

type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
};

type Props = {
  product: Product;
};

const ProductCard = ({ product }: Props) => {
  return (
    <div style={{
      width: "200px",
      border: "1px solid #eee",
      borderRadius: "10px",
      padding: "16px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "12px",
      background: "#fafafa",
    }}>
      <Image
        src={product.image}
        alt={product.title}
        width={130}
        height={130}
        style={{ objectFit: "contain" }}
      />
      <div style={{
        fontSize: "13px",
        color: "#333",
        textAlign: "center",
        lineHeight: "1.5",
        minHeight: "48px",
      }}>
        {product.title}
      </div>
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        marginTop: "auto",
      }}>
        <span style={{ fontSize: "15px", fontWeight: 600, color: "#111" }}>
          ${product.price}
        </span>
        <button style={{
          background: "#111",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          padding: "7px 14px",
          fontSize: "12px",
          cursor: "pointer",
        }}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;