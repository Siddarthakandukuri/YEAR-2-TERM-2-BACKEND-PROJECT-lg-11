
import React, { useEffect, useState } from "react";
import "./App.css";

const API_URL =
  "https://year-2-term-2-backend-project-lg-11.onrender.com/api";

const DEFAULT_FOODS = [
  { name: "Veg Burger", description: "Fresh vegetable burger with cheese", price: 60, stock: 20 },
  { name: "Chicken Burger", description: "Crispy chicken burger", price: 100, stock: 15 },
  { name: "Veg Pizza", description: "Cheesy vegetable pizza", price: 120, stock: 12 },
  { name: "Chicken Pizza", description: "Chicken pizza with extra cheese", price: 160, stock: 10 },
  { name: "French Fries", description: "Crispy golden french fries", price: 50, stock: 25 },
  { name: "Sandwich", description: "Grilled vegetable sandwich", price: 50, stock: 20 },
  { name: "Masala Dosa", description: "South Indian crispy masala dosa", price: 70, stock: 15 },
  { name: "Chicken Biryani", description: "Delicious spicy chicken biryani", price: 150, stock: 10 },
  { name: "Veg Fried Rice", description: "Vegetable fried rice", price: 90, stock: 15 },
  { name: "Cold Coffee", description: "Chilled creamy cold coffee", price: 60, stock: 20 },
  { name: "Paneer Biryani", description: "Aromatic basmati rice with soft paneer", price: 140, stock: 15 },
  { name: "Egg Biryani", description: "Spicy biryani served with boiled eggs", price: 120, stock: 15 },
  { name: "Chicken Fried Rice", description: "Fried rice with chicken and vegetables", price: 130, stock: 15 },
  { name: "Chicken Noodles", description: "Stir-fried noodles with chicken", price: 130, stock: 15 },
  { name: "Veg Hakka Noodles", description: "Chinese-style noodles with vegetables", price: 100, stock: 15 },
  { name: "Farmhouse Pizza", description: "Pizza topped with onion, capsicum and tomato", price: 180, stock: 10 },
  { name: "Peri Peri Fries", description: "Crispy fries with spicy peri peri seasoning", price: 80, stock: 15 },
  { name: "Chicken Momos", description: "Steamed dumplings filled with chicken", price: 100, stock: 15 },
  { name: "Veg Momos", description: "Steamed dumplings filled with vegetables", price: 80, stock: 15 },
  { name: "Chicken Shawarma", description: "Chicken wrapped in soft flatbread", price: 100, stock: 12 },
  { name: "Idli Sambar", description: "Soft idlis served with hot sambar", price: 40, stock: 20 },
  { name: "Poori Masala", description: "Fluffy pooris with potato curry", price: 60, stock: 15 },
  { name: "Chicken 65", description: "Spicy crispy fried chicken pieces", price: 140, stock: 12 },
  { name: "Paneer Butter Masala", description: "Paneer cubes in creamy tomato gravy", price: 130, stock: 10 },
  { name: "Chocolate Brownie", description: "Rich and soft chocolate brownie", price: 70, stock: 10 },
  { name: "Chocolate Milkshake", description: "Chilled creamy chocolate milkshake", price: 90, stock: 15 },
  { name: "Fresh Lime Soda", description: "Refreshing sweet and salted lime soda", price: 40, stock: 20 },
  { name: "Veg Pulao", description: "Fragrant basmati rice with mixed vegetables", price: 100, stock: 15 }
];

const FOOD_IMAGES = {
  "Veg Burger": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700",
  "Chicken Burger": "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=700",
  "Veg Pizza": "https://images.unsplash.com/photo-1513104890138-7c749659d591?w=700",
  "Chicken Pizza": "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=700",
  "French Fries": "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=700",
  "Sandwich": "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=700",
  "Masala Dosa": "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=700",
  "Chicken Biryani": "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=700",
  "Veg Fried Rice": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=700",
  "Cold Coffee": "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700",
  "Paneer Biryani": "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=700",
  "Egg Biryani": "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=700",
  "Chicken Fried Rice": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=700",
  "Chicken Noodles": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=700",
  "Veg Hakka Noodles": "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=700",
  "Farmhouse Pizza": "https://images.unsplash.com/photo-1513104890138-7c749659d591?w=700",
  "Peri Peri Fries": "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=700",
  "Chicken Momos": "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=700",
  "Veg Momos": "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=700",
  "Chicken Shawarma": "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=700",
  "Idli Sambar": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=700",
  "Poori Masala": "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700",
  "Chicken 65": "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700",
  "Paneer Butter Masala": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=700",
  "Chocolate Brownie": "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=700",
  "Chocolate Milkshake": "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=700",
  "Fresh Lime Soda": "https://images.unsplash.com/photo-1513558161293-cdaf765edfd47?w=700",
  "Veg Pulao": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=700"
};

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=700";

function App() {
  const [page, setPage] = useState("login");
  const [loginRole, setLoginRole] = useState("customer");

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(
    () => localStorage.getItem("token") || ""
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [items, setItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [cart, setCart] = useState({});
  const [activeTab, setActiveTab] = useState("menu");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const [foodName, setFoodName] = useState("");
  const [foodDescription, setFoodDescription] = useState("");
  const [foodPrice, setFoodPrice] = useState("");
  const [foodStock, setFoodStock] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [menuLoading, setMenuLoading] = useState(false);

  const isStaff = user?.role === "staff";

  async function api(endpoint, method = "GET", body = null) {
    const options = {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      }
    };

    if (body !== null) {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(`${API_URL}${endpoint}`, options);

    let data;
    try {
      data = await response.json();
    } catch {
      data = {};
    }

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong");
    }

    return data;
  }

  async function handleAuth(event) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const isLogin = page === "login";
      const endpoint = isLogin ? "/auth/login" : "/auth/register";

      const body = isLogin
        ? { email: email.trim(), password, role: loginRole }
        : { name: name.trim(), email: email.trim(), password };

      const data = await api(endpoint, "POST", body);

      if (isLogin) {
        if (!data.token || !data.user) {
          throw new Error("The server did not return a valid login session.");
        }

        if (data.user.role !== loginRole) {
          throw new Error("The selected account type does not match your account.");
        }

        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        setToken(data.token);
        setUser(data.user);
        setActiveTab("menu");
        setCart({});
        setMessage("");
      } else {
        setMessage("Registration successful! You can now sign in as a Customer.");
        setPage("login");
        setLoginRole("customer");
        setName("");
        setPassword("");
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setToken("");
    setUser(null);
    setItems([]);
    setOrders([]);
    setCart({});
    setPage("login");
    setLoginRole("customer");
    setActiveTab("menu");
    setMessage("");
    setPassword("");
  }

  // UPDATED DASHBOARD LOADING FUNCTION
  async function loadDashboard() {
    if (!token || !user) return;

    setMenuLoading(true);

    try {
      let foodData = await api("/items");

      if (!Array.isArray(foodData)) {
        throw new Error("Invalid menu data received from server.");
      }

      // Staff accounts automatically add missing default foods.
      if (user.role === "staff") {
        const existingNames = new Set(
          foodData
            .filter(item => item.name)
            .map(item => item.name.trim().toLowerCase())
        );

        for (const food of DEFAULT_FOODS) {
          const normalizedName = food.name.trim().toLowerCase();

          if (!existingNames.has(normalizedName)) {
            try {
              await api("/items", "POST", {
                name: food.name,
                description: food.description,
                price: food.price,
                stock: food.stock
              });

              existingNames.add(normalizedName);
            } catch (error) {
              console.error(
                `Could not add ${food.name}:`,
                error.message
              );
            }
          }
        }

        // Fetch the updated menu after adding missing items.
        foodData = await api("/items");
      }

      if (!Array.isArray(foodData)) {
        throw new Error("Could not read the updated menu.");
      }

      // Remove duplicate names from the displayed menu.
      const uniqueFoods = Array.from(
        new Map(
          foodData
            .filter(item => item && item.name)
            .map(item => [
              item.name.trim().toLowerCase(),
              item
            ])
        ).values()
      );

      setItems(uniqueFoods);

      const orderData = await api("/orders");
      setOrders(Array.isArray(orderData) ? orderData : []);

    } catch (error) {
      console.error("Dashboard loading error:", error);
      setMessage(`Could not load dashboard: ${error.message}`);
    } finally {
      setMenuLoading(false);
    }
  }

  useEffect(() => {
    if (token && user) {
      loadDashboard();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, user]);

  function addToCart(item) {
    const currentQuantity = cart[item._id] || 0;

    if (currentQuantity >= item.stock) {
      setMessage("You cannot add more than the available stock.");
      return;
    }

    setCart(previous => ({
      ...previous,
      [item._id]: (previous[item._id] || 0) + 1
    }));

    setMessage(`${item.name} added to your cart.`);
  }

  function changeQuantity(itemId, amount) {
    setCart(previous => {
      const nextQuantity = (previous[itemId] || 0) + amount;
      const selectedItem = items.find(item => item._id === itemId);

      if (selectedItem && nextQuantity > selectedItem.stock) {
        return previous;
      }

      if (nextQuantity <= 0) {
        const updated = { ...previous };
        delete updated[itemId];
        return updated;
      }

      return { ...previous, [itemId]: nextQuantity };
    });
  }

  const cartItems = items.filter(item => cart[item._id] > 0);

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * cart[item._id],
    0
  );

  const cartCount = Object.values(cart).reduce(
    (total, quantity) => total + quantity,
    0
  );

  const categories = [
    { name: "All", icon: "🍽️" },
    { name: "Burgers", icon: "🍔" },
    { name: "Pizzas", icon: "🍕" },
    { name: "Snacks", icon: "🍟" },
    { name: "Indian", icon: "🍛" },
    { name: "Drinks", icon: "🥤" }
  ];

  function getCategory(foodName) {
    const food = foodName.toLowerCase();

    if (food.includes("burger")) return "Burgers";
    if (food.includes("pizza")) return "Pizzas";

    if (
      food.includes("coffee") ||
      food.includes("milkshake") ||
      food.includes("soda")
    ) return "Drinks";

    if (
      food.includes("biryani") ||
      food.includes("rice") ||
      food.includes("dosa") ||
      food.includes("idli") ||
      food.includes("poori") ||
      food.includes("pulao") ||
      food.includes("paneer")
    ) return "Indian";

    return "Snacks";
  }

  const filteredItems = items.filter(item => {
    const matchesCategory =
      category === "All" || getCategory(item.name) === category;

    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  async function placeOrder() {
    if (cartItems.length === 0) {
      setMessage("Your cart is empty.");
      return;
    }

    setLoading(true);

    try {
      const orderItems = cartItems.map(item => ({
        itemId: item._id,
        quantity: cart[item._id]
      }));

      await api("/orders", "POST", { items: orderItems });

      setCart({});
      setMessage("Your order has been placed successfully!");
      setActiveTab("orders");
      await loadDashboard();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function addFood(event) {
    event.preventDefault();

    try {
      await api("/items", "POST", {
        name: foodName.trim(),
        description: foodDescription,
        price: Number(foodPrice),
        stock: Number(foodStock)
      });

      setFoodName("");
      setFoodDescription("");
      setFoodPrice("");
      setFoodStock("");

      setMessage("Food item added successfully!");
      await loadDashboard();
      setActiveTab("menu");
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function updateStock(item) {
    const newStock = prompt(
      `Enter new stock quantity for ${item.name}:`
    );

    if (newStock === null) return;

    if (!Number.isInteger(Number(newStock)) || Number(newStock) < 0) {
      setMessage("Please enter a valid stock quantity.");
      return;
    }

    try {
      await api(`/items/${item._id}`, "PUT", {
        stock: Number(newStock)
      });

      setMessage("Stock updated successfully.");
      await loadDashboard();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function deleteFood(itemId) {
    if (!window.confirm("Are you sure you want to delete this food item?")) {
      return;
    }

    try {
      await api(`/items/${itemId}`, "DELETE");
      setMessage("Food item deleted.");
      await loadDashboard();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function updateOrderStatus(orderId, status) {
    try {
      await api(`/orders/${orderId}/status`, "PATCH", { status });
      setMessage("Order status updated.");
      await loadDashboard();
    } catch (error) {
      setMessage(error.message);
    }
  }

  function foodImage(item) {
    return FOOD_IMAGES[item.name] || FALLBACK_IMAGE;
  }

  if (!user || !token) {
    return (
      <div className="auth-page">
        <div className="auth-decoration auth-decoration-one" />
        <div className="auth-decoration auth-decoration-two" />

        <form className="auth-card" onSubmit={handleAuth}>
          <div className="brand-mark">🍴</div>
          <p className="eyebrow">GOOD FOOD. GOOD MOOD.</p>
          <h1>Canteen<span>Hub.</span></h1>
          <p className="auth-subtitle">
            Your favourite campus food, just a click away.
          </p>

          <h2>
            {page === "login" ? "Welcome back!" : "Create your account"}
          </h2>

          {page === "login" && (
            <div className="role-selection">
              <label>Choose account type</label>
              <div className="role-options">
                <button
                  type="button"
                  className={`role-btn ${loginRole === "customer" ? "active" : ""}`}
                  onClick={() => {
                    setLoginRole("customer");
                    setMessage("");
                  }}
                >
                  <span>🛍️</span>
                  Customer
                </button>

                <button
                  type="button"
                  className={`role-btn ${loginRole === "staff" ? "active" : ""}`}
                  onClick={() => {
                    setLoginRole("staff");
                    setMessage("");
                  }}
                >
                  <span>👨‍🍳</span>
                  Staff
                </button>
              </div>
            </div>
          )}

          {page === "register" && (
            <>
              <label>Full name</label>
              <input
                className="field"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Your name"
                required
              />
            </>
          )}

          <label>Email address</label>
          <input
            className="field"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />

          <label>Password</label>
          <input
            className="field"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />

          {message && <div className="message auth-message">{message}</div>}

          <button
            className="primary-button full-button"
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : page === "login"
                ? `Sign In as ${loginRole === "staff" ? "Staff" : "Customer"} →`
                : "Create Customer Account →"}
          </button>

          <p className="auth-switch">
            {page === "login"
              ? "New to CanteenHub?"
              : "Already have an account?"}

            <button
              type="button"
              onClick={() => {
                setPage(page === "login" ? "register" : "login");
                setMessage("");
              }}
            >
              {page === "login" ? " Create account" : " Sign in"}
            </button>
          </p>

          {page === "register" && (
            <p className="registration-note">
              New registrations are created as Customer accounts.
            </p>
          )}
        </form>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">🍴</div>
          <div>
            <h2>Canteen<span>Hub</span></h2>
            <p>GOOD FOOD. GOOD MOOD.</p>
          </div>
        </div>

        <div className="sidebar-label">MENU</div>

        <button
          className={`side-link ${activeTab === "menu" ? "selected" : ""}`}
          onClick={() => setActiveTab("menu")}
        >
          <span>⌂</span> Food Menu
        </button>

        {!isStaff && (
          <button
            className={`side-link ${activeTab === "cart" ? "selected" : ""}`}
            onClick={() => setActiveTab("cart")}
          >
            <span>🛒</span> View Cart
            <b className="side-count">{cartCount}</b>
          </button>
        )}

        <button
          className={`side-link ${activeTab === "orders" ? "selected" : ""}`}
          onClick={() => setActiveTab("orders")}
        >
          <span>▤</span> {isStaff ? "All Orders" : "My Orders"}
        </button>

        {isStaff && (
          <button
            className={`side-link ${activeTab === "add" ? "selected" : ""}`}
            onClick={() => setActiveTab("add")}
          >
            <span>＋</span> Add Food
          </button>
        )}

        <div className="sidebar-bottom">
          <div className="sidebar-promo">
            <span>☕</span>
            <h3>Eat Happy!</h3>
            <p>Fresh food, happy moments. Every single day.</p>
          </div>

          <button className="side-link logout-link" onClick={logout}>
            <span>↪</span> Logout
          </button>
        </div>
      </aside>

      <main className="main-area">
        <header className="hero-banner">
          <div className="hero-content">
            <p className="eyebrow">FRESH FOOD · HAPPY YOU</p>
            <h1>
              Good food.<br />
              <span>Great mood.</span>
            </h1>
            <p>Delicious meals made fresh for your campus life.</p>
            <button
              className="hero-button"
              onClick={() => setActiveTab("menu")}
            >
              Explore Menu <span>→</span>
            </button>
          </div>

          <div className="hero-user">
            <div className="avatar">
              {user.name?.charAt(0)?.toUpperCase() || "U"}
            </div>
            <div>
              <strong>{user.name}</strong>
              <small>{isStaff ? "Canteen Staff" : "Customer"}</small>
            </div>
          </div>
        </header>

        <div className="content-area">
          {message && (
            <div className="message">
              {message}
              <button onClick={() => setMessage("")}>×</button>
            </div>
          )}

          {activeTab === "menu" && (
            <>
              <div className="section-heading">
                <div>
                  <p className="eyebrow">MADE FRESH FOR YOU</p>
                  <h2>Explore our menu</h2>
                  <p>Find something delicious to brighten your day.</p>
                </div>

                <div className="menu-search">
                  <span>⌕</span>
                  <input
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Search food..."
                  />
                </div>
              </div>

              <div className="category-row">
                {categories.map(item => (
                  <button
                    key={item.name}
                    className={`category-chip ${category === item.name ? "active" : ""}`}
                    onClick={() => setCategory(item.name)}
                  >
                    <span>{item.icon}</span> {item.name}
                  </button>
                ))}
              </div>

              {menuLoading && items.length === 0 ? (
                <div className="empty-state">
                  <h2>Loading delicious food...</h2>
                  <p>Please wait while we load the menu.</p>
                </div>
              ) : (
                <div className="food-grid">
                  {filteredItems.map(item => (
                    <article className="food-card" key={item._id}>
                      <div className="food-image-wrap">
                        <img
                          className="food-image"
                          src={foodImage(item)}
                          alt={item.name}
                          loading="lazy"
                          onError={e => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = FALLBACK_IMAGE;
                          }}
                        />

                        <span className={`stock-tag ${item.stock <= 5 ? "low-stock" : ""}`}>
                          {item.stock > 0 ? `${item.stock} available` : "Sold out"}
                        </span>
                      </div>

                      <div className="food-details">
                        <div className="food-category">{getCategory(item.name)}</div>
                        <h3>{item.name}</h3>
                        <p>{item.description}</p>

                        <div className="food-card-bottom">
                          <strong className="food-price">₹{item.price}</strong>

                          {isStaff ? (
                            <div className="staff-food-actions">
                              <button className="small-action" onClick={() => updateStock(item)}>
                                Stock
                              </button>
                              <button className="small-action delete-action" onClick={() => deleteFood(item._id)}>
                                Delete
                              </button>
                            </div>
                          ) : (
                            <button
                              className="add-button"
                              disabled={item.stock <= 0}
                              onClick={() => addToCart(item)}
                            >
                              {item.stock <= 0 ? "Sold Out" : "+ Add"}
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {!menuLoading && filteredItems.length === 0 && (
                <div className="empty-state">
                  <h2>No food items found</h2>
                  <p>
                    {items.length === 0
                      ? "The menu is currently empty. Please refresh or contact the administrator."
                      : "Try another search or category."}
                  </p>
                  <button className="outline-button" onClick={loadDashboard}>
                    ↻ Reload Menu
                  </button>
                </div>
              )}

              <div className="benefits-row">
                <div><span>🥗</span><strong>Fresh & Tasty</strong><small>Made with care</small></div>
                <div><span>⚡</span><strong>Quick Ordering</strong><small>Save your time</small></div>
                <div><span>📦</span><strong>Track Orders</strong><small>Stay updated</small></div>
                <div><span>❤️</span><strong>Made for You</strong><small>Good food, good mood</small></div>
              </div>
            </>
          )}

          {activeTab === "cart" && !isStaff && (
            <>
              <div className="section-heading">
                <div>
                  <p className="eyebrow">ALMOST THERE</p>
                  <h2>Your shopping cart</h2>
                  <p>Review your favourites before placing your order.</p>
                </div>
              </div>

              {cartItems.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">🛒</div>
                  <h2>Your cart is empty</h2>
                  <p>Explore the menu and add something delicious.</p>
                  <button className="primary-button" onClick={() => setActiveTab("menu")}>
                    Explore Menu
                  </button>
                </div>
              ) : (
                <div className="cart-layout">
                  <div className="cart-list">
                    {cartItems.map(item => (
                      <div className="cart-item" key={item._id}>
                        <img src={foodImage(item)} alt={item.name} />
                        <div className="cart-item-info">
                          <h3>{item.name}</h3>
                          <p>₹{item.price} each</p>
                          <div className="quantity-control">
                            <button onClick={() => changeQuantity(item._id, -1)}>−</button>
                            <strong>{cart[item._id]}</strong>
                            <button
                              disabled={cart[item._id] >= item.stock}
                              onClick={() => changeQuantity(item._id, 1)}
                            >
                              +
                            </button>
                          </div>
                        </div>
                        <strong className="cart-item-price">
                          ₹{item.price * cart[item._id]}
                        </strong>
                      </div>
                    ))}
                  </div>

                  <div className="cart-summary">
                    <p className="eyebrow">ORDER SUMMARY</p>
                    <h2>Your total</h2>
                    <div className="summary-line"><span>Items</span><strong>{cartCount}</strong></div>
                    <div className="summary-line"><span>Subtotal</span><strong>₹{cartTotal}</strong></div>
                    <div className="summary-line total-line"><span>Total Amount</span><strong>₹{cartTotal}</strong></div>
                    <button
                      className="primary-button full-button"
                      disabled={loading}
                      onClick={placeOrder}
                    >
                      {loading ? "Placing order..." : "Place My Order →"}
                    </button>
                    <p className="secure-note">♥ Thank you for choosing CanteenHub!</p>
                  </div>
                </div>
              )}
            </>
          )}

          {activeTab === "orders" && (
            <>
              <div className="section-heading">
                <div>
                  <p className="eyebrow">ORDER UPDATES</p>
                  <h2>{isStaff ? "Customer orders" : "Your orders"}</h2>
                  <p>{isStaff ? "Manage and update customer orders." : "Your delicious moments, all in one place."}</p>
                </div>
                <button className="outline-button" onClick={loadDashboard}>↻ Refresh</button>
              </div>

              {orders.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">📦</div>
                  <h2>No orders yet</h2>
                  <p>Your orders will appear here.</p>
                </div>
              ) : (
                <div className="orders-list">
                  {orders.map(order => (
                    <article className="order-card" key={order._id}>
                      <div className="order-top">
                        <div>
                          <span className="eyebrow">ORDER ID</span>
                          <h3>#{order._id.slice(-7).toUpperCase()}</h3>
                          {isStaff && (
                            <p className="customer-detail">
                              Customer: {order.customer?.name || "Customer"}
                              {order.customer?.email ? ` · ${order.customer.email}` : ""}
                            </p>
                          )}
                        </div>
                        <span className={`order-status status-${order.status}`}>
                          {order.status}
                        </span>
                      </div>

                      <div className="order-food-list">
                        {(order.items || []).map((food, index) => (
                          <div className="order-food-row" key={index}>
                            <span>{food.name} × {food.quantity}</span>
                            <strong>₹{food.price * food.quantity}</strong>
                          </div>
                        ))}
                      </div>

                      <div className="order-bottom">
                        <strong>Total: ₹{order.totalAmount}</strong>
                        {isStaff && order.status !== "prepared" && order.status !== "cancelled" && (
                          <select
                            className="status-select"
                            value={order.status}
                            onChange={e => updateOrderStatus(order._id, e.target.value)}
                          >
                            <option value="placed">Placed</option>
                            <option value="accepted">Accepted</option>
                            <option value="preparing">Preparing</option>
                            <option value="prepared">Prepared</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}

          {activeTab === "add" && isStaff && (
            <>
              <div className="section-heading">
                <div>
                  <p className="eyebrow">MENU MANAGEMENT</p>
                  <h2>Add a new food item</h2>
                  <p>Bring something new to the menu.</p>
                </div>
              </div>

              <form className="add-food-form" onSubmit={addFood}>
                <label>Food name</label>
                <input
                  className="field"
                  value={foodName}
                  onChange={e => setFoodName(e.target.value)}
                  placeholder="Example: Veg Sandwich"
                  required
                />

                <label>Description</label>
                <input
                  className="field"
                  value={foodDescription}
                  onChange={e => setFoodDescription(e.target.value)}
                  placeholder="Describe the food item"
                />

                <div className="form-grid">
                  <div>
                    <label>Price (₹)</label>
                    <input
                      className="field"
                      type="number"
                      min="0"
                      value={foodPrice}
                      onChange={e => setFoodPrice(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label>Stock quantity</label>
                    <input
                      className="field"
                      type="number"
                      min="0"
                      step="1"
                      value={foodStock}
                      onChange={e => setFoodStock(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <button className="primary-button" type="submit">
                  ＋ Add Food Item
                </button>
              </form>
            </>
          )}
        </div>

        <footer className="footer">
          <strong>CanteenHub.</strong> Made with ♥ for good food and happy campus moments.
        </footer>
      </main>

      {!isStaff && cartCount > 0 && activeTab === "menu" && (
        <button className="floating-cart" onClick={() => setActiveTab("cart")}>
          🛒 View Cart · {cartCount} items · ₹{cartTotal}
          <span>→</span>
        </button>
      )}
    </div>
  );
}

export default App;
