// src/services/api.js
// Supabase-backed implementation. Public function names/signatures are kept
// identical to the previous axios-based version so existing components
// (Home, Product, ProductDetail, Cart, Register) do not need to change.
import supabase from '../lib/supabase';

// ==========================================================
// Internal helpers (not exported)
// ==========================================================

// Convert numeric/decimal fields that PostgREST may return as strings.
const normalizeProduct = (row) => {
  if (!row) return row;
  return {
    ...row,
    price: row.price !== null && row.price !== undefined ? Number(row.price) : 0,
  };
};

// Safe current auth user (never throws AuthSessionMissingError).
const getCurrentAuthUser = async () => {
  const { data: { session }, error } = await supabase.auth.getSession();
  if (error) return null;
  return session?.user || null;
};

// Finds the matching row in public.users for the logged-in Supabase Auth
// user, creating one if it doesn't exist yet (auth_user_id links the two).
// NOTE: requires the migration in supabase_migration.sql to have been run
// (adds users.auth_user_id).
const getInternalUser = async (authUser) => {
  if (!authUser) return null;

  const { data: existing, error } = await supabase
    .from('users')
    .select('*')
    .eq('auth_user_id', authUser.id)
    .maybeSingle();

  if (error) throw error;
  if (existing) return existing;

  const meta = authUser.user_metadata || {};
  const { data: created, error: insertError } = await supabase
    .from('users')
    .insert({
      auth_user_id: authUser.id,
      fullname: meta.fullname || authUser.email || 'کاربر',
      phone: meta.phone || null,
      email: authUser.email,
      password: 'MANAGED_BY_SUPABASE_AUTH',
    })
    .select()
    .single();

  if (insertError) throw insertError;
  return created;
};

// Returns the internal integer user id for the currently logged-in user,
// or null if nobody is logged in.
const requireInternalUserId = async () => {
  const authUser = await getCurrentAuthUser();
  if (!authUser) return null;
  const internalUser = await getInternalUser(authUser);
  return internalUser?.id || null;
};

// Finds (or creates) the active cart row for a given internal user id.
const getOrCreateCart = async (userId) => {
  const { data: cart, error } = await supabase
    .from('carts')
    .select('*')
    .eq('user_id', userId)
    .eq('status', 'active')
    .maybeSingle();

  if (error) throw error;
  if (cart) return cart;

  const { data: newCart, error: insertErr } = await supabase
    .from('carts')
    .insert({ user_id: userId, status: 'active' })
    .select()
    .single();

  if (insertErr) throw insertErr;
  return newCart;
};

// Loads cart_items joined with products and normalizes into the shape
// Cart.js (card.js) expects: { id, product_id, image, name, price, color, quantity }
const loadCartItems = async (cartId) => {
  const { data, error } = await supabase
    .from('cart_items')
    .select('*, products(*)')
    .eq('cart_id', cartId)
    .order('id');

  if (error) throw error;

  return (data || []).map((item) => ({
    id: item.id,
    product_id: item.product_id,
    name: item.products?.name || '',
    image: item.products?.images || null,
    price: Number(item.price),
    color: item.selected_color || null,
    quantity: item.quantity,
  }));
};

// ==========================================================
// محصولات (Products)
// ==========================================================

export const getAllProducts = async () => {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('id', { ascending: true });

  if (error) {
    console.error('خطا در دریافت محصولات:', error);
    throw error;
  }
  return (data || []).map(normalizeProduct);
};

export const getProductById = async (id) => {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error(`خطا در دریافت محصول ${id}:`, error);
    throw error;
  }
  return normalizeProduct(data);
};

export const getProductsByCategory = async (category) => {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('category', category)
    .order('id', { ascending: true });

  if (error) {
    console.error(`خطا در دریافت محصولات دسته ${category}:`, error);
    return [];
  }
  return (data || []).map(normalizeProduct);
};

export const getAllCategories = async () => {
  try {
    const { data, error } = await supabase.from('products').select('category');
    if (error) throw error;
    const unique = [...new Set((data || []).map((r) => r.category).filter(Boolean))];
    return unique.length > 0 ? unique : ['توپ', 'پوشاک', 'مایو', 'اسکوتر', 'بدنسازی'];
  } catch (error) {
    console.error('خطا در دریافت دسته‌بندی‌ها:', error);
    return ['توپ', 'پوشاک', 'مایو', 'اسکوتر', 'بدنسازی'];
  }
};

export const getNewProducts = async () => {
  try {
    const products = await getAllProducts();
    return [...products].sort((a, b) => b.id - a.id).slice(0, 8);
  } catch (error) {
    console.error('خطا در دریافت محصولات جدید:', error);
    return [];
  }
};

export const getDiscountedProducts = async () => {
  try {
    const products = await getAllProducts();
    return products.filter((p) => p.id % 2 === 1).slice(0, 8);
  } catch (error) {
    console.error('خطا در دریافت محصولات تخفیف‌دار:', error);
    return [];
  }
};

export const getPopularProducts = async () => {
  try {
    const products = await getAllProducts();
    const popularCategories = ['توپ', 'پوشاک', 'بدنسازی'];
    return products.filter((p) => popularCategories.includes(p.category)).slice(0, 8);
  } catch (error) {
    console.error('خطا در دریافت محصولات پرفروش:', error);
    return [];
  }
};

// ==========================================================
// کاربران / احراز هویت (Auth)
// ==========================================================

export const register = async ({ fullname, phone, email, password }) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { fullname, phone },
    },
  });

  if (error) {
    console.error('خطا در ثبت نام:', error);
    throw new Error(error.message);
  }

  // Best-effort: create/link the profile row right away so cart/orders work
  // immediately, even before email confirmation flows (if enabled) settle.
  if (data?.user) {
    try {
      await getInternalUser(data.user);
    } catch (profileError) {
      console.error('خطا در ایجاد پروفایل کاربر:', profileError);
    }
  }

  return data;
};

export const login = async ({ email, password }) => {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    console.error('خطا در ورود:', error);
    throw new Error(error.message);
  }
  return data;
};

export const logout = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) console.error('خطا در خروج:', error);
};

// NOTE: this is now async (Supabase sessions are async). If any component
// not included in this review (e.g. Header.js) calls this synchronously,
// it will need a small update to `await` it.
export const getCurrentUser = async () => {
  return await getCurrentAuthUser();
};

// NOTE: this is now async. card.js already does `await isAuthenticated()`
// correctly. product.js (ProductDetail) used it synchronously and has been
// patched to await it.
export const isAuthenticated = async () => {
  const user = await getCurrentAuthUser();
  return !!user;
};

// ==========================================================
// سبد خرید (Cart)
// ==========================================================

export const getCart = async () => {
  try {
    const userId = await requireInternalUserId();
    if (!userId) {
      return { items: [], subtotal: 0, total: 0 };
    }

    const cart = await getOrCreateCart(userId);
    const items = await loadCartItems(cart.id);
    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

    return { items, subtotal, total: subtotal };
  } catch (error) {
    console.error('خطا در دریافت سبد خرید:', error);
    return { items: [], subtotal: 0, total: 0 };
  }
};

export const addToCart = async (productId, quantity, color) => {
  const userId = await requireInternalUserId();
  if (!userId) {
    throw new Error('برای افزودن به سبد خرید ابتدا وارد حساب کاربری خود شوید');
  }

  const cart = await getOrCreateCart(userId);

  const { data: product, error: productError } = await supabase
    .from('products')
    .select('price')
    .eq('id', productId)
    .single();
  if (productError) throw productError;

  const { data: existingItem, error: findError } = await supabase
    .from('cart_items')
    .select('*')
    .eq('cart_id', cart.id)
    .eq('product_id', productId)
    .eq('selected_color', color || null)
    .maybeSingle();
  if (findError) throw findError;

  if (existingItem) {
    const { error: updateError } = await supabase
      .from('cart_items')
      .update({ quantity: existingItem.quantity + quantity })
      .eq('id', existingItem.id);
    if (updateError) throw updateError;
  } else {
    const { error: insertError } = await supabase.from('cart_items').insert({
      cart_id: cart.id,
      product_id: productId,
      quantity,
      price: product.price,
      selected_color: color || null,
    });
    if (insertError) throw insertError;
  }

  return await getCart();
};

export const updateCartItem = async (itemId, quantity) => {
  const { error } = await supabase
    .from('cart_items')
    .update({ quantity })
    .eq('id', itemId);
  if (error) {
    console.error('خطا در بروزرسانی سبد خرید:', error);
    throw error;
  }
  return await getCart();
};

export const removeFromCart = async (itemId) => {
  const { error } = await supabase.from('cart_items').delete().eq('id', itemId);
  if (error) {
    console.error('خطا در حذف از سبد خرید:', error);
    throw error;
  }
  return await getCart();
};

export const clearCart = async () => {
  const userId = await requireInternalUserId();
  if (!userId) return { items: [], subtotal: 0, total: 0 };

  const cart = await getOrCreateCart(userId);
  const { error } = await supabase.from('cart_items').delete().eq('cart_id', cart.id);
  if (error) {
    console.error('خطا در خالی کردن سبد خرید:', error);
    throw error;
  }
  return { items: [], subtotal: 0, total: 0 };
};

// ==========================================================
// کدهای تخفیف (Discount codes)
// ==========================================================

export const validateDiscountCode = async (code) => {
  try {
    const trimmed = (code || '').trim();
    if (!trimmed) {
      return { valid: false, message: 'کد تخفیف را وارد کنید' };
    }

    const { data: discount, error } = await supabase
      .from('discount_codes')
      .select('*')
      .eq('code', trimmed)
      .maybeSingle();

    if (error) throw error;
    if (!discount) {
      return { valid: false, message: 'کد تخفیف نامعتبر است' };
    }
    if (!discount.is_active) {
      return { valid: false, message: 'این کد تخفیف غیرفعال است' };
    }

    const today = new Date();
    if (discount.start_date && new Date(discount.start_date) > today) {
      return { valid: false, message: 'این کد تخفیف هنوز فعال نشده است' };
    }
    if (discount.end_date && new Date(discount.end_date) < today) {
      return { valid: false, message: 'مهلت استفاده از این کد تخفیف به پایان رسیده است' };
    }
    if (discount.max_usage && discount.max_usage > 0 && discount.used_count >= discount.max_usage) {
      return { valid: false, message: 'ظرفیت استفاده از این کد تخفیف تکمیل شده است' };
    }

    if (discount.min_purchase_amount && Number(discount.min_purchase_amount) > 0) {
      const cart = await getCart();
      if (cart.subtotal < Number(discount.min_purchase_amount)) {
        return {
          valid: false,
          message: `حداقل مبلغ خرید برای این کد ${Number(discount.min_purchase_amount).toLocaleString()} تومان است`,
        };
      }
    }

    return { valid: true, percent: discount.discount_percent, discountPercent: discount.discount_percent };
  } catch (error) {
    console.error('خطا در اعتبارسنجی کد تخفیف:', error);
    return { valid: false, message: 'خطا در ارتباط با سرور' };
  }
};

// ==========================================================
// نهایی کردن خرید (Checkout)
// ==========================================================

const generateOrderNumber = () =>
  `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

export const checkout = async (shippingAddress) => {
  const userId = await requireInternalUserId();
  if (!userId) {
    throw new Error('برای ثبت سفارش ابتدا وارد حساب کاربری خود شوید');
  }

  const {
    items = [],
    subtotal = 0,
    discountAmount = 0,
    total = 0,
    discountCode,
    fullname,
    phone,
    address,
    city,
    postalCode,
  } = shippingAddress;

  if (!items.length) {
    throw new Error('سبد خرید خالی است');
  }

  const orderNumber = generateOrderNumber();

  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert({
      user_id: userId,
      order_number: orderNumber,
      total_amount: subtotal,
      discount_amount: discountAmount,
      final_amount: total,
      status: 'pending',
      shipping_address: JSON.stringify({ fullname, phone, address, city, postalCode }),
    })
    .select()
    .single();

  if (orderError) {
    console.error('خطا در ثبت سفارش:', orderError);
    throw orderError;
  }

  const orderItemsPayload = items.map((item) => ({
    order_id: order.id,
    product_id: item.product_id,
    product_name: item.name,
    quantity: item.quantity,
    price: item.price,
    total: item.price * item.quantity,
    selected_color: item.color || null,
  }));

  const { error: orderItemsError } = await supabase.from('order_items').insert(orderItemsPayload);
  if (orderItemsError) {
    console.error('خطا در ثبت اقلام سفارش:', orderItemsError);
    throw orderItemsError;
  }

  // Only now that order + order_items succeeded, clear the cart.
  await clearCart();

  // Bump discount usage only after a successful order (not on validation).
  if (discountCode) {
    try {
      const { data: discount } = await supabase
        .from('discount_codes')
        .select('id, used_count')
        .eq('code', discountCode.trim())
        .maybeSingle();
      if (discount) {
        await supabase
          .from('discount_codes')
          .update({ used_count: (discount.used_count || 0) + 1 })
          .eq('id', discount.id);
      }
    } catch (discountError) {
      console.error('خطا در بروزرسانی شمارش استفاده از کد تخفیف:', discountError);
    }
  }

  return { orderNumber, order };
};

export default supabase;
