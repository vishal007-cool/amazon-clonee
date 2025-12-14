import React, { useState, useEffect } from 'react';
import { ShoppingCart, Search, Menu, Star, X, MapPin, ChevronDown, User, CheckCircle } from 'lucide-react';

// --- MOCK BACKEND / DATABASE SIMULATION ---

// Mock Database of Products
const MOCK_DB_PRODUCTS = [
  {
    id: 1,
    title: "Wireless Noise Cancelling Headphones, Over-ear Bluetooth",
    price: 89.99,
    rating: 4.5,
    reviews: 2450,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
    category: "Electronics",
    bestseller: true
  },
  {
    id: 2,
    title: "Smart Watch Series 5 - Space Grey Aluminium Case",
    price: 299.00,
    rating: 4.8,
    reviews: 1098,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&q=80",
    category: "Electronics",
    bestseller: false
  },
  {
    id: 3,
    title: "Professional DSLR Camera with 18-55mm Lens Kit",
    price: 450.50,
    rating: 4.7,
    reviews: 890,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80",
    category: "Camera",
    bestseller: true
  },
  {
    id: 4,
    title: "Ergonomic Office Chair with Lumbar Support",
    price: 159.99,
    rating: 4.3,
    reviews: 567,
    image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=500&q=80",
    category: "Home",
    bestseller: false
  },
  {
    id: 5,
    title: "Stainless Steel Water Bottle, Vacuum Insulated",
    price: 19.95,
    rating: 4.6,
    reviews: 3402,
    image: "https://images.unsplash.com/photo-1602143407151-11115cd4e69b?w=500&q=80",
    category: "Home",
    bestseller: true
  },
  {
    id: 6,
    title: "Running Shoes - Lightweight & Breathable",
    price: 49.99,
    rating: 4.2,
    reviews: 120,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
    category: "Fashion",
    bestseller: false
  },
  {
    id: 7,
    title: "Gaming Laptop 15.6\" 144Hz, i7, RTX 3060",
    price: 1299.00,
    rating: 4.9,
    reviews: 450,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&q=80",
    category: "Electronics",
    bestseller: true
  },
  {
    id: 8,
    title: "Classic Leather Wallet, RFID Blocking",
    price: 24.99,
    rating: 4.4,
    reviews: 899,
    image: "https://images.unsplash.com/photo-1627123424574-181ce5171c98?w=500&q=80",
    category: "Fashion",
    bestseller: false
  },
];

// Mock API Service
const api = {
  getProducts: async () => {
    // Simulating network delay
    return new Promise((resolve) => {
      setTimeout(() => resolve(MOCK_DB_PRODUCTS), 800);
    });
  },
  processOrder: async (cartItems, total) => {
    // Simulating sending data to MongoDB via Express
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log("ORDER PROCESSED TO MONGODB:", {
          items: cartItems,
          total: total,
          date: new Date().toISOString()
        });
        resolve({ success: true, orderId: Math.floor(Math.random() * 1000000) });
      }, 1500);
    });
  }
};

// --- COMPONENTS ---

const Header = ({ cartCount, onCartClick, onLogoClick }) => (
  <nav className="bg-[#131921] text-white sticky top-0 z-50">
    {/* Top Nav */}
    <div className="flex items-center p-2 gap-4">
      {/* Logo */}
      <div 
        onClick={onLogoClick}
        className="flex items-center px-2 py-1 hover:border hover:border-white rounded-sm cursor-pointer"
      >
        <span className="text-2xl font-bold tracking-tighter">amazon<span className="text-[#febd69]">clone</span></span>
      </div>

      {/* Location (Hidden on mobile) */}
      <div className="hidden md:flex flex-col px-2 py-1 hover:border hover:border-white rounded-sm cursor-pointer text-xs">
        <span className="text-gray-300 ml-4">Deliver to</span>
        <div className="flex items-center font-bold">
          <MapPin size={14} className="mr-1" />
          <span>India</span>
        </div>
      </div>

      {/* Search Bar */}
      <div className="flex-1 flex items-center h-10 rounded-md overflow-hidden bg-white mx-2 focus-within:ring-2 focus-within:ring-[#febd69]">
        <button className="bg-gray-100 text-gray-600 px-3 h-full border-r border-gray-300 text-xs hover:bg-gray-200 hidden sm:block">
          All <ChevronDown size={10} className="inline ml-1"/>
        </button>
        <input 
          type="text" 
          className="flex-1 h-full px-3 text-black outline-none" 
          placeholder="Search Amazon Clone"
        />
        <button className="bg-[#febd69] hover:bg-[#f3a847] h-full px-4 text-black">
          <Search size={22} />
        </button>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2">
        {/* Sign In */}
        <div className="hidden sm:flex flex-col px-2 py-1 hover:border hover:border-white rounded-sm cursor-pointer text-xs">
          <span className="text-xs">Hello, sign in</span>
          <span className="font-bold">Account & Lists</span>
        </div>

        {/* Orders */}
        <div className="hidden sm:flex flex-col px-2 py-1 hover:border hover:border-white rounded-sm cursor-pointer text-xs">
          <span className="text-xs">Returns</span>
          <span className="font-bold">& Orders</span>
        </div>

        {/* Cart */}
        <div 
          onClick={onCartClick}
          className="flex items-end px-2 py-1 hover:border hover:border-white rounded-sm cursor-pointer relative"
        >
          <div className="relative">
            <ShoppingCart size={28} />
            <span className="absolute -top-1 -right-1 bg-[#f08804] text-[#131921] text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {cartCount}
            </span>
          </div>
          <span className="font-bold text-sm hidden sm:block translate-y-[2px]">Cart</span>
        </div>
      </div>
    </div>

    {/* Sub Nav */}
    <div className="bg-[#232f3e] text-white flex items-center p-1 pl-4 text-sm gap-4 overflow-x-auto whitespace-nowrap scrollbar-hide">
      <div className="flex items-center gap-1 font-bold cursor-pointer hover:border hover:border-white px-1 py-1 rounded-sm">
        <Menu size={20} /> All
      </div>
      {['Today\'s Deals', 'Customer Service', 'Registry', 'Gift Cards', 'Sell'].map((item) => (
        <span key={item} className="cursor-pointer hover:border hover:border-white px-2 py-1 rounded-sm">
          {item}
        </span>
      ))}
    </div>
  </nav>
);

const ProductCard = ({ product, onAddToCart }) => (
  <div className="bg-white p-4 z-30 flex flex-col h-full rounded-sm relative">
    {product.bestseller && (
      <div className="absolute top-0 left-0 bg-[#febd69] text-xs px-2 py-1 font-bold clip-path-ribbon">
        Best Seller
      </div>
    )}
    
    <div className="flex justify-center mb-4 h-48 items-center bg-gray-50">
      <img src={product.image} alt={product.title} className="max-h-full max-w-full object-contain mix-blend-multiply" />
    </div>

    <div className="flex-1 flex flex-col gap-2">
      <h3 className="line-clamp-2 hover:text-[#c7511f] cursor-pointer text-sm font-medium">
        {product.title}
      </h3>
      
      <div className="flex items-center gap-1">
        <div className="flex text-[#fea620]">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} strokeWidth={0} className={i >= Math.floor(product.rating) ? "text-gray-300" : ""} />
          ))}
          {product.rating % 1 !== 0 && <Star size={14} fill="currentColor" className="clip-half" />}
        </div>
        <span className="text-xs text-[#007185] hover:underline cursor-pointer">{product.reviews}</span>
      </div>

      <div className="mt-1">
        <span className="text-xs align-top font-normal">$</span>
        <span className="text-2xl font-medium">{Math.floor(product.price)}</span>
        <span className="text-xs align-top font-normal">{(product.price % 1).toFixed(2).substring(1)}</span>
      </div>
      
      <div className="text-xs text-gray-500">
        Delivery by <span className="font-bold text-gray-700">Tue, Sep 21</span>
      </div>

      <button 
        onClick={() => onAddToCart(product)}
        className="mt-auto w-full bg-[#ffd814] hover:bg-[#f7ca00] border border-[#fcd200] rounded-full py-1.5 text-sm shadow-sm active:shadow-inner transition-colors"
      >
        Add to Cart
      </button>
    </div>
  </div>
);

const CartItem = ({ item, onUpdateQuantity, onRemove }) => (
  <div className="flex flex-col sm:flex-row gap-4 border-b p-4 bg-white">
    <div className="sm:w-48 flex justify-center bg-gray-50 p-2">
      <img src={item.image} alt={item.title} className="h-32 object-contain" />
    </div>
    
    <div className="flex-1">
      <div className="flex justify-between items-start">
        <h3 className="font-medium text-lg text-[#007185] hover:underline cursor-pointer line-clamp-2">
          {item.title}
        </h3>
        <p className="font-bold text-lg sm:hidden">${item.price}</p>
      </div>
      
      <p className="text-green-700 text-xs my-1">In Stock</p>
      <div className="flex items-center gap-2 mt-2 text-sm">
        <img src="https://m.media-amazon.com/images/G/01/marketing/prime/Prime_Logo_RGB._CB633150114_.png" alt="Prime" className="h-4" />
      </div>

      <div className="flex items-center gap-4 mt-4 text-sm">
        <div className="bg-[#F0F2F2] border border-[#D5D9D9] rounded-md shadow-sm px-2 py-1">
          <label className="text-gray-600 mr-2">Qty:</label>
          <select 
            value={item.quantity} 
            onChange={(e) => onUpdateQuantity(item.id, parseInt(e.target.value))}
            className="bg-transparent outline-none"
          >
            {[1,2,3,4,5,6,7,8,9,10].map(n => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>
        <div className="h-4 w-px bg-gray-300"></div>
        <button onClick={() => onRemove(item.id)} className="text-[#007185] hover:underline">
          Delete
        </button>
      </div>
    </div>
    <div className="hidden sm:block text-right">
      <p className="font-bold text-lg">${item.price}</p>
    </div>
  </div>
);

// --- MAIN APPLICATION ---

export default function App() {
  const [view, setView] = useState('home'); // 'home', 'cart', 'success'
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingOrder, setProcessingOrder] = useState(false);

  // Simulate "Backend" Fetch
  useEffect(() => {
    api.getProducts().then(data => {
      setProducts(data);
      setLoading(false);
    });
  }, []);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, newQty) => {
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: newQty } : item
    ));
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    setProcessingOrder(true);
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Call mock API
    const result = await api.processOrder(cart, total);
    
    if (result.success) {
      setProcessingOrder(false);
      setCart([]);
      setView('success');
    }
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#eaeded] font-sans text-[#0F1111]">
      <Header 
        cartCount={cartCount} 
        onCartClick={() => setView('cart')} 
        onLogoClick={() => setView('home')} 
      />

      <main className="max-w-[1500px] mx-auto min-h-screen pb-12">
        {view === 'home' && (
          <>
            {/* Hero Banner */}
            <div className="relative">
              <div className="absolute w-full h-full bg-gradient-to-t from-[#eaeded] to-transparent z-10 -bottom-1" />
              <img 
                src="https://images.unsplash.com/photo-1629235967060-1e5c029177a4?w=1600&q=80" 
                alt="Banner" 
                className="w-full h-[250px] sm:h-[400px] object-cover mask-image-gradient"
              />
            </div>

            {/* Product Grid */}
            <div className="relative z-20 -mt-20 sm:-mt-60 px-4">
              {loading ? (
                <div className="flex justify-center items-center h-64">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#febd69]"></div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {/* Category Cards / Promos could go here */}
                  <div className="bg-white p-4 z-30 flex flex-col gap-3 rounded-sm">
                    <h3 className="font-bold text-xl">Electronics & more</h3>
                    <div className="grid grid-cols-2 gap-2 h-full">
                      <img src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=200" className="w-full h-24 object-cover" />
                      <img src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200" className="w-full h-24 object-cover" />
                      <img src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=200" className="w-full h-24 object-cover" />
                      <img src="https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=200" className="w-full h-24 object-cover" />
                    </div>
                    <a href="#" className="text-[#007185] text-sm hover:underline mt-auto">See more</a>
                  </div>

                  {products.map(product => (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                      onAddToCart={addToCart} 
                    />
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {view === 'cart' && (
          <div className="p-4 flex flex-col lg:flex-row gap-6">
            {/* Cart Items */}
            <div className="flex-1 bg-white p-4 shadow-sm">
              <h1 className="text-2xl font-medium border-b pb-4">Shopping Cart</h1>
              {cart.length === 0 ? (
                <div className="p-8 text-center">
                  <p className="mb-4">Your Amazon Clone Cart is empty.</p>
                  <button 
                    onClick={() => setView('home')}
                    className="text-[#007185] hover:underline"
                  >
                    Shop today's deals
                  </button>
                </div>
              ) : (
                <div className="flex flex-col">
                  {cart.map(item => (
                    <CartItem 
                      key={item.id} 
                      item={item} 
                      onUpdateQuantity={updateQuantity}
                      onRemove={removeFromCart}
                    />
                  ))}
                  <div className="text-right pt-4 text-lg">
                    Subtotal ({cartCount} items): <span className="font-bold">${cartTotal.toFixed(2)}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Checkout Sidebar */}
            {cart.length > 0 && (
              <div className="w-full lg:w-80 h-fit bg-white p-4 shadow-sm sticky top-28">
                <div className="flex items-center gap-2 mb-4 text-[#067D62] text-sm font-medium">
                  <CheckCircle size={16} />
                  <span>Your order qualifies for FREE Shipping.</span>
                </div>
                <div className="text-lg mb-4">
                  Subtotal ({cartCount} items): <span className="font-bold">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center gap-2 mb-4">
                   <input type="checkbox" id="gift" />
                   <label htmlFor="gift" className="text-sm">This order contains a gift</label>
                </div>
                <button 
                  onClick={handleCheckout}
                  disabled={processingOrder}
                  className={`w-full bg-[#ffd814] hover:bg-[#f7ca00] border border-[#fcd200] rounded-lg py-2 shadow-sm text-sm mb-4 transition-colors ${processingOrder ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {processingOrder ? 'Processing...' : 'Proceed to Checkout'}
                </button>
              </div>
            )}
          </div>
        )}

        {view === 'success' && (
          <div className="p-8 max-w-2xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-sm border border-green-200">
              <div className="flex items-center gap-4 mb-6">
                <CheckCircle size={48} className="text-green-600" />
                <div>
                  <h1 className="text-2xl font-bold text-green-700">Order Placed Successfully!</h1>
                  <p className="text-gray-600">Thank you for shopping with Amazon Clone.</p>
                </div>
              </div>
              <p className="mb-6 text-gray-700">
                Your mock order has been sent to the database. You will receive an email confirmation shortly.
              </p>
              <button 
                onClick={() => setView('home')}
                className="bg-[#ffd814] hover:bg-[#f7ca00] border border-[#fcd200] rounded-lg px-6 py-2 shadow-sm text-sm"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-[#232f3e] text-white text-center py-8 mt-auto">
        <button 
          onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
          className="bg-[#37475a] w-full py-4 text-sm font-medium hover:bg-[#485769] mb-8"
        >
          Back to top
        </button>
        <div className="grid grid-cols-2 md:grid-cols-4 max-w-4xl mx-auto text-left gap-8 px-4 text-sm text-gray-300">
          <div>
            <h4 className="font-bold text-white mb-2">Get to Know Us</h4>
            <ul className="space-y-1">
              <li className="hover:underline cursor-pointer">Careers</li>
              <li className="hover:underline cursor-pointer">Blog</li>
              <li className="hover:underline cursor-pointer">About Amazon Clone</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-2">Make Money with Us</h4>
            <ul className="space-y-1">
              <li className="hover:underline cursor-pointer">Sell products</li>
              <li className="hover:underline cursor-pointer">Become an Affiliate</li>
              <li className="hover:underline cursor-pointer">Advertise Your Products</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-2">Payment Products</h4>
            <ul className="space-y-1">
              <li className="hover:underline cursor-pointer">Business Card</li>
              <li className="hover:underline cursor-pointer">Shop with Points</li>
              <li className="hover:underline cursor-pointer">Reload Your Balance</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-2">Let Us Help You</h4>
            <ul className="space-y-1">
              <li className="hover:underline cursor-pointer">Your Account</li>
              <li className="hover:underline cursor-pointer">Your Orders</li>
              <li className="hover:underline cursor-pointer">Help</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[#3a4553] mt-8 pt-8 text-xs text-gray-400">
          © 1996-2025, Amazon Clone, Inc. or its affiliates
        </div>
      </footer>
    </div>
  );
}