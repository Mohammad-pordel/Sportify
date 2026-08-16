// src/pages/Product.js
import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Header from './../components/layout/Header';
import Footer from './../components/layout/Footer';
import ProductCard from '../components/home/ProductCard';
import { getAllProducts, getProductsByCategory } from './../services/api';
import { Search, X, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';

// دسته‌بندی‌ها بر اساس دیتابیس
const categories = [
  { id: "all", name: "همه محصولات", icon: "🛍️" },
  { id: "توپ", name: "توپ", icon: "⚽" },
  { id: "پوشاک", name: "پوشاک", icon: "👕" },
  { id: "مایو", name: "مایو", icon: "🏊‍♀️" },
  { id: "اسکوتر", name: "اسکوتر", icon: "🛴" },
  { id: "بدنسازی", name: "بدنسازی", icon: "💪" },
];

export default function Product() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const productsPerPage = 12;

  // دریافت دسته‌بندی از URL در ابتدای بارگذاری
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam && categories.some(cat => cat.name === categoryParam)) {
      setSelectedCategory(categoryParam);
    } else if (categoryParam) {
      navigate('/products', { replace: true });
    }
  }, []);

  // دریافت محصولات از دیتابیس
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        let products;
        if (selectedCategory !== "all") {
          products = await getProductsByCategory(selectedCategory);
        } else {
          products = await getAllProducts();
        }
        setAllProducts(products);
        setFilteredProducts(products);
      } catch (err) {
        console.error('خطا در دریافت محصولات:', err);
        setError('مشکلی در ارتباط با سرور پیش آمده است');
      } finally {
        setLoading(false);
      }
    };
    
    fetchProducts();
  }, [selectedCategory]);

  // فیلتر محصولات بر اساس جستجو
  useEffect(() => {
    let filtered = [...allProducts];
    
    if (searchTerm.trim() !== "") {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredProducts(filtered);
    setCurrentPage(1);
  }, [searchTerm, allProducts]);

  // تغییر دسته‌بندی و به‌روزرسانی URL
  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    setCurrentPage(1);
    
    if (categoryId === "all") {
      setSearchParams({});
      navigate('/products', { replace: true });
    } else {
      setSearchParams({ category: categoryId });
      navigate(`/products?category=${encodeURIComponent(categoryId)}`, { replace: true });
    }
  };

  // محاسبه صفحه‌بندی
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // پیدا کردن نام دسته انتخاب شده برای نمایش در هدر
  const selectedCategoryName = categories.find(c => c.id === selectedCategory)?.name || 'همه محصولات';

  // Clear search handler
  const clearSearch = () => {
    setSearchTerm("");
  };

  if (loading) {
    return (
      <div dir="rtl" className="min-h-screen bg-gradient-to-b from-navy-950 to-navy-900">
        <Header />
        <div className="flex-1 flex items-center justify-center min-h-[calc(100vh-80px)]">
          <div className="text-center">
            <Loader2 className="w-12 h-12 text-gold-500 animate-spin mx-auto mb-4" />
            <p className="text-navy-300 text-sm font-medium">در حال بارگذاری محصولات...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div dir="rtl" className="min-h-screen bg-gradient-to-b from-navy-950 to-navy-900">
        <Header />
        <div className="flex-1 flex items-center justify-center min-h-[calc(100vh-80px)] px-4">
          <div className="text-center max-w-md w-full">
            <div className="bg-navy-800/50 backdrop-blur-sm rounded-2xl p-8 border border-navy-700">
              <div className="text-5xl mb-4">⚠️</div>
              <p className="text-navy-200 text-base mb-6">{error}</p>
              <button 
                onClick={() => window.location.reload()}
                className="px-6 py-2.5 bg-gold-500 text-navy-950 rounded-lg hover:bg-gold-400 transition-all duration-200 font-medium text-sm shadow-lg shadow-gold-500/20"
              >
                تلاش مجدد
              </button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen bg-gradient-to-b from-navy-950 to-navy-900">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-navy-800/50">
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-900/80 to-navy-950" />
          <div className="absolute inset-0 opacity-30">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-gold-500/20 rounded-full filter blur-3xl" />
            <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-gold-600/10 rounded-full filter blur-3xl" />
          </div>
          
          <div className="relative container mx-auto px-4 py-16 md:py-20 text-center">
            <h1 className="text-4xl text-white md:text-6xl lg:text-7xl font-bold mb-4 tracking-tight">
              {selectedCategory === "all" ? (
                <>
                  محصولات <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-500">ورزشی</span>
                </>
              ) : (
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-500">
                  {selectedCategoryName}
                </span>
              )}
            </h1>
            <p className="text-navy-300 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              {selectedCategory === "all" 
                ? 'بهترین و باکیفیت‌ترین محصولات ورزشی را با قیمت مناسب تجربه کنید'
                : `بهترین محصولات دسته ${selectedCategoryName} را با بهترین قیمت تهیه کنید`}
            </p>
          </div>
        </section>

        {/* Filters Bar */}
        <div className="sticky md:top-14  z-30 bg-navy-950/95 backdrop-blur-xl border-b border-navy-800/50 shadow-lg">
          <div className="container mx-auto px-4 py-4">
            {/* Search Bar */}
            <div className="max-w-md mx-auto mb-4">
              <div className="relative">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-400" />
                <input
                  type="text"
                  placeholder="جستجوی محصول..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2.5 pr-10 rounded-xl bg-navy-800/50 border border-navy-700 text-white placeholder-navy-400 focus:outline-none focus:border-gold-500/50 focus:ring-2 focus:ring-gold-500/20 transition-all duration-200 text-sm"
                />
                {searchTerm && (
                  <button
                    onClick={clearSearch}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-400 hover:text-navy-200 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-2 md:gap-3">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategoryChange(category.id)}
                  className={`
                    group relative px-4 md:px-5 py-2 rounded-xl font-medium transition-all duration-200 text-sm
                    ${selectedCategory === category.id
                      ? "bg-gold-500 text-navy-950 shadow-lg shadow-gold-500/20"
                      : "bg-navy-800/50 text-navy-300 border border-navy-700 hover:bg-navy-700/50 hover:border-navy-600 hover:text-white"
                    }
                  `}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base">{category.icon}</span>
                    <span className="hidden sm:inline">{category.name}</span>
                    <span className="sm:hidden">{category.name.slice(0, 3)}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <section className="container mx-auto px-4 py-8 md:py-12">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <div className="max-w-sm mx-auto">
                <div className="text-6xl mb-6">🔍</div>
                <h3 className="text-2xl font-semibold text-white mb-2">محصولی یافت نشد</h3>
                <p className="text-navy-300 text-sm leading-relaxed">
                  {searchTerm 
                    ? `هیچ محصولی با عبارت "${searchTerm}" یافت نشد`
                    : `هیچ محصولی در دسته ${selectedCategoryName} یافت نشد`}
                </p>
                {searchTerm && (
                  <button 
                    onClick={clearSearch}
                    className="mt-4 text-gold-400 hover:text-gold-300 transition-colors text-sm font-medium"
                  >
                    پاک کردن جستجو
                  </button>
                )}
              </div>
            </div>
          ) : (
            <>
              {/* Results count */}
              <div className="flex items-center justify-between mb-6 md:mb-8">
                <div className="flex items-center gap-2">
                  <span className="text-navy-400 text-sm">نمایش</span>
                  <span className="text-gold-400 font-semibold text-sm">{filteredProducts.length}</span>
                  <span className="text-navy-400 text-sm">محصول</span>
                  {selectedCategory !== "all" && (
                    <span className="text-navy-500 text-sm">در دسته {selectedCategoryName}</span>
                  )}
                  {searchTerm && (
                    <span className="text-navy-500 text-sm">برای "{searchTerm}"</span>
                  )}
                </div>
                <div className="text-navy-500 text-sm hidden sm:block">
                  صفحه {currentPage} از {totalPages}
                </div>
              </div>
              
              {/* Product Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                {currentProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-12">
                  <button
                    onClick={() => paginate(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`
                      p-2 rounded-xl transition-all duration-200
                      ${currentPage === 1
                        ? "text-navy-600 cursor-not-allowed"
                        : "text-navy-300 hover:text-white hover:bg-navy-800/50"
                      }
                    `}
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  
                  <div className="flex items-center gap-1">
                    {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                      let pageNum;
                      if (totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (currentPage <= 3) {
                        pageNum = i + 1;
                      } else if (currentPage >= totalPages - 2) {
                        pageNum = totalPages - 4 + i;
                      } else {
                        pageNum = currentPage - 2 + i;
                      }
                      
                      return (
                        <button
                          key={pageNum}
                          onClick={() => paginate(pageNum)}
                          className={`
                            w-9 h-9 rounded-xl font-medium text-sm transition-all duration-200
                            ${currentPage === pageNum
                              ? "bg-gold-500 text-navy-950 shadow-lg shadow-gold-500/20"
                              : "text-navy-300 hover:text-white hover:bg-navy-800/50"
                            }
                          `}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                  </div>
                  
                  <button
                    onClick={() => paginate(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={`
                      p-2 rounded-xl transition-all duration-200
                      ${currentPage === totalPages
                        ? "text-navy-600 cursor-not-allowed"
                        : "text-navy-300 hover:text-white hover:bg-navy-800/50"
                      }
                    `}
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}