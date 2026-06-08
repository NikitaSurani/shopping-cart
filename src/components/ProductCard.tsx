import type { Product } from "@/lib/api";

type Props = {
  product: Product;
  onAddToCart: (productId: string) => void;
};

export default function ProductCard({ product, onAddToCart }: Props) {
  return (
    <div style={{ background: "#fff", border: "1px solid #EEEDFE", borderRadius: "8px", overflow: "hidden" }}>
      <div style={{ height: "120px", background: "#EEEDFE", display: "flex", alignItems: "center", justifyContent: "center", color: "#534AB7", fontSize: "14px" }}>
        Product
      </div>
      <div style={{ padding: "14px" }}>
        <p style={{ fontSize: "14px", fontWeight: 500, color: "#26215C", margin: "0 0 2px" }}>{product.name}</p>
        <p style={{ fontSize: "12px", color: "#AFA9EC", margin: "0 0 6px" }}>{product.category?.name}</p>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px", gap: "8px" }}>
          <span style={{ fontSize: "18px", fontWeight: 600, color: "#7F77DD" }}>Rs. {product.price.toLocaleString()}</span>
          <span style={{ fontSize: "11px", color: product.stock > 0 ? "#3B6D11" : "#A32D2D", background: product.stock > 0 ? "#EAF3DE" : "#FCEBEB", padding: "2px 8px", borderRadius: "20px", whiteSpace: "nowrap" }}>
            {product.stock > 0 ? `Stock: ${product.stock}` : "Out of stock"}
          </span>
        </div>
        <button
          onClick={() => onAddToCart(product.id)}
          disabled={product.stock === 0}
          style={{ width: "100%", padding: "9px", background: product.stock > 0 ? "#EEEDFE" : "#F1EFE8", color: product.stock > 0 ? "#534AB7" : "#B4B2A9", border: "none", borderRadius: "8px", fontSize: "13px", fontWeight: 500, cursor: product.stock > 0 ? "pointer" : "not-allowed" }}
        >
          Add to cart
        </button>
      </div>
    </div>
  );
}
