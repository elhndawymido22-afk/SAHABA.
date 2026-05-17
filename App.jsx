import React, { useState, useEffect, createContext, useContext, useMemo } from 'react';
import { 
  ShoppingCart, Heart, User, Search, Menu, Moon, Sun, Star, 
  ChevronRight, ChevronLeft, X, Plus, Minus, Check, Trash2, 
  Settings, Box, TrendingUp, CreditCard, Truck, ShieldCheck,
  LogOut, Edit, MessageCircle, ArrowRight
} from 'lucide-react';

// --- DATA & MOCKS ---
const INITIAL_PRODUCTS = [
  { id: 1, name: 'عباية سوداء كلاسيكية بلمسة عصرية', price: 1850, category: 'ملابس إسلامية', images: ['https://images.unsplash.com/photo-1589465885857-44edb59bbff2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], sizes: ['S', 'M', 'L', 'XL'], colors: ['أسود'], rating: 4.9, reviews: 124, isNew: true, stock: 15 },
  { id: 2, name: 'هودي شبابي أوفر سايز', price: 850, category: 'ملابس شبابية', images: ['https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], sizes: ['M', 'L', 'XL', 'XXL'], colors: ['رمادي داكن', 'أسود', 'زيتي'], rating: 4.7, reviews: 89, isNew: true, stock: 30 },
  { id: 3, name: 'ثوب خليجي فاخر', price: 2200, category: 'ملابس إسلامية', images: ['https://images.unsplash.com/photo-1608234808654-2a8875faa7fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], sizes: ['54', '56', '58', '60'], colors: ['أبيض', 'كريمي'], rating: 5.0, reviews: 56, isNew: false, stock: 10 },
  { id: 4, name: 'تيشيرت قطن 100% بتصميم عربي', price: 450, category: 'ملابس شبابية', images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], sizes: ['S', 'M', 'L', 'XL'], colors: ['أبيض', 'أسود'], rating: 4.5, reviews: 210, isNew: false, stock: 50 },
  { id: 5, name: 'فستان محجبات أنيق', price: 1600, category: 'ملابس إسلامية', images: ['https://images.unsplash.com/photo-1496747611176-843222e1e57c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], sizes: ['M', 'L', 'XL'], colors: ['بيج', 'كحلي'], rating: 4.8, reviews: 75, isNew: true, stock: 20 },
  { id: 6, name: 'جاكيت جينز عصري', price: 1100, category: 'ملابس شبابية', images: ['https://images.unsplash.com/photo-1576871337622-98d48d1cf531?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], sizes: ['M', 'L', 'XL'], colors: ['أزرق فاتح', 'أزرق داكن'], rating: 4.6, reviews: 42, isNew: false, stock: 25 },
];

const CATEGORIES = ['الكل', 'ملابس إسلامية', 'ملابس شبابية', 'عطور', 'إكسسوارات'];
const SHIPPING_RATES = { 'القاهرة': 70, 'الإسكندرية': 70, 'الجيزة': 70, 'صعيد مصر': 100, 'مدن القناة': 80 };

// --- CONTEXT ---
const AppContext = createContext();

// --- COMPONENTS ---

// 1. Layout & Navigation
const Navbar = () => {
  const { cart, wishlist, setRoute, theme, toggleTheme, isMenuOpen, setIsMenuOpen } = useContext(AppContext);
  
  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Right/Start (RTL) - Logo & Mobile Menu */}
          <div className="flex items-center gap-4">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden p-2 text-gray-600 dark:text-gray-300">
              <Menu size={24} />
            </button>
            <div onClick={() => setRoute('home')} className="cursor-pointer flex flex-col items-center">
              <span className="text-3xl font-extrabold tracking-tighter text-gray-900 dark:text-white uppercase font-serif">صحابه</span>
              <span className="text-[10px] tracking-widest text-gray-500 dark:text-gray-400">SAHABA</span>
            </div>
          </div>

          {/* Center - Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {['الرئيسية', 'المتجر', 'وصل حديثاً', 'تواصل معنا'].map((item, idx) => (
              <button 
                key={idx} 
                onClick={() => setRoute(item === 'الرئيسية' ? 'home' : item === 'المتجر' ? 'shop' : item === 'تواصل معنا' ? 'contact' : 'shop')}
                className="text-sm font-medium text-gray-700 hover:text-amber-600 dark:text-gray-300 dark:hover:text-amber-500 transition-colors"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Left/End (RTL) - Icons */}
          <div className="flex items-center gap-3 sm:gap-5">
            <button onClick={toggleTheme} className="p-2 text-gray-600 hover:text-amber-600 dark:text-gray-300 dark:hover:text-amber-500 transition-colors">
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button onClick={() => setRoute('shop')} className="p-2 text-gray-600 hover:text-amber-600 dark:text-gray-300 dark:hover:text-amber-500 transition-colors">
              <Search size={20} />
            </button>
            <button onClick={() => setRoute('wishlist')} className="relative p-2 text-gray-600 hover:text-amber-600 dark:text-gray-300 dark:hover:text-amber-500 transition-colors">
              <Heart size={20} />
              {wishlist.length > 0 && <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full">{wishlist.length}</span>}
            </button>
            <button onClick={() => setRoute('cart')} className="relative p-2 text-gray-600 hover:text-amber-600 dark:text-gray-300 dark:hover:text-amber-500 transition-colors">
              <ShoppingCart size={20} />
              {cart.length > 0 && <span className="absolute top-0 right-0 w-4 h-4 bg-amber-600 text-white text-[10px] flex items-center justify-center rounded-full">{cart.reduce((a,c)=>a+c.quantity,0)}</span>}
            </button>
            <button onClick={() => setRoute('admin-login')} className="p-2 text-gray-600 hover:text-amber-600 dark:text-gray-300 dark:hover:text-amber-500 transition-colors">
              <User size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-20 left-0 w-full bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 shadow-xl p-4 flex flex-col gap-4">
           {['الرئيسية', 'المتجر', 'وصل حديثاً', 'تواصل معنا'].map((item, idx) => (
              <button 
                key={idx} 
                onClick={() => {
                  setRoute(item === 'الرئيسية' ? 'home' : item === 'المتجر' ? 'shop' : item === 'تواصل معنا' ? 'contact' : 'shop');
                  setIsMenuOpen(false);
                }}
                className="text-right text-lg font-medium text-gray-700 dark:text-gray-300 py-2 border-b border-gray-100 dark:border-gray-800"
              >
                {item}
              </button>
            ))}
        </div>
      )}
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-gray-100 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 mt-20 transition-colors duration-300">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <span className="text-3xl font-extrabold tracking-tighter text-gray-900 dark:text-white uppercase font-serif">صحابه</span>
          <p className="text-sm text-gray-500 dark:text-gray-400">وجهتك الأولى للأزياء العصرية والملابس الإسلامية بلمسة الفخامة.</p>
        </div>
        <div>
          <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4">روابط سريعة</h4>
          <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <li><button className="hover:text-amber-600 transition">المتجر</button></li>
            <li><button className="hover:text-amber-600 transition">تتبع الطلب</button></li>
            <li><button className="hover:text-amber-600 transition">سياسة الاسترجاع</button></li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4">خدمة العملاء</h4>
          <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <li><a href="https://wa.me/201013130179" target="_blank" rel="noopener noreferrer" className="hover:text-amber-600 transition">تواصل معنا (واتساب)</a></li>
            <li><button className="hover:text-amber-600 transition">الأسئلة الشائعة</button></li>
            <li><button className="hover:text-amber-600 transition">طرق الدفع</button></li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4">النشرة البريدية</h4>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">اشترك ليصلك كل جديد وعروض حصرية.</p>
          <div className="flex">
            <input type="email" placeholder="البريد الإلكتروني" className="w-full px-4 py-2 rounded-r-md border-y border-r border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none" />
            <button className="bg-amber-600 text-white px-4 py-2 rounded-l-md hover:bg-amber-700 transition">اشترك</button>
          </div>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-center text-sm text-gray-500 dark:text-gray-400">
        © 2026 صحابه (Sahaba). جميع الحقوق محفوظة.
      </div>
    </div>
  </footer>
);

// 2. UI Elements
const ProductCard = ({ product }) => {
  const { setRoute, setSelectedProduct, toggleWishlist, wishlist } = useContext(AppContext);
  const isWishlisted = wishlist.some(p => p.id === product.id);

  return (
    <div className="group relative bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-800 flex flex-col h-full">
      <div className="relative aspect-[3/4] overflow-hidden cursor-pointer" onClick={() => { setSelectedProduct(product); setRoute('product'); }}>
        <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
        {product.isNew && <span className="absolute top-3 right-3 bg-amber-600 text-white text-xs font-bold px-2 py-1 rounded">جديد</span>}
      </div>
      <button 
        onClick={(e) => { e.stopPropagation(); toggleWishlist(product); }}
        className="absolute top-3 left-3 p-2 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-full text-gray-600 hover:text-red-500 dark:text-gray-300 dark:hover:text-red-500 transition-colors shadow-sm z-10"
      >
        <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} className={isWishlisted ? "text-red-500" : ""} />
      </button>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white truncate cursor-pointer hover:text-amber-600 transition-colors" onClick={() => { setSelectedProduct(product); setRoute('product'); }}>{product.name}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{product.category}</p>
        <div className="mt-auto pt-4 flex items-center justify-between">
          <span className="text-xl font-extrabold text-gray-900 dark:text-white">{product.price} ج.م</span>
          <div className="flex items-center gap-1 text-amber-500">
            <Star size={14} fill="currentColor" />
            <span className="text-xs font-medium text-gray-600 dark:text-gray-300">{product.rating}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// 3. Views
const HomeView = () => {
  const { products, setRoute } = useContext(AppContext);
  const newArrivals = products.filter(p => p.isNew).slice(0, 4);

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <div className="relative h-[80vh] w-full overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1445205170230-053b83016050?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" alt="Hero" className="w-full h-full object-cover brightness-50" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto text-white">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 font-serif">أناقة تعكس هويتك</h1>
          <p className="text-lg md:text-2xl font-light mb-8 opacity-90">اكتشف تشكيلتنا الجديدة من الملابس العصرية والإسلامية الفاخرة.</p>
          <button onClick={() => setRoute('shop')} className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 px-10 rounded-full text-lg transition-transform hover:scale-105 shadow-lg">
            تسوق الآن
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12 relative pb-4 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-20 after:h-1 after:bg-amber-600 after:rounded-full">الأقسام</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {[
            { name: 'ملابس إسلامية', img: 'https://images.unsplash.com/photo-1596451633534-11e4fdb07fb0?ixlib=rb-4.0.3&w=400&q=80' },
            { name: 'شبابي كاجوال', img: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&w=400&q=80' },
            { name: 'أطقم فاخرة', img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-4.0.3&w=400&q=80' },
            { name: 'عطور', img: 'https://images.unsplash.com/photo-1523293115678-d29062015e73?ixlib=rb-4.0.3&w=400&q=80' }
          ].map((cat, i) => (
             <div key={i} onClick={() => setRoute('shop')} className="relative aspect-square rounded-2xl overflow-hidden cursor-pointer group">
               <img src={cat.img} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end justify-center pb-6">
                 <h3 className="text-white text-xl font-bold">{cat.name}</h3>
               </div>
             </div>
          ))}
        </div>
      </div>

      {/* New Arrivals */}
      <div className="bg-gray-50 dark:bg-gray-900/50 py-20 transition-colors">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12 border-b border-gray-200 dark:border-gray-800 pb-4">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">وصل حديثاً</h2>
            <button onClick={() => setRoute('shop')} className="text-amber-600 hover:text-amber-700 font-medium flex items-center gap-1 group">
               عرض الكل <ArrowRight size={18} className="transform group-hover:-translate-x-1 transition-transform" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map(product => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 py-20 border-b border-gray-200 dark:border-gray-800">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-gray-200 dark:divide-gray-800">
          <div className="flex flex-col items-center py-6 md:py-0">
            <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/30 text-amber-600 rounded-full flex items-center justify-center mb-4"><Truck size={32} /></div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">شحن سريع وموثوق</h3>
            <p className="text-gray-500 dark:text-gray-400">توصيل لجميع محافظات مصر مع إمكانية التتبع.</p>
          </div>
          <div className="flex flex-col items-center py-6 md:py-0">
            <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/30 text-amber-600 rounded-full flex items-center justify-center mb-4"><ShieldCheck size={32} /></div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">جودة ممتازة مضمونة</h3>
            <p className="text-gray-500 dark:text-gray-400">نستخدم أفضل الخامات والتصاميم الراقية.</p>
          </div>
          <div className="flex flex-col items-center py-6 md:py-0">
            <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/30 text-amber-600 rounded-full flex items-center justify-center mb-4"><CreditCard size={32} /></div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">طرق دفع متعددة</h3>
            <p className="text-gray-500 dark:text-gray-400">فوري، فودافون كاش، بطاقات ائتمان والدفع عند الاستلام.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const ShopView = () => {
  const { products } = useContext(AppContext);
  const [filter, setFilter] = useState('الكل');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return products.filter(p => {
      const matchCat = filter === 'الكل' || p.category === filter;
      const matchSearch = p.name.includes(search) || p.category.includes(search);
      return matchCat && matchSearch;
    });
  }, [products, filter, search]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 animate-fade-in flex flex-col md:flex-row gap-8">
      {/* Sidebar Filters */}
      <div className="w-full md:w-64 flex-shrink-0 space-y-8">
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">بحث</h3>
          <div className="relative">
            <input 
              type="text" 
              placeholder="ابحث عن منتج..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-4 pr-10 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-amber-500 outline-none"
            />
            <Search size={18} className="absolute top-3 right-3 text-gray-400" />
          </div>
        </div>
        
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">الأقسام</h3>
          <div className="space-y-2">
            {CATEGORIES.map(cat => (
              <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="radio" 
                  name="category" 
                  checked={filter === cat} 
                  onChange={() => setFilter(cat)}
                  className="w-4 h-4 text-amber-600 border-gray-300 focus:ring-amber-500 dark:bg-gray-800 dark:border-gray-700" 
                />
                <span className={`text-sm font-medium transition-colors ${filter === cat ? 'text-amber-600 dark:text-amber-500' : 'text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-200'}`}>
                  {cat}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="flex-1">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">المتجر</h1>
          <span className="text-sm text-gray-500 dark:text-gray-400">{filtered.length} منتج</span>
        </div>
        
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(product => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-500 dark:text-gray-400">
            <Box size={48} className="mx-auto mb-4 opacity-50" />
            <p className="text-xl">لا توجد منتجات تطابق بحثك.</p>
          </div>
        )}
      </div>
    </div>
  );
};

const ProductDetailView = () => {
  const { selectedProduct, addToCart, setRoute } = useContext(AppContext);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [qty, setQty] = useState(1);
  const [imgIndex, setImgIndex] = useState(0);

  if (!selectedProduct) return <div className="text-center py-20">منتج غير موجود. <button onClick={()=>setRoute('shop')}>العودة</button></div>;

  const handleAdd = () => {
    if (!selectedSize || !selectedColor) return alert('الرجاء اختيار المقاس واللون');
    addToCart(selectedProduct, selectedSize, selectedColor, qty);
    setRoute('cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 animate-fade-in">
      <button onClick={() => setRoute('shop')} className="mb-6 flex items-center gap-2 text-gray-500 hover:text-amber-600 transition-colors">
        <ChevronRight size={20} /> العودة للمتجر
      </button>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900">
            <img src={selectedProduct.images[imgIndex] || selectedProduct.images[0]} alt={selectedProduct.name} className="w-full h-full object-cover" />
          </div>
          {selectedProduct.images.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2">
              {selectedProduct.images.map((img, idx) => (
                <button key={idx} onClick={() => setImgIndex(idx)} className={`w-20 aspect-square rounded-lg overflow-hidden border-2 transition-all ${idx === imgIndex ? 'border-amber-600' : 'border-transparent'}`}>
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col space-y-6">
          <div>
            <p className="text-sm text-amber-600 font-bold tracking-wider mb-2">{selectedProduct.category}</p>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight mb-4">{selectedProduct.name}</h1>
            <div className="flex items-center gap-4">
              <span className="text-3xl font-black text-gray-900 dark:text-white">{selectedProduct.price} ج.م</span>
              <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-900/20 px-2 py-1 rounded text-amber-600">
                <Star size={16} fill="currentColor" />
                <span className="font-bold">{selectedProduct.rating}</span>
                <span className="text-sm text-gray-500 dark:text-gray-400">({selectedProduct.reviews} تقييم)</span>
              </div>
            </div>
          </div>

          <div className="border-t border-b border-gray-200 dark:border-gray-800 py-6 space-y-6">
            {/* Colors */}
            <div>
              <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-3">اللون</h3>
              <div className="flex flex-wrap gap-3">
                {selectedProduct.colors.map(color => (
                  <button 
                    key={color} 
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded-lg border text-sm font-medium transition-all ${selectedColor === color ? 'border-amber-600 bg-amber-50 dark:bg-amber-900/20 text-amber-600' : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-gray-300'}`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div>
               <div className="flex justify-between mb-3">
                 <h3 className="text-sm font-bold text-gray-900 dark:text-white">المقاس</h3>
                 <button className="text-sm text-gray-500 hover:text-amber-600 underline">دليل المقاسات</button>
               </div>
              <div className="flex flex-wrap gap-3">
                {selectedProduct.sizes.map(size => (
                  <button 
                    key={size} 
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 flex items-center justify-center rounded-lg border text-sm font-bold transition-all ${selectedSize === size ? 'border-amber-600 bg-amber-600 text-white shadow-md' : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-gray-300'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Quantity */}
            <div>
              <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-3">الكمية</h3>
              <div className="flex items-center w-32 bg-gray-100 dark:bg-gray-800 rounded-lg">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-3 text-gray-600 dark:text-gray-300 hover:text-amber-600"><Minus size={18} /></button>
                <span className="flex-1 text-center font-bold text-gray-900 dark:text-white">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="p-3 text-gray-600 dark:text-gray-300 hover:text-amber-600"><Plus size={18} /></button>
              </div>
            </div>
          </div>

          <button 
            onClick={handleAdd}
            className="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold text-lg py-4 rounded-xl hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors shadow-lg flex justify-center items-center gap-2"
          >
            <ShoppingCart size={22} /> أضف إلى السلة
          </button>
          
          <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400 font-medium bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
            <Check size={18} /> متوفر في المخزون - جاهز للشحن السريع
          </div>
        </div>
      </div>
    </div>
  );
};

const CartView = () => {
  const { cart, removeFromCart, updateQty, setRoute } = useContext(AppContext);
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 animate-fade-in">
      <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-8">سلة المشتريات</h1>
      
      {cart.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-dashed border-gray-300 dark:border-gray-700">
          <ShoppingCart size={64} className="mx-auto mb-4 text-gray-300 dark:text-gray-600" />
          <p className="text-xl text-gray-500 dark:text-gray-400 mb-6">سلتك فارغة حالياً</p>
          <button onClick={() => setRoute('shop')} className="bg-amber-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-amber-700 transition">تصفح المتجر</button>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1 space-y-4">
            {cart.map(item => (
              <div key={item.cartId} className="flex gap-4 p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm relative">
                <img src={item.images[0]} alt={item.name} className="w-24 h-24 object-cover rounded-lg" />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">{item.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">اللون: {item.color} | المقاس: {item.size}</p>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <span className="font-extrabold text-amber-600">{item.price} ج.م</span>
                    <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                      <button onClick={() => updateQty(item.cartId, item.quantity - 1)} className="p-2 text-gray-600 hover:text-amber-600"><Minus size={14} /></button>
                      <span className="w-8 text-center text-sm font-bold text-gray-900 dark:text-white">{item.quantity}</span>
                      <button onClick={() => updateQty(item.cartId, item.quantity + 1)} className="p-2 text-gray-600 hover:text-amber-600"><Plus size={14} /></button>
                    </div>
                  </div>
                </div>
                <button onClick={() => removeFromCart(item.cartId)} className="absolute top-4 left-4 p-2 text-gray-400 hover:text-red-500 bg-gray-50 dark:bg-gray-800 rounded-full transition-colors">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
          
          <div className="w-full lg:w-96">
            <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">ملخص الطلب</h2>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>المجموع الفرعي</span>
                  <span className="font-medium text-gray-900 dark:text-white">{subtotal} ج.م</span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>الشحن</span>
                  <span className="text-sm">يحسب في الخطوة التالية</span>
                </div>
              </div>
              <div className="border-t border-gray-200 dark:border-gray-800 pt-4 mb-6 flex justify-between items-center">
                <span className="text-lg font-bold text-gray-900 dark:text-white">الإجمالي المتوقع</span>
                <span className="text-2xl font-black text-amber-600">{subtotal} ج.م</span>
              </div>
              <button onClick={() => setRoute('checkout')} className="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold text-lg py-4 rounded-xl hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors shadow-lg">
                متابعة الدفع
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const CheckoutView = () => {
  const { cart, setRoute } = useContext(AppContext);
  const [shippingDetails, setShippingDetails] = useState({ name: '', phone: '', gov: 'القاهرة', address: '' });
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [isSuccess, setIsSuccess] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shippingCost = SHIPPING_RATES[shippingDetails.gov] || 50;
  const total = subtotal + shippingCost;

  const handleOrder = (e) => {
    e.preventDefault();
    if(!shippingDetails.name || !shippingDetails.phone || !shippingDetails.address) return alert("الرجاء إكمال البيانات");
    setIsSuccess(true);
    // Real implementation would send to API here
  };

  if (isSuccess) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center animate-fade-in">
        <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check size={48} />
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4">تم تأكيد طلبك بنجاح!</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">رقم الطلب: #{Math.floor(Math.random() * 1000000)}<br/>سيتم التواصل معك قريباً لتأكيد الشحن.</p>
        <button onClick={() => { setRoute('home'); window.location.reload(); }} className="bg-amber-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-amber-700 transition">العودة للرئيسية</button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 animate-fade-in">
      <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-8">إتمام الدفع</h1>
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Form */}
        <div className="flex-1 space-y-8">
          <form onSubmit={handleOrder} className="space-y-6 bg-white dark:bg-gray-900 p-6 md:p-8 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-4">بيانات الشحن</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">الاسم بالكامل</label>
                <input required type="text" value={shippingDetails.name} onChange={e=>setShippingDetails({...shippingDetails, name: e.target.value})} className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-amber-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">رقم الهاتف (واتساب)</label>
                <input required type="tel" value={shippingDetails.phone} onChange={e=>setShippingDetails({...shippingDetails, phone: e.target.value})} className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-amber-500 outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">المحافظة</label>
              <select value={shippingDetails.gov} onChange={e=>setShippingDetails({...shippingDetails, gov: e.target.value})} className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-amber-500 outline-none">
                {Object.keys(SHIPPING_RATES).map(gov => <option key={gov} value={gov}>{gov}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">العنوان بالتفصيل</label>
              <textarea required rows="3" value={shippingDetails.address} onChange={e=>setShippingDetails({...shippingDetails, address: e.target.value})} className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-amber-500 outline-none"></textarea>
            </div>

            <h2 className="text-xl font-bold text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-4 pt-4">طريقة الدفع (مصر)</h2>
            <div className="space-y-3">
              {[
                { id: 'cod', name: 'الدفع عند الاستلام', desc: 'ادفع نقداً عند استلام طلبك.' },
                { id: 'fawry', name: 'فوري (Fawry)', desc: 'ادفع عبر أي منفذ فوري.' },
                { id: 'vcash', name: 'فودافون كاش / إنستاباي', desc: 'تحويل مباشر سريع وآمن.' },
                { id: 'card', name: 'بطاقة ائتمان (Paymob/Stripe)', desc: 'دفع آمن بالبطاقة البنكية.' },
              ].map(method => (
                <label key={method.id} className={`flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-colors ${paymentMethod === method.id ? 'border-amber-600 bg-amber-50 dark:bg-amber-900/10' : 'border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700'}`}>
                  <input type="radio" name="payment" value={method.id} checked={paymentMethod === method.id} onChange={(e)=>setPaymentMethod(e.target.value)} className="mt-1 w-4 h-4 text-amber-600 focus:ring-amber-500" />
                  <div>
                    <h4 className={`font-bold ${paymentMethod === method.id ? 'text-amber-700 dark:text-amber-500' : 'text-gray-900 dark:text-white'}`}>{method.name}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{method.desc}</p>
                  </div>
                </label>
              ))}
            </div>
            
            <button type="submit" className="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold text-lg py-4 rounded-xl hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors shadow-lg mt-8">
              تأكيد الطلب ({total} ج.م)
            </button>
          </form>
        </div>

        {/* Summary */}
        <div className="w-full lg:w-96">
           <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">طلبك</h2>
              <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                {cart.map(item => (
                  <div key={item.cartId} className="flex gap-3 items-center">
                    <img src={item.images[0]} alt={item.name} className="w-16 h-16 object-cover rounded shadow-sm border border-gray-200 dark:border-gray-700" />
                    <div className="flex-1 text-sm">
                      <p className="font-bold text-gray-900 dark:text-white truncate">{item.name}</p>
                      <p className="text-gray-500 dark:text-gray-400">{item.quantity} x {item.price} ج.م</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-3 pt-4 border-t border-gray-200 dark:border-gray-800">
                <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                  <span>المجموع الفرعي</span>
                  <span className="font-bold text-gray-900 dark:text-white">{subtotal} ج.م</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                  <span>الشحن ({shippingDetails.gov})</span>
                  <span className="font-bold text-gray-900 dark:text-white">{shippingCost} ج.م</span>
                </div>
                <div className="flex justify-between items-center pt-4 mt-2 border-t border-gray-200 dark:border-gray-800">
                  <span className="text-lg font-bold text-gray-900 dark:text-white">الإجمالي</span>
                  <span className="text-2xl font-black text-amber-600">{total} ج.م</span>
                </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

// 4. Admin Views
const AdminLoginView = () => {
  const { setRoute, setIsAdmin } = useContext(AppContext);
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === '83200') {
      setIsAdmin(true);
      setRoute('admin-dashboard');
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 animate-fade-in">
      <div className="w-full max-w-md bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-xl">
        <div className="text-center mb-8">
          <ShieldCheck size={48} className="mx-auto text-amber-600 mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">لوحة تحكم البائع</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">تسجيل الدخول للإدارة</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">كلمة المرور</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => { setPassword(e.target.value); setError(false); }}
              placeholder="أدخل كلمة المرور"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-center text-xl tracking-widest text-gray-900 dark:text-white focus:ring-2 focus:ring-amber-500 outline-none"
              dir="ltr"
              autoFocus
            />
            {error && <p className="text-red-500 text-sm mt-2 text-center">كلمة المرور غير صحيحة</p>}
          </div>
          <button type="submit" className="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold py-3 rounded-lg hover:bg-gray-800 dark:hover:bg-gray-100 transition shadow-md">
            دخول
          </button>
        </form>
      </div>
    </div>
  );
};

const AdminDashboardView = () => {
  const { products, setProducts, setRoute, setIsAdmin } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState('products');
  const [isEditing, setIsEditing] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);

  const handleLogout = () => {
    setIsAdmin(false);
    setRoute('home');
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newProd = {
      id: currentProduct?.id || Date.now(),
      name: formData.get('name'),
      price: Number(formData.get('price')),
      category: formData.get('category'),
      stock: Number(formData.get('stock')),
      images: [formData.get('image') || 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80'],
      sizes: ['S','M','L'],
      colors: ['أسود'],
      rating: 5.0, reviews: 0, isNew: true
    };

    if (currentProduct) {
      setProducts(products.map(p => p.id === newProd.id ? newProd : p));
    } else {
      setProducts([newProd, ...products]);
    }
    setIsEditing(false);
    setCurrentProduct(null);
  };

  const deleteProduct = (id) => {
    if(window.confirm('هل أنت متأكد من حذف هذا المنتج؟')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50 dark:bg-gray-950 animate-fade-in -mt-20">
      {/* Admin Sidebar */}
      <div className="w-full md:w-64 bg-gray-900 text-white p-6 flex flex-col pt-24">
        <h2 className="text-2xl font-black mb-8 border-b border-gray-700 pb-4">صحابه | لوحة البائع</h2>
        <nav className="flex-1 space-y-2">
          <button onClick={()=>setActiveTab('stats')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${activeTab === 'stats' ? 'bg-amber-600' : 'hover:bg-gray-800'}`}><TrendingUp size={18}/> الإحصائيات</button>
          <button onClick={()=>setActiveTab('products')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${activeTab === 'products' ? 'bg-amber-600' : 'hover:bg-gray-800'}`}><Box size={18}/> المنتجات</button>
        </nav>
        <button onClick={handleLogout} className="flex items-center justify-center gap-2 mt-auto bg-red-600 hover:bg-red-700 py-3 rounded-lg transition font-bold"><LogOut size={18}/> تسجيل خروج</button>
      </div>

      {/* Admin Content */}
      <div className="flex-1 p-6 md:p-10 pt-24">
        
        {activeTab === 'stats' && (
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">نظرة عامة</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">إجمالي المبيعات</p>
                <p className="text-3xl font-black text-amber-600">124,500 ج.م</p>
              </div>
              <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">الطلبات النشطة</p>
                <p className="text-3xl font-black text-blue-600">42 طلب</p>
              </div>
              <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">إجمالي المنتجات</p>
                <p className="text-3xl font-black text-green-600">{products.length} منتج</p>
              </div>
            </div>
            <div className="bg-white dark:bg-gray-900 h-64 rounded-xl border border-gray-200 dark:border-gray-800 flex items-center justify-center text-gray-400">
              [رسم بياني للمبيعات هنا]
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div>
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">إدارة المنتجات</h1>
              <button 
                onClick={() => { setCurrentProduct(null); setIsEditing(true); }}
                className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 shadow-md"
              >
                <Plus size={18}/> إضافة منتج
              </button>
            </div>

            {isEditing ? (
              <form onSubmit={handleSaveProduct} className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm max-w-2xl">
                <h2 className="text-xl font-bold mb-6 dark:text-white">{currentProduct ? 'تعديل منتج' : 'إضافة منتج جديد'}</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm mb-1 dark:text-gray-300">اسم المنتج</label>
                    <input required name="name" defaultValue={currentProduct?.name} className="w-full p-2 border dark:border-gray-700 rounded dark:bg-gray-800 dark:text-white" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm mb-1 dark:text-gray-300">السعر (ج.م)</label>
                      <input required type="number" name="price" defaultValue={currentProduct?.price} className="w-full p-2 border dark:border-gray-700 rounded dark:bg-gray-800 dark:text-white" />
                    </div>
                    <div>
                      <label className="block text-sm mb-1 dark:text-gray-300">المخزون</label>
                      <input required type="number" name="stock" defaultValue={currentProduct?.stock} className="w-full p-2 border dark:border-gray-700 rounded dark:bg-gray-800 dark:text-white" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm mb-1 dark:text-gray-300">القسم</label>
                    <select name="category" defaultValue={currentProduct?.category} className="w-full p-2 border dark:border-gray-700 rounded dark:bg-gray-800 dark:text-white">
                      {CATEGORIES.filter(c=>c!=='الكل').map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm mb-1 dark:text-gray-300">رابط الصورة (URL)</label>
                    <input name="image" defaultValue={currentProduct?.images[0]} placeholder="https://..." className="w-full p-2 border dark:border-gray-700 rounded dark:bg-gray-800 dark:text-white text-left" dir="ltr" />
                  </div>
                </div>
                <div className="flex gap-4 mt-8">
                  <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded font-bold hover:bg-green-700">حفظ</button>
                  <button type="button" onClick={()=>setIsEditing(false)} className="bg-gray-300 text-gray-800 px-6 py-2 rounded font-bold hover:bg-gray-400">إلغاء</button>
                </div>
              </form>
            ) : (
              <div className="overflow-x-auto bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800">
                <table className="w-full text-right text-sm">
                  <thead className="bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-b dark:border-gray-700">
                    <tr>
                      <th className="p-4">المنتج</th>
                      <th className="p-4">القسم</th>
                      <th className="p-4">السعر</th>
                      <th className="p-4">المخزون</th>
                      <th className="p-4 text-center">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {products.map(prod => (
                      <tr key={prod.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition">
                        <td className="p-4 flex items-center gap-3">
                          <img src={prod.images[0]} alt="" className="w-10 h-10 rounded object-cover" />
                          <span className="font-bold dark:text-white">{prod.name}</span>
                        </td>
                        <td className="p-4 text-gray-500 dark:text-gray-400">{prod.category}</td>
                        <td className="p-4 font-bold text-amber-600">{prod.price} ج.م</td>
                        <td className="p-4 dark:text-gray-300">
                          <span className={`px-2 py-1 rounded text-xs ${prod.stock > 10 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{prod.stock} حبة</span>
                        </td>
                        <td className="p-4 text-center">
                          <div className="flex justify-center gap-2">
                            <button onClick={()=>{setCurrentProduct(prod); setIsEditing(true);}} className="p-1 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded"><Edit size={16}/></button>
                            <button onClick={()=>deleteProduct(prod.id)} className="p-1 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded"><Trash2 size={16}/></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};


// --- MAIN APP COMPONENT ---
export default function App() {
  const [route, setRoute] = useState('home');
  const [theme, setTheme] = useState('light');
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Theme logic
  useEffect(() => {
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [theme]);

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  // Cart logic
  const addToCart = (product, size, color, quantity = 1) => {
    const existing = cart.find(item => item.id === product.id && item.size === size && item.color === color);
    if (existing) {
      setCart(cart.map(item => item.cartId === existing.cartId ? {...item, quantity: item.quantity + quantity} : item));
    } else {
      setCart([...cart, { ...product, size, color, quantity, cartId: Date.now() }]);
    }
  };

  const updateQty = (cartId, qty) => {
    if(qty < 1) return;
    setCart(cart.map(item => item.cartId === cartId ? {...item, quantity: qty} : item));
  };

  const removeFromCart = (cartId) => {
    setCart(cart.filter(item => item.cartId !== cartId));
  };

  const toggleWishlist = (product) => {
    if (wishlist.some(p => p.id === product.id)) {
      setWishlist(wishlist.filter(p => p.id !== product.id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  // Route protection
  useEffect(() => {
    if (route === 'admin-dashboard' && !isAdmin) setRoute('admin-login');
  }, [route, isAdmin]);

  // Render correct view
  const renderView = () => {
    switch(route) {
      case 'home': return <HomeView />;
      case 'shop': return <ShopView />;
      case 'product': return <ProductDetailView />;
      case 'cart': return <CartView />;
      case 'checkout': return <CheckoutView />;
      case 'admin-login': return <AdminLoginView />;
      case 'admin-dashboard': return <AdminDashboardView />;
      case 'wishlist': return (
        <div className="max-w-7xl mx-auto px-4 py-10 animate-fade-in">
          <h1 className="text-2xl font-bold mb-6 dark:text-white">المفضلة</h1>
          {wishlist.length === 0 ? <p className="dark:text-gray-400">القائمة فارغة.</p> : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {wishlist.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      );
      default: return <HomeView />;
    }
  };

  return (
    <AppContext.Provider value={{
      route, setRoute, theme, toggleTheme, products, setProducts, 
      selectedProduct, setSelectedProduct, cart, addToCart, updateQty, removeFromCart,
      wishlist, toggleWishlist, isAdmin, setIsAdmin, isMenuOpen, setIsMenuOpen
    }}>
      <div dir="rtl" className={`min-h-screen font-sans flex flex-col transition-colors duration-300 ${theme === 'dark' ? 'bg-gray-950 text-white' : 'bg-white text-gray-900'}`}>
        <style dangerouslySetInnerHTML={{__html: `
          @import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;800;900&display=swap');
          body { font-family: 'Tajawal', sans-serif; }
          .font-serif { font-family: 'Tajawal', serif; }
          .animate-fade-in { animation: fadeIn 0.4s ease-out forwards; }
          @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
          .custom-scrollbar::-webkit-scrollbar { width: 4px; }
          .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
          .custom-scrollbar::-webkit-scrollbar-thumb { background: #d1d5db; border-radius: 4px; }
          .dark .custom-scrollbar::-webkit-scrollbar-thumb { background: #4b5563; }
        `}} />

        {!route.includes('admin') && <Navbar />}
        
        <main className="flex-1">
          {renderView()}
        </main>

        {!route.includes('admin') && <Footer />}

        {!route.includes('admin') && (
          <a href="https://wa.me/201013130179" target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 hover:scale-110 transition-all">
            <MessageCircle size={28} />
          </a>
        )}
      </div>
    </AppContext.Provider>
  );
}
