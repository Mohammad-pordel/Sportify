import type { User } from '@supabase/supabase-js';
import supabase from '@/lib/supabase';
import type {
  CartData,
  CartItem,
  CheckoutPayload,
  DiscountValidationResult,
  LoginPayload,
  Order,
  Product,
  RegisterPayload,
  UserProfile,
} from '@/types';

// ==========================================================
// Internal helpers
// ==========================================================

const normalizeProduct = (row: Record<string, unknown>): Product => {
  return {
    ...(row as unknown as Product),
    id: Number(row.id),
    name: String(row.name ?? ''),
    price: row.price !== null && row.price !== undefined ? Number(row.price) : 0,
  };
};

const getCurrentAuthUser = async (): Promise<User | null> => {
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession();
  if (error) return null;
  return session?.user ?? null;
};

interface InternalUserRow {
  id: number;
  auth_user_id: string;
  fullname: string;
  phone: string | null;
  email: string;
}

const getInternalUser = async (authUser: User | null): Promise<InternalUserRow | null> => {
  if (!authUser) return null;

  const { data: existing, error } = await supabase
    .from('users')
    .select('*')
    .eq('auth_user_id', authUser.id)
    .maybeSingle();

  if (error) throw error;
  if (existing) return existing as InternalUserRow;

  const meta = (authUser.user_metadata || {}) as { fullname?: string; phone?: string };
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
  return created as InternalUserRow;
};

const requireInternalUserId = async (): Promise<number | null> => {
  const authUser = await getCurrentAuthUser();
  if (!authUser) return null;
  const internalUser = await getInternalUser(authUser);
  return internalUser?.id ?? null;
};

interface CartRow {
  id: number;
  user_id: number;
  status: string;
}

const getOrCreateCart = async (userId: number): Promise<CartRow> => {
  const { data: cart, error } = await supabase
    .from('carts')
    .select('*')
    .eq('user_id', userId)
    .eq('status', 'active')
    .maybeSingle();

  if (error) throw error;
  if (cart) return cart as CartRow;

  const { data: newCart, error: insertErr } = await supabase
    .from('carts')
    .insert({ user_id: userId, status: 'active' })
    .select()
    .single();

  if (insertErr) throw insertErr;
  return newCart as CartRow;
};

interface CartItemJoinRow {
  id: number;
  product_id: number;
  price: number | string;
  selected_color: string | null;
  quantity: number;
  products: {
    name?: string;
    images?: string | null;
  } | null;
}

const loadCartItems = async (cartId: number): Promise<CartItem[]> => {
  const { data, error } = await supabase
    .from('cart_items')
    .select('*, products(*)')
    .eq('cart_id', cartId)
    .order('id');

  if (error) throw error;

  return ((data || []) as CartItemJoinRow[]).map((item) => ({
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

export const getAllProducts = async (): Promise<Product[]> => {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('id', { ascending: true });

  if (error) {
    console.error('خطا در دریافت محصولات:', error);
    throw error;
  }
  return (data || []).map((row) => normalizeProduct(row as Record<string, unknown>));
};

export const getProductById = async (id: number | string): Promise<Product> => {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error(`خطا در دریافت محصول ${id}:`, error);
    throw error;
  }
  return normalizeProduct(data as Record<string, unknown>);
};

export const getProductsByCategory = async (category: string): Promise<Product[]> => {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('category', category)
    .order('id', { ascending: true });

  if (error) {
    console.error(`خطا در دریافت محصولات دسته ${category}:`, error);
    return [];
  }
  return (data || []).map((row) => normalizeProduct(row as Record<string, unknown>));
};

export const getAllCategories = async (): Promise<string[]> => {
  try {
    const { data, error } = await supabase.from('products').select('category');
    if (error) throw error;
    const unique = [
      ...new Set(
        (data || [])
          .map((r) => (r as { category?: string | null }).category)
          .filter((c): c is string => Boolean(c))
      ),
    ];
    return unique.length > 0 ? unique : ['توپ', 'پوشاک', 'مایو', 'اسکوتر', 'بدنسازی'];
  } catch (error) {
    console.error('خطا در دریافت دسته‌بندی‌ها:', error);
    return ['توپ', 'پوشاک', 'مایو', 'اسکوتر', 'بدنسازی'];
  }
};

export const getNewProducts = async (): Promise<Product[]> => {
  try {
    const products = await getAllProducts();
    return [...products].sort((a, b) => b.id - a.id).slice(0, 8);
  } catch (error) {
    console.error('خطا در دریافت محصولات جدید:', error);
    return [];
  }
};

export const getDiscountedProducts = async (): Promise<Product[]> => {
  try {
    const products = await getAllProducts();
    return products.filter((p) => p.id % 2 === 1).slice(0, 8);
  } catch (error) {
    console.error('خطا در دریافت محصولات تخفیف‌دار:', error);
    return [];
  }
};

export const getPopularProducts = async (): Promise<Product[]> => {
  try {
    const products = await getAllProducts();
    const popularCategories = ['توپ', 'پوشاک', 'بدنسازی'];
    return products
      .filter((p) => p.category && popularCategories.includes(p.category))
      .slice(0, 8);
  } catch (error) {
    console.error('خطا در دریافت محصولات پرفروش:', error);
    return [];
  }
};

// ==========================================================
// کاربران / احراز هویت (Auth)
// ==========================================================

export const register = async ({ fullname, phone, email, password }: RegisterPayload) => {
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

  if (data?.user) {
    try {
      await getInternalUser(data.user);
    } catch (profileError) {
      console.error('خطا در ایجاد پروفایل کاربر:', profileError);
    }
  }

  return data;
};

const normalizeDigits = (value: string): string =>
  value
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));

export const login = async ({ identifier, password }: LoginPayload) => {
  const trimmed = normalizeDigits(identifier.trim());
  let emailToUse = trimmed;

  if (!trimmed.includes('@')) {
    const { data: userRow, error: lookupError } = await supabase
      .from('users')
      .select('email')
      .eq('phone', trimmed)
      .maybeSingle();

    if (lookupError) {
      console.error('خطا در جستجوی شماره موبایل:', lookupError);
      throw new Error('خطا در بررسی اطلاعات ورود');
    }

    if (!userRow?.email) {
      throw new Error('شماره موبایل یا رمز عبور اشتباه است');
    }

    emailToUse = userRow.email;
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: emailToUse,
    password,
  });
  if (error) {
    console.error('خطا در ورود:', error);
    throw new Error(error.message);
  }
  return data;
};

export const logout = async (): Promise<void> => {
  const { error } = await supabase.auth.signOut();
  if (error) console.error('خطا در خروج:', error);
};

export const getCurrentUser = async (): Promise<User | null> => {
  return await getCurrentAuthUser();
};

export const isAuthenticated = async (): Promise<boolean> => {
  const user = await getCurrentAuthUser();
  return !!user;
};

// ==========================================================
// سبد خرید (Cart)
// ==========================================================

const notifyCartUpdated = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('cartUpdated'));
  }
};

export const getCart = async (): Promise<CartData> => {
  try {
    const userId = await requireInternalUserId();
    if (!userId) {
      return { items: [], itemCount: 0, subtotal: 0, total: 0 };
    }

    const cart = await getOrCreateCart(userId);
    const items = await loadCartItems(cart.id);
    const itemCount = items.reduce((sum, i) => sum + (Number(i.quantity) || 0), 0);
    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

    return { items, itemCount, subtotal, total: subtotal };
  } catch (error) {
    console.error('خطا در دریافت سبد خرید:', error);
    return { items: [], itemCount: 0, subtotal: 0, total: 0 };
  }
};

export const addToCart = async (
  productId: number,
  quantity: number,
  color?: string | null
): Promise<CartData> => {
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

  const updatedCart = await getCart();
  notifyCartUpdated();
  return updatedCart;
};

export const updateCartItem = async (
  itemId: number,
  quantity: number
): Promise<CartData> => {
  const { error } = await supabase
    .from('cart_items')
    .update({ quantity })
    .eq('id', itemId);
  if (error) {
    console.error('خطا در بروزرسانی سبد خرید:', error);
    throw error;
  }
  const updatedCart = await getCart();
  notifyCartUpdated();
  return updatedCart;
};

export const removeFromCart = async (itemId: number): Promise<CartData> => {
  const { error } = await supabase.from('cart_items').delete().eq('id', itemId);
  if (error) {
    console.error('خطا در حذف از سبد خرید:', error);
    throw error;
  }
  const updatedCart = await getCart();
  notifyCartUpdated();
  return updatedCart;
};

export const clearCart = async (): Promise<CartData> => {
  const userId = await requireInternalUserId();
  if (!userId) return { items: [], itemCount: 0, subtotal: 0, total: 0 };

  const cart = await getOrCreateCart(userId);
  const { error } = await supabase.from('cart_items').delete().eq('cart_id', cart.id);
  if (error) {
    console.error('خطا در خالی کردن سبد خرید:', error);
    throw error;
  }
  notifyCartUpdated();
  return { items: [], itemCount: 0, subtotal: 0, total: 0 };
};

// ==========================================================
// کدهای تخفیف (Discount codes)
// ==========================================================

export const validateDiscountCode = async (
  code: string
): Promise<DiscountValidationResult> => {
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

    return {
      valid: true,
      percent: discount.discount_percent,
      discountPercent: discount.discount_percent,
    };
  } catch (error) {
    console.error('خطا در اعتبارسنجی کد تخفیف:', error);
    return { valid: false, message: 'خطا در ارتباط با سرور' };
  }
};

// ==========================================================
// نهایی کردن خرید (Checkout)
// ==========================================================

const generateOrderNumber = (): string =>
  `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

export const checkout = async (shippingAddress: CheckoutPayload) => {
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

  const { error: orderItemsError } = await supabase
    .from('order_items')
    .insert(orderItemsPayload);
  if (orderItemsError) {
    console.error('خطا در ثبت اقلام سفارش:', orderItemsError);
    throw orderItemsError;
  }

  await clearCart();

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

// ==========================================================
// پروفایل و سفارش‌های کاربر (User Profile & Orders)
// ==========================================================

export const getUserProfile = async (): Promise<UserProfile | null> => {
  const authUser = await getCurrentAuthUser();
  if (!authUser) return null;

  const internalUser = await getInternalUser(authUser);
  if (!internalUser) return null;

  return {
    ...internalUser,
    created_at: authUser.created_at,
  };
};

export const updateUserProfile = async (payload: {
  fullname: string;
  phone: string;
}): Promise<UserProfile> => {
  const authUser = await getCurrentAuthUser();
  if (!authUser) {
    throw new Error('لطفاً ابتدا وارد حساب کاربری خود شوید');
  }

  const internalUser = await getInternalUser(authUser);
  if (!internalUser) {
    throw new Error('اطلاعات کاربر یافت نشد');
  }

  const { data, error } = await supabase
    .from('users')
    .update({
      fullname: payload.fullname.trim(),
      phone: payload.phone.trim() || null,
    })
    .eq('id', internalUser.id)
    .select()
    .single();

  if (error) {
    console.error('خطا در بروزرسانی پروفایل:', error);
    throw new Error('خطا در بروزرسانی اطلاعات کاربری');
  }

  await supabase.auth.updateUser({
    data: {
      fullname: payload.fullname.trim(),
      phone: payload.phone.trim() || null,
    },
  });

  return {
    ...(data as UserProfile),
    created_at: authUser.created_at,
  };
};

export const getUserOrders = async (): Promise<Order[]> => {
  const userId = await requireInternalUserId();
  if (!userId) return [];

  const { data, error } = await supabase
    .from('orders')
    .select('*, order_items(*)')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('خطا در دریافت سفارش‌ها:', error);
    throw new Error('خطا در دریافت لیست سفارش‌ها');
  }

  return (data || []) as Order[];
};

export default supabase;
