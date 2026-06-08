import type { CartItem as CartItemType } from "@/lib/api";

type Props = {
  item: CartItemType;
  onQuantityChange: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
};

export default function CartItem({ item, onQuantityChange, onRemove }: Props) {
  return (
    <div style={{ background: "#fff", border: "1px solid #EEEDFE", borderRadius: "8px", padding: "16px", display: "flex", gap: "16px", alignItems: "center" }}>
      <div style={{ width: "60px", height: "60px", background: "#EEEDFE", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", color: "#534AB7", fontSize: "12px", flexShrink: 0 }}>
        Item
      </div>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: "14px", fontWeight: 500, color: "#26215C", margin: "0 0 4px" }}>{item.product.name}</p>
        <p style={{ fontSize: "16px", fontWeight: 600, color: "#7F77DD", margin: "0 0 10px" }}>Rs. {item.product.price.toLocaleString()}</p>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <button onClick={() => onQuantityChange(item.id, item.quantity - 1)} style={{ width: "28px", height: "28px", border: "1px solid #CECBF6", borderRadius: "8px", background: "#EEEDFE", color: "#534AB7", cursor: "pointer" }}>-</button>
          <span style={{ fontSize: "14px", fontWeight: 500, color: "#26215C", minWidth: "20px", textAlign: "center" }}>{item.quantity}</span>
          <button onClick={() => onQuantityChange(item.id, item.quantity + 1)} style={{ width: "28px", height: "28px", border: "1px solid #CECBF6", borderRadius: "8px", background: "#EEEDFE", color: "#534AB7", cursor: "pointer" }}>+</button>
        </div>
      </div>
      <div style={{ textAlign: "right" }}>
        <p style={{ fontSize: "16px", fontWeight: 600, color: "#26215C", margin: "0 0 8px" }}>Rs. {(item.product.price * item.quantity).toLocaleString()}</p>
        <button onClick={() => onRemove(item.id)} style={{ border: "none", background: "none", color: "#E24B4A", fontSize: "12px", cursor: "pointer" }}>Remove</button>
      </div>
    </div>
  );
}
