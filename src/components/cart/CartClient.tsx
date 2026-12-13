'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Toast from '@/components/toastify/Toast';
import {
  getCart,
  updateCartItem,
  removeFromCart,
  checkout,
  isAuthenticated,
  validateDiscountCode,
} from '@/services/api';
import type { CartItem, ShippingAddress, ToastType } from '@/types';

export default function CartClient() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [discountCode, setDiscountCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [subtotal, setSubtotal] = useState(0);
  const [total, setTotal] = useState(0);
  const [toast, setToast] = useState<{ show: boolean; message: string; type: ToastType }>({
    show: false,
    message: '',
    type: 'success',
  });
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [shippingAddress, setShippingAddress] = useState<ShippingAddress>({
    fullname: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
  });
  const [selectedItems, setSelectedItems] = useState<number[]>([]);

  const showToastMessage = useCallback((message: string, type: ToastType = 'success') => {
    setToast({ show: true, message, type });
  }, []);

  const fetchCart = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getCart();
      setCartItems(data.items || []);
      setSubtotal(data.subtotal || 0);
      setSelectedItems((data.items || []).map((item) => item.id));
      if ((data.items || []).length === 0) {
        setDiscountPercent(0);
        setDiscountCode('');
      }
    } catch (error) {
      console.error('خطا:', error);
      showToastMessage('خطا در دریافت سبد خرید', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToastMessage]);

  useEffect(() => {
    const loadCart = async () => {
      const authenticated = await isAuthenticated();
      if (!authenticated) {
        setCartItems([]);
        setSubtotal(0);
        setSelectedItems([]);
        setLoading(false);
        return;
      }
      fetchCart();
    };
    loadCart();
  }, [fetchCart]);

  useEffect(() => {
    const discountAmount = (subtotal * discountPercent) / 100;
    setTotal(subtotal - discountAmount);
  }, [subtotal, discountPercent]);

  useEffect(() => {
    if (cartItems.length === 0 && discountPercent > 0) {
      setDiscountPercent(0);
      setDiscountCode('');
    }
  }, [cartItems, discountPercent]);

  const updateQuantity = async (itemId: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    setLoading(true);
    try {
      await updateCartItem(itemId, newQuantity);
      await fetchCart();
      showToastMessage('تعداد محصول بروزرسانی شد', 'success');
    } catch {
      showToastMessage('خطا در بروزرسانی', 'error');
    } finally {
      setLoading(false);
    }
  };

  const removeItem = async (itemId: number) => {
    setLoading(true);
    try {
      await removeFromCart(itemId);
      await fetchCart();
      showToastMessage('محصول از سبد خرید حذف شد', 'success');
    } catch {
      showToastMessage('خطا در حذف محصول', 'error');
    } finally {
      setLoading(false);
    }
  };

  const toggleSelectItem = (itemId: number) => {
    setSelectedItems((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
  };

  const toggleSelectAll = () => {
    if (selectedItems.length === cartItems.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(cartItems.map((item) => item.id));
    }
  };

  const applyDiscount = async () => {
    if (!discountCode.trim()) {
      showToastMessage('لطفا کد تخفیف را وارد کنید', 'warning');
      return;
    }

    if (discountPercent > 0) {
      showToastMessage('قبلاً کد تخفیف اعمال شده است', 'warning');
      return;
    }

    setLoading(true);
    try {
      const result = await validateDiscountCode(discountCode);

      if (result.valid) {
        const percent = result.percent || result.discountPercent || 0;
        setDiscountPercent(percent);
        showToastMessage(`کد تخفیف اعمال شد! ${percent}% تخفیف`, 'success');
        setDiscountCode('');
      } else {
        showToastMessage(result.message || 'کد تخفیف نامعتبر است', 'error');
        setDiscountPercent(0);
      }
    } catch (error) {
      console.error('خطا:', error);
      showToastMessage('خطا در اعتبارسنجی کد تخفیف', 'error');
      setDiscountPercent(0);
    } finally {
      setLoading(false);
    }
  };

  const removeDiscount = () => {
    setDiscountPercent(0);
    setDiscountCode('');
    showToastMessage('تخفیف حذف شد', 'success');
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !shippingAddress.fullname ||
      !shippingAddress.phone ||
      !shippingAddress.city ||
      !shippingAddress.address
    ) {
      showToastMessage('لطفا تمام فیلدهای اجباری را پر کنید', 'warning');
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        ...shippingAddress,
        items: cartItems.filter((item) => selectedItems.includes(item.id)),
        subtotal,
        discountPercent,
        discountAmount: (subtotal * discountPercent) / 100,
        total,
        discountCode: discountCode || null,
      };

      await checkout(orderData);
      showToastMessage('سفارش شما با موفقیت ثبت شد!', 'success');

      setTimeout(() => {
        router.push('/');
      }, 2000);
    } catch (error) {
      console.error('خطا:', error);
      showToastMessage('خطا در ثبت سفارش', 'error');
    } finally {
      setLoading(false);
    }
  };

  const selectedTotal = cartItems
    .filter((item) => selectedItems.includes(item.id))
    .reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (loading && cartItems.length === 0) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-gray-600" />
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <Toast
        isVisible={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast((prev) => ({ ...prev, show: false }))}
      />

      <main className="min-h-screen mt-16 sm:mt-20 bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 py-6 sm:py-8 px-3 sm:px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="text-sm text-gray-500 mb-4 flex items-center gap-2">
            <span onClick={() => router.push('/')} className="hover:text-gray-700 cursor-pointer">
              خانه
            </span>
            <span>›</span>
            <span className="text-gray-700 font-medium">سبد خرید</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
            <span className="bg-gray-800 text-white p-2 rounded-xl">🛒</span>
            <span>سبد خرید</span>
            <span className="text-sm font-normal text-gray-500 bg-gray-200 px-3 py-1 rounded-full">
              {cartItems.length} کالا
            </span>
          </h1>

          {cartItems.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-200">
              <div className="text-7xl mb-4">🛒</div>
              <p className="text-gray-500 text-xl">سبد خرید شما خالی است!</p>
              <p className="text-gray-400 text-sm mt-2">برای خرید به صفحه محصولات بروید</p>
              <button
                type="button"
                onClick={() => router.push('/products')}
                className="mt-6 bg-gray-800 hover:bg-gray-900 text-white px-8 py-3 rounded-xl font-medium transition-all duration-300 hover:shadow-lg hover:shadow-gray-800/20 active:scale-95"
              >
                مشاهده محصولات
              </button>
            </div>
          ) : !showAddressForm ? (
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="lg:w-2/3">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                  <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50">
                    <div className="flex items-center gap-3">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedItems.length === cartItems.length && cartItems.length > 0}
                          onChange={toggleSelectAll}
                          className="w-4 h-4 accent-gray-700 rounded border-gray-300 cursor-pointer"
                        />
                        <span className="text-sm font-medium text-gray-700">انتخاب همه</span>
                      </label>
                      <span className="text-xs text-gray-400">({cartItems.length} کالا)</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm('آیا از حذف همه کالاها مطمئنید؟')) {
                          cartItems.forEach((item) => removeItem(item.id));
                        }
                      }}
                      className="text-sm text-gray-400 hover:text-red-500 transition-colors"
                    >
                      حذف همه
                    </button>
                  </div>

                  <div className="divide-y divide-gray-100">
                    {cartItems.map((item) => (
                      <div key={item.id} className="p-4 hover:bg-gray-50/50 transition-colors">
                        <div className="flex items-start gap-4">
                          <label className="flex items-center h-full pt-1">
                            <input
                              type="checkbox"
                              checked={selectedItems.includes(item.id)}
                              onChange={() => toggleSelectItem(item.id)}
                              className="w-4 h-4 accent-gray-700 rounded border-gray-300 cursor-pointer"
                            />
                          </label>
                          <img
                            src={item.image || '/images/product/default.jpg'}
                            alt={item.name}
                            className="w-24 h-24 object-cover rounded-xl bg-gray-100 flex-shrink-0"
                            onError={(e) => {
                              e.currentTarget.src =
                                'https://placehold.co/100x100/e5e7eb/6b7280?text=No+Image';
                            }}
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                              <div>
                                <h3 className="text-base font-medium text-gray-800 line-clamp-2">
                                  {item.name}
                                </h3>
                                {item.color && (
                                  <p className="text-sm text-gray-500 mt-1">رنگ: {item.color}</p>
                                )}
                              </div>
                              <div className="text-left sm:text-right flex-shrink-0">
                                <p className="text-lg font-bold text-gray-800">
                                  {item.price.toLocaleString()}{' '}
                                  <span className="text-sm font-normal text-gray-400">تومان</span>
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center justify-between mt-3">
                              <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  disabled={loading}
                                  className="w-8 h-8 rounded-lg hover:bg-gray-200 text-gray-600 font-bold transition-colors disabled:opacity-50"
                                >
                                  +
                                </button>
                                <span className="w-10 text-center text-gray-800 font-medium">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  disabled={loading || item.quantity <= 1}
                                  className="w-8 h-8 rounded-lg hover:bg-gray-200 text-gray-600 font-bold transition-colors disabled:opacity-50"
                                >
                                  −
                                </button>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeItem(item.id)}
                                disabled={loading}
                                className="text-gray-400 hover:text-red-500 transition-colors p-1.5 hover:bg-red-50 rounded-lg"
                              >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={1.5}
                                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                  />
                                </svg>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:w-1/3">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sticky top-20">
                  <h2 className="text-lg font-bold text-gray-800 mb-4 pb-3 border-b border-gray-200">
                    جزئیات سفارش
                  </h2>

                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between text-gray-600">
                      <span>قیمت کالاها ({selectedItems.length} کالا)</span>
                      <span>{selectedTotal.toLocaleString()} تومان</span>
                    </div>

                    <div className="flex justify-between text-gray-600">
                      <span>هزینه ارسال</span>
                      <span className="text-green-600">رایگان</span>
                    </div>

                    {discountPercent > 0 && (
                      <div className="flex justify-between text-green-700 bg-green-50 p-2 rounded-lg">
                        <div className="flex items-center gap-2">
                          <span>تخفیف ({discountPercent}%)</span>
                          <button
                            type="button"
                            onClick={removeDiscount}
                            className="text-gray-400 hover:text-red-500 text-xs"
                          >
                            ✕
                          </button>
                        </div>
                        <span>
                          - {Math.floor((selectedTotal * discountPercent) / 100).toLocaleString()} تومان
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between text-lg font-bold text-gray-800 pt-3 border-t border-gray-200">
                      <span>مجموع</span>
                      <span>
                        {Math.floor(selectedTotal - (selectedTotal * discountPercent) / 100).toLocaleString()} تومان
                      </span>
                    </div>
                  </div>

                  <div className="mt-5">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={discountCode}
                        onChange={(e) => setDiscountCode(e.target.value)}
                        placeholder="کد تخفیف"
                        className="flex-1 px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent text-sm bg-gray-50 hover:bg-white transition-colors"
                        disabled={discountPercent > 0 || loading}
                        dir="ltr"
                      />
                      <button
                        type="button"
                        onClick={applyDiscount}
                        disabled={discountPercent > 0 || loading || !discountCode.trim()}
                        className="bg-gray-800 hover:bg-gray-900 text-white px-5 py-2.5 rounded-xl font-medium transition-all duration-300 hover:shadow-lg hover:shadow-gray-800/20 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                      >
                        {loading ? '...' : 'اعمال'}
                      </button>
                    </div>
                    {discountPercent > 0 && (
                      <p className="text-green-600 text-xs mt-2 flex items-center gap-1">
                        <span>✓</span>
                        <span>کد تخفیف با موفقیت اعمال شد</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (selectedItems.length === 0) {
                        showToastMessage('لطفاً حداقل یک کالا را انتخاب کنید', 'warning');
                        return;
                      }
                      setShowAddressForm(true);
                    }}
                    disabled={loading}
                    className="w-full mt-5 bg-gray-800 hover:bg-gray-900 text-white font-medium py-3.5 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-gray-800/20 active:scale-95 disabled:opacity-50"
                  >
                    ادامه فرآیند خرید
                  </button>

                  <button
                    type="button"
                    onClick={() => router.push('/products')}
                    className="w-full mt-2 text-gray-500 hover:text-gray-700 text-sm font-medium py-2 transition-colors"
                  >
                    ← ادامه خرید
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-2xl mx-auto">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200">
                  <div className="bg-gray-800 text-white p-2.5 rounded-xl">📦</div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-800">اطلاعات ارسال</h2>
                    <p className="text-sm text-gray-500">لطفاً اطلاعات خود را وارد کنید</p>
                  </div>
                </div>

                <div className="mb-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">تعداد کالا:</span>
                    <span className="font-medium text-gray-800">{selectedItems.length} عدد</span>
                  </div>
                  <div className="flex justify-between text-sm mt-1">
                    <span className="text-gray-600">مبلغ قابل پرداخت:</span>
                    <span className="font-bold text-gray-800">
                      {Math.floor(selectedTotal - (selectedTotal * discountPercent) / 100).toLocaleString()} تومان
                    </span>
                  </div>
                </div>

                <form onSubmit={handleCheckout} className="space-y-4">
                  <div>
                    <label className="block text-gray-700 font-medium text-sm mb-1.5">
                      نام و نام خانوادگی <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent text-sm bg-gray-50 hover:bg-white transition-colors"
                      value={shippingAddress.fullname}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, fullname: e.target.value })}
                      placeholder="مثال: علی رضایی"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium text-sm mb-1.5">
                      شماره تماس <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent text-sm bg-gray-50 hover:bg-white transition-colors"
                      value={shippingAddress.phone}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, phone: e.target.value })}
                      placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium text-sm mb-1.5">
                      شهر <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent text-sm bg-gray-50 hover:bg-white transition-colors"
                      value={shippingAddress.city}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                      placeholder="مثال: مشهد"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium text-sm mb-1.5">
                      آدرس کامل <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      required
                      rows={3}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent text-sm bg-gray-50 hover:bg-white transition-colors resize-none min-h-[90px]"
                      value={shippingAddress.address}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, address: e.target.value })}
                      placeholder="خیابان، پلاک، واحد، ..."
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium text-sm mb-1.5">
                      کد پستی
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent text-sm bg-gray-50 hover:bg-white transition-colors"
                      value={shippingAddress.postalCode || ''}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, postalCode: e.target.value })}
                      placeholder="کد پستی ۱۰ رقمی"
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 pt-3">
                    <button
                      type="button"
                      onClick={() => setShowAddressForm(false)}
                      className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl font-medium transition-all duration-300 active:scale-95"
                    >
                      بازگشت
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 bg-gray-800 hover:bg-gray-900 text-white py-3 rounded-xl font-medium transition-all duration-300 hover:shadow-lg hover:shadow-gray-800/20 active:scale-95 disabled:opacity-50"
                    >
                      {loading ? 'در حال ثبت...' : 'ثبت سفارش'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
