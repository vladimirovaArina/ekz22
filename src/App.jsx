import { useState } from 'react'


import Cart from "./components/molecules/Cart/Cart.jsx";
import HomePage from './components/page/HomePage/HomePage.jsx';


import './App.css'

function App() {
  
  const [page, setPage] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);

  
  const [cart, setCart] = useState([]);

  const handleAddToCart = (prod, size) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.id === prod.id && item.size === size
      );
      if (idx !== -1) {
        return prev.map((item, i) =>
          i === idx
            ? { ...item, quantity: Math.min(item.quantity + 1, 10) }
            : item
        );
      } else {
        return [
          ...prev,
          {
            id: prod.id,
            name: prod.name,
            price: prod.price,
            image: prod.image,
            size,
            quantity: 1,
          },
        ];
      }
    });
    setPage("cart");
  };

  const handleChangeQty = (index, qty) => {
    setCart((prev) =>
      prev.map((item, i) =>
        i === index
          ? { ...item, quantity: Math.max(1, Math.min(qty, 10)) }
          : item
      )
    );
  };

  const handleRemoveCartItem = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const handleCheckout = () => {
    setCart([]);
    alert("Спасибо за покупку");
    setPage("home");
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  let content;
  if (page === "home") {
    content = (
      <HomePage
        onProductClick={(prod) => {
          setSelectedProduct(prod);
          setPage("product");
        }}
      />
    );
  } else if (page === "product" && selectedProduct) {
    content = (
      <ProductDetail
        product={selectedProduct}
        onAddToCart={handleAddToCart}
        onBack={() => setPage("home")}
      />
    );
  } else if (page === "cart") {
    content = (
      <Cart
        items={cart}
        onCheckout={handleCheckout}
        onChangeQty={handleChangeQty}
        onRemove={handleRemoveCartItem}
        onBack={() => setPage("home")}
      />
    );
  }

  
  return (
    <div className="min-h-screen bg-beige-100 flex flex-col font-serif">
      
      <style>{`
        .bg-beige-50 { background-color: #f9f8f6; }
        .bg-beige-100 { background-color: #f4f1ee; }
        .bg-beige-200 { background-color: #ece7e2; }
        .bg-beige-300 { background-color: #e1dcd6; }
        .text-beige-900 { color: #5c5343; }
        .border-beige-200 { border-color: #ece7e2; }
        .border-beige-400 { border-color: #c3bab0; }
        .bg-olive-100 { background-color: #e8f0e1; }
        .bg-olive-600 { background-color: #81926c }
        .bg-olive-700 { background-color: #5b6846 }
        .bg-olive-900 { background-color: #3b4226 }
        .text-olive-700 { color: #5b6846; }
        .text-olive-900 { color: #3b4226; }
        .border-olive-700 { border-color: #5b6846; }
      `}</style>

      <NavBar currentPage={page} onNavigate={setPage} cartCount={cartCount} />
      <main className="flex-1 max-w-5xl mx-auto w-full p-6">{content}</main>
      <footer className="text-center text-beige-900 p-6 bg-beige-100 mt-10 rounded-t-3xl border-t border-beige-200 font-serif text-base">
        © 2026 BloomWear. <span className="text-olive-700">Стиль, качество, простота.</span>
      </footer>
    </div>
  );
}

export default App;