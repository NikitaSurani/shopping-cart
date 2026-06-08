export type Product = {
  id: string;
  name: string;
  price: number;
  stock: number;
  image?: string;
  description?: string;
  categoryId: string;
  category: Category;
};

export type Category = {
  id: string;
  name: string;
};

export type CartItem = {
  id: string;
  quantity: number;
  product: Product;
};

export type OrderStatus = "PENDING" | "SHIPPED" | "DELIVERED" | "CANCELLED";

export type Order = {
  id: string;
  user: { name: string };
  total: number;
  status: OrderStatus;
  createdAt: string;
  items: { product: { name: string }; quantity: number }[];
};

type Store = {
  products: Product[];
  categories: Category[];
  cart: CartItem[];
  orders: Order[];
  users: { id: string; name: string; email: string; password: string }[];
};

const STORE_KEY = "shop_erp_mock_store";

const categories: Category[] = [
  { id: "cat-electronics", name: "Electronics" },
  { id: "cat-accessories", name: "Accessories" },
  { id: "cat-home", name: "Home" },
];

const initialProducts: Product[] = [
  {
    id: "prod-laptop",
    name: "Laptop Pro 14",
    price: 78990,
    stock: 8,
    categoryId: "cat-electronics",
    category: categories[0],
    description: "Portable work laptop with a crisp display.",
  },
  {
    id: "prod-headphones",
    name: "Wireless Headphones",
    price: 5499,
    stock: 18,
    categoryId: "cat-accessories",
    category: categories[1],
    description: "Comfortable Bluetooth headphones.",
  },
  {
    id: "prod-speaker",
    name: "Smart Speaker",
    price: 3499,
    stock: 12,
    categoryId: "cat-home",
    category: categories[2],
    description: "Compact speaker for music and reminders.",
  },
  {
    id: "prod-keyboard",
    name: "Mechanical Keyboard",
    price: 4299,
    stock: 0,
    categoryId: "cat-accessories",
    category: categories[1],
    description: "Tactile keyboard for daily typing.",
  },
];

const initialStore: Store = {
  products: initialProducts,
  categories,
  cart: [
    { id: "cart-1", quantity: 1, product: initialProducts[0] },
    { id: "cart-2", quantity: 2, product: initialProducts[1] },
  ],
  orders: [
    {
      id: "ord-10001",
      user: { name: "Raj Patel" },
      total: 12999,
      status: "DELIVERED",
      createdAt: "2026-06-03T10:30:00.000Z",
      items: [{ product: { name: "Smart Speaker" }, quantity: 1 }],
    },
    {
      id: "ord-10002",
      user: { name: "Aarav Shah" },
      total: 78990,
      status: "SHIPPED",
      createdAt: "2026-06-06T15:45:00.000Z",
      items: [{ product: { name: "Laptop Pro 14" }, quantity: 1 }],
    },
  ],
  users: [{ id: "user-demo", name: "Demo User", email: "demo@example.com", password: "password" }],
};

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function loadStore(): Store {
  if (typeof window === "undefined") {
    return clone(initialStore);
  }

  const saved = window.localStorage.getItem(STORE_KEY);
  if (!saved) {
    window.localStorage.setItem(STORE_KEY, JSON.stringify(initialStore));
    return clone(initialStore);
  }

  try {
    return JSON.parse(saved) as Store;
  } catch {
    window.localStorage.setItem(STORE_KEY, JSON.stringify(initialStore));
    return clone(initialStore);
  }
}

function saveStore(store: Store) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORE_KEY, JSON.stringify(store));
  }
}

function makeId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function textValue(body: Record<string, unknown>, key: string) {
  const value = body[key];
  return typeof value === "string" ? value : "";
}

function numberValue(body: Record<string, unknown>, key: string, fallback = 0) {
  const value = body[key];
  if (typeof value === "number") {
    return value;
  }
  if (typeof value === "string") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
  }
  return fallback;
}

function dashboardStats(store: Store) {
  const revenue = store.orders
    .filter((order) => order.status !== "CANCELLED")
    .reduce((sum, order) => sum + order.total, 0);

  return {
    totalOrders: store.orders.length,
    revenue,
    totalProducts: store.products.length,
    totalUsers: store.users.length,
    recentOrders: store.orders.slice(0, 5),
  };
}

export async function getData<T = unknown>(endpoint: string): Promise<T> {
  const store = loadStore();

  switch (endpoint) {
    case "dashboard/stats":
      return dashboardStats(store) as T;
    case "products":
      return store.products as T;
    case "categories":
      return store.categories as T;
    case "cart":
      return store.cart as T;
    case "orders":
      return store.orders as T;
    default:
      throw new Error(`Mock endpoint not found: ${endpoint}`);
  }
}

export async function postData<T = unknown>(endpoint: string, body: Record<string, unknown>): Promise<T> {
  const store = loadStore();

  if (endpoint === "auth/login") {
    const user = store.users.find((item) => item.email === textValue(body, "email"));
    if (!user) {
      throw new Error("Invalid credentials");
    }

    return {
      access_token: "mock-access-token",
      user: { id: user.id, name: user.name, email: user.email },
    } as T;
  }

  if (endpoint === "auth/register") {
    if (store.users.some((user) => user.email === textValue(body, "email"))) {
      throw new Error("Email already exists");
    }

    store.users.push({
      id: makeId("user"),
      name: textValue(body, "name"),
      email: textValue(body, "email"),
      password: textValue(body, "password"),
    });
    saveStore(store);
    return { ok: true } as T;
  }

  if (endpoint === "cart") {
    const product = store.products.find((item) => item.id === textValue(body, "productId"));
    if (!product || product.stock < 1) {
      throw new Error("Product is unavailable");
    }

    const existing = store.cart.find((item) => item.product.id === product.id);
    if (existing) {
      existing.quantity += numberValue(body, "quantity", 1);
    } else {
      store.cart.push({ id: makeId("cart"), quantity: numberValue(body, "quantity", 1), product });
    }

    saveStore(store);
    return { ok: true } as T;
  }

  if (endpoint === "orders/checkout") {
    if (store.cart.length === 0) {
      throw new Error("Cart is empty");
    }

    const total = store.cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    store.orders.unshift({
      id: makeId("ord"),
      user: { name: "Demo User" },
      total,
      status: "PENDING",
      createdAt: new Date().toISOString(),
      items: store.cart.map((item) => ({ product: { name: item.product.name }, quantity: item.quantity })),
    });
    store.cart = [];
    saveStore(store);
    return { ok: true } as T;
  }

  if (endpoint === "products") {
    const category = store.categories.find((item) => item.id === textValue(body, "categoryId")) ?? store.categories[0];
    const product: Product = {
      id: makeId("prod"),
      name: textValue(body, "name"),
      price: numberValue(body, "price"),
      stock: numberValue(body, "stock"),
      description: textValue(body, "description"),
      categoryId: category.id,
      category,
    };

    store.products.unshift(product);
    saveStore(store);
    return product as T;
  }

  throw new Error(`Mock endpoint not found: ${endpoint}`);
}

export async function putData<T = unknown>(endpoint: string, body: Record<string, unknown>): Promise<T> {
  const store = loadStore();
  const [, id] = endpoint.split("/");

  if (endpoint.startsWith("cart/")) {
    store.cart = store.cart.map((item) =>
      item.id === id ? { ...item, quantity: numberValue(body, "quantity") } : item
    );
    saveStore(store);
    return { ok: true } as T;
  }

  throw new Error(`Mock endpoint not found: ${endpoint}`);
}

export async function deleteData<T = unknown>(endpoint: string): Promise<T> {
  const store = loadStore();
  const [, id] = endpoint.split("/");

  if (endpoint.startsWith("cart/")) {
    store.cart = store.cart.filter((item) => item.id !== id);
    saveStore(store);
    return { ok: true } as T;
  }

  throw new Error(`Mock endpoint not found: ${endpoint}`);
}
