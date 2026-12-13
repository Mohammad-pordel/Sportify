'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  CreditCard,
  Loader2,
  LogOut,
  Mail,
  MapPin,
  Package,
  Phone,
  Save,
  ShoppingBag,
  ShoppingCart,
  Truck,
  User,
  XCircle,
  LayoutDashboard,
  Sparkles,
} from 'lucide-react';
import { getCart, getUserOrders, getUserProfile, logout, updateUserProfile } from '@/services/api';
import type { Order, ShippingAddress, ToastType, UserProfile } from '@/types';

interface UserDashboardProps {
  onLogout: () => void;
  showToast: (message: string, type?: ToastType) => void;
}

type DashboardTab = 'overview' | 'orders' | 'profile';

const STATUS_META: Record<
  string,
  { label: string; badgeClass: string; icon: React.ReactNode }
> = {
  pending: {
    label: 'در انتظار بررسی',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
    icon: <Clock className="w-3.5 h-3.5" />,
  },
  processing: {
    label: 'در حال پردازش',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
    icon: <Package className="w-3.5 h-3.5" />,
  },
  shipped: {
    label: 'ارسال شده',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    icon: <Truck className="w-3.5 h-3.5" />,
  },
  delivered: {
    label: 'تحویل شده',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: <CheckCircle2 className="w-3.5 h-3.5" />,
  },
  cancelled: {
    label: 'لغو شده',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
    icon: <XCircle className="w-3.5 h-3.5" />,
  },
};

const formatPrice = (amount: number) => `${Number(amount || 0).toLocaleString('fa-IR')} تومان`;

const formatDate = (dateStr?: string) => {
  if (!dateStr) return '—';
  try {
    return new Intl.DateTimeFormat('fa-IR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(dateStr));
  } catch {
    return '—';
  }
};

const parseShippingAddress = (raw: string | ShippingAddress): ShippingAddress | null => {
  if (!raw) return null;
  if (typeof raw === 'object') return raw;
  try {
    return JSON.parse(raw) as ShippingAddress;
  } catch {
    return null;
  }
};

const getInitials = (name: string) => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'ک';
  if (parts.length === 1) return parts[0].slice(0, 2);
  return `${parts[0][0]}${parts[1][0]}`;
};

export default function UserDashboard({ onLogout, showToast }: UserDashboardProps) {
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [loading, setLoading] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [cartCount, setCartCount] = useState(0);

  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [expandedOrderId, setExpandedOrderId] = useState<number | null>(null);

  const [profileForm, setProfileForm] = useState({
    fullname: '',
    phone: '',
  });

  useEffect(() => {
    let mounted = true;

    const loadDashboardData = async () => {
      setLoading(true);
      try {
        const [userProfile, userOrders, cartData] = await Promise.all([
          getUserProfile(),
          getUserOrders(),
          getCart(),
        ]);

        if (!mounted) return;
        setProfile(userProfile);
        setOrders(userOrders);
        setCartCount(cartData.itemCount || 0);

        if (userProfile) {
          setProfileForm({
            fullname: userProfile.fullname || '',
            phone: userProfile.phone || '',
          });
        }
        if (userOrders.length > 0) {
          setExpandedOrderId(userOrders[0].id);
        }
      } catch (err) {
        console.error(err);
        if (mounted) {
          showToast('خطا در دریافت اطلاعات پنل کاربری', 'error');
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadDashboardData();
    return () => {
      mounted = false;
    };
  }, [showToast]);

  const stats = useMemo(() => {
    const totalOrders = orders.length;
    const activeOrders = orders.filter((o) =>
      ['pending', 'processing', 'shipped'].includes(o.status)
    ).length;
    const totalSpent = orders
      .filter((o) => o.status !== 'cancelled')
      .reduce((sum, o) => sum + Number(o.final_amount || 0), 0);

    return { totalOrders, activeOrders, totalSpent };
  }, [orders]);

  const filteredOrders = useMemo(() => {
    if (statusFilter === 'all') return orders;
    return orders.filter((o) => o.status === statusFilter);
  }, [orders, statusFilter]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileForm.fullname.trim()) {
      showToast('لطفاً نام و نام خانوادگی را وارد کنید', 'warning');
      return;
    }

    setSavingProfile(true);
    try {
      const updated = await updateUserProfile({
        fullname: profileForm.fullname,
        phone: profileForm.phone,
      });
      setProfile(updated);
      showToast('اطلاعات حساب کاربری با موفقیت بروزرسانی شد', 'success');
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'خطا در بروزرسانی اطلاعات';
      showToast(msg, 'error');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleLogoutClick = async () => {
    setLoggingOut(true);
    try {
      await logout();
      showToast('با موفقیت از حساب کاربری خارج شدید', 'success');
      onLogout();
    } catch {
      showToast('خطا در خروج از حساب کاربری', 'error');
    } finally {
      setLoggingOut(false);
    }
  };

  if (loading) {
    return (
      <div className="w-full max-w-5xl mx-auto">
        <div className="bg-white/95 rounded-3xl border border-slate-200/80 p-8 shadow-sm animate-pulse space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-slate-200" />
            <div className="space-y-2 flex-1">
              <div className="h-5 w-44 bg-slate-200 rounded-lg" />
              <div className="h-4 w-64 bg-slate-100 rounded-lg" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="h-24 rounded-2xl bg-slate-100" />
            ))}
          </div>
          <div className="h-56 rounded-2xl bg-slate-100" />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6" dir="rtl">
      {/* Top Profile Banner */}
      <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-[0_20px_50px_-12px_rgba(15,23,42,0.08)] border border-slate-200/80 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-700 text-yellow-400 flex items-center justify-center text-xl sm:text-2xl font-bold shadow-lg shadow-slate-900/15 shrink-0">
              {getInitials(profile?.fullname || 'کاربر')}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                  {profile?.fullname || 'کاربر گرامی'}
                </h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium">
                  <Sparkles className="w-3 h-3" />
                  حساب فعال
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-slate-500">
                {profile?.email && (
                  <span className="inline-flex items-center gap-1.5" dir="ltr">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    {profile.email}
                  </span>
                )}
                {profile?.phone && (
                  <span className="inline-flex items-center gap-1.5" dir="ltr">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    {profile.phone}
                  </span>
                )}
                {profile?.created_at && (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    عضویت از {formatDate(profile.created_at)}
                  </span>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogoutClick}
            disabled={loggingOut}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-rose-200 bg-rose-50/70 text-rose-700 hover:bg-rose-100 text-sm font-semibold transition-colors disabled:opacity-60 self-start sm:self-center"
          >
            {loggingOut ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <LogOut className="w-4 h-4" />
            )}
            خروج از حساب
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'overview'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-slate-100/80 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            نمای کلی
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'orders'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-slate-100/80 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
            }`}
          >
            <Package className="w-4 h-4" />
            سفارش‌های من
            <span
              className={`px-2 py-0.5 rounded-full text-xs ${
                activeTab === 'orders'
                  ? 'bg-yellow-400 text-slate-900'
                  : 'bg-white text-slate-700'
              }`}
            >
              {orders.length.toLocaleString('fa-IR')}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'profile'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-slate-100/80 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
            }`}
          >
            <User className="w-4 h-4" />
            اطلاعات حساب کاربری
          </button>
        </div>
      </div>

      {/* Tab Content: Overview */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-slate-500">کل سفارش‌ها</span>
                <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl font-bold text-slate-900">
                {stats.totalOrders.toLocaleString('fa-IR')}
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-slate-500">سفارش‌های فعال</span>
                <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Clock className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl font-bold text-slate-900">
                {stats.activeOrders.toLocaleString('fa-IR')}
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-slate-500">مجموع خریدها</span>
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <CreditCard className="w-4 h-4" />
                </div>
              </div>
              <p className="text-lg font-bold text-slate-900">
                {formatPrice(stats.totalSpent)}
              </p>
            </div>

            <Link
              href="/cart"
              className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm hover:border-yellow-400 transition-colors group"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-slate-500">سبد خرید فعلی</span>
                <div className="w-9 h-9 rounded-xl bg-yellow-50 text-yellow-600 flex items-center justify-center group-hover:bg-yellow-400 group-hover:text-slate-900 transition-colors">
                  <ShoppingCart className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl font-bold text-slate-900">
                {cartCount.toLocaleString('fa-IR')}{' '}
                <span className="text-sm font-normal text-slate-500">کالا</span>
              </p>
            </Link>
          </div>

          {/* Latest Order Preview */}
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base sm:text-lg font-bold text-slate-900">آخرین سفارش</h2>
              {orders.length > 0 && (
                <button
                  type="button"
                  onClick={() => setActiveTab('orders')}
                  className="text-xs sm:text-sm font-semibold text-yellow-600 hover:text-yellow-700"
                >
                  مشاهده همه سفارش‌ها
                </button>
              )}
            </div>

            {orders.length === 0 ? (
              <div className="text-center py-10 px-4 rounded-2xl bg-slate-50 border border-dashed border-slate-200">
                <Package className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                <p className="text-sm font-medium text-slate-700 mb-1">
                  هنوز سفارشی ثبت نکرده‌اید
                </p>
                <p className="text-xs text-slate-500 mb-4">
                  محصولات ورزشی مورد نیاز خود را بررسی کنید و اولین سفارش خود را ثبت نمایید.
                </p>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
                >
                  مشاهده محصولات
                </Link>
              </div>
            ) : (
              (() => {
                const latest = orders[0];
                const meta = STATUS_META[latest.status] || STATUS_META.pending;
                return (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50/80 border border-slate-200/70">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5">
                        <span className="text-sm font-bold text-slate-900" dir="ltr">
                          {latest.order_number}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-xs font-medium ${meta.badgeClass}`}
                        >
                          {meta.icon}
                          {meta.label}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">
                        تاریخ ثبت: {formatDate(latest.created_at)} •{' '}
                        {(latest.order_items?.length || 0).toLocaleString('fa-IR')} قلم کالا
                      </p>
                    </div>
                    <div className="flex items-center justify-between sm:justify-end gap-4">
                      <span className="text-sm font-bold text-slate-900">
                        {formatPrice(latest.final_amount)}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setExpandedOrderId(latest.id);
                          setActiveTab('orders');
                        }}
                        className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
                      >
                        جزئیات
                      </button>
                    </div>
                  </div>
                );
              })()
            )}
          </div>
        </div>
      )}

      {/* Tab Content: Orders */}
      {activeTab === 'orders' && (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-lg font-bold text-slate-900">تاریخچه سفارش‌ها</h2>
            <div className="flex flex-wrap gap-1.5">
              {[
                { key: 'all', label: 'همه' },
                { key: 'pending', label: 'در انتظار' },
                { key: 'processing', label: 'در حال پردازش' },
                { key: 'shipped', label: 'ارسال شده' },
                { key: 'delivered', label: 'تحویل شده' },
                { key: 'cancelled', label: 'لغو شده' },
              ].map((filter) => (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setStatusFilter(filter.key)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                    statusFilter === filter.key
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {filteredOrders.length === 0 ? (
            <div className="text-center py-12 px-4 rounded-2xl bg-slate-50 border border-dashed border-slate-200">
              <Package className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <p className="text-sm font-medium text-slate-700 mb-1">
                سفارشی با این وضعیت یافت نشد
              </p>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 mt-3 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
              >
                رفتن به فروشگاه
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map((order) => {
                const meta = STATUS_META[order.status] || STATUS_META.pending;
                const isExpanded = expandedOrderId === order.id;
                const shipping = parseShippingAddress(order.shipping_address);

                return (
                  <div
                    key={order.id}
                    className="rounded-2xl border border-slate-200/80 overflow-hidden transition-all"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedOrderId(isExpanded ? null : order.id)}
                      className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 bg-slate-50/60 hover:bg-slate-50 transition-colors text-right"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="text-sm font-bold text-slate-900" dir="ltr">
                            {order.order_number}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-xs font-medium ${meta.badgeClass}`}
                          >
                            {meta.icon}
                            {meta.label}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500">
                          ثبت شده در {formatDate(order.created_at)} •{' '}
                          {(order.order_items?.length || 0).toLocaleString('fa-IR')} محصول
                        </p>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4">
                        <div className="text-left sm:text-right">
                          <span className="block text-[11px] text-slate-400">مبلغ نهایی</span>
                          <span className="text-sm font-bold text-slate-900">
                            {formatPrice(order.final_amount)}
                          </span>
                        </div>
                        {isExpanded ? (
                          <ChevronUp className="w-5 h-5 text-slate-400" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-slate-400" />
                        )}
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="p-4 sm:p-5 bg-white border-t border-slate-100 space-y-5">
                        {/* Ordered Items */}
                        <div>
                          <h3 className="text-xs font-bold text-slate-700 mb-3">
                            محصولات سفارش داده شده
                          </h3>
                          <div className="divide-y divide-slate-100 rounded-xl border border-slate-100">
                            {(order.order_items || []).map((item) => (
                              <div
                                key={item.id}
                                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 text-xs sm:text-sm"
                              >
                                <div className="space-y-0.5">
                                  <p className="font-semibold text-slate-800">
                                    {item.product_name}
                                  </p>
                                  <div className="flex items-center gap-3 text-xs text-slate-500">
                                    <span>
                                      تعداد: {Number(item.quantity).toLocaleString('fa-IR')}
                                    </span>
                                    {item.selected_color && (
                                      <span>رنگ: {item.selected_color}</span>
                                    )}
                                    <span>قیمت واحد: {formatPrice(item.price)}</span>
                                  </div>
                                </div>
                                <span className="font-bold text-slate-900">
                                  {formatPrice(item.total)}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Shipping & Payment Summary */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {shipping && (
                            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5 text-xs">
                              <div className="flex items-center gap-1.5 font-bold text-slate-700 mb-1">
                                <MapPin className="w-4 h-4 text-slate-400" />
                                اطلاعات ارسال
                              </div>
                              <p className="text-slate-700">
                                تحویل‌گیرنده: <span className="font-medium">{shipping.fullname}</span>
                              </p>
                              <p className="text-slate-600">
                                شماره تماس: <span dir="ltr">{shipping.phone}</span>
                              </p>
                              <p className="text-slate-600">
                                آدرس: {shipping.city}، {shipping.address}
                                {shipping.postalCode ? ` (کد پستی: ${shipping.postalCode})` : ''}
                              </p>
                            </div>
                          )}

                          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2 text-xs">
                            <div className="flex items-center justify-between text-slate-600">
                              <span>جمع کل محصولات:</span>
                              <span>{formatPrice(order.total_amount)}</span>
                            </div>
                            <div className="flex items-center justify-between text-emerald-600">
                              <span>تخفیف:</span>
                              <span>{formatPrice(order.discount_amount)}</span>
                            </div>
                            <div className="flex items-center justify-between pt-2 border-t border-slate-200 font-bold text-slate-900 text-sm">
                              <span>مبلغ قابل پرداخت / نهایی:</span>
                              <span>{formatPrice(order.final_amount)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Tab Content: Profile */}
      {activeTab === 'profile' && (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 mb-1">اطلاعات حساب کاربری</h2>
          <p className="text-xs sm:text-sm text-slate-500 mb-6">
            می‌توانید نام و شماره تماس خود را برای ثبت سریع‌تر سفارش‌ها ویرایش کنید.
          </p>

          <form onSubmit={handleSaveProfile} className="max-w-xl space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                نام و نام خانوادگی
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={profileForm.fullname}
                  onChange={(e) =>
                    setProfileForm((prev) => ({ ...prev, fullname: e.target.value }))
                  }
                  placeholder="نام و نام خانوادگی"
                  className="w-full pr-10 pl-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-900 focus:bg-white focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                شماره موبایل
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  dir="ltr"
                  value={profileForm.phone}
                  onChange={(e) =>
                    setProfileForm((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  placeholder="09123456789"
                  className="w-full pr-10 pl-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-900 text-left focus:bg-white focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">ایمیل</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  dir="ltr"
                  disabled
                  value={profile?.email || ''}
                  className="w-full pr-10 pl-4 py-3 rounded-xl border border-slate-200 bg-slate-100 text-sm text-slate-500 text-left cursor-not-allowed"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={savingProfile}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold shadow-sm transition-all disabled:opacity-60"
              >
                {savingProfile ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Save className="w-4 h-4" />
                )}
                ذخیره تغییرات
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
