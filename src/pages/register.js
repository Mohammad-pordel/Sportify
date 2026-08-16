// src/pages/Register.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './../components/layout/Header';
import Footer from './../components/layout/Footer';
import Toast from '../components/toastify/Toast';
import { register, login } from './../services/api';

const Register = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  
  const [formData, setFormData] = useState({
    fullname: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  };

const handleRegister = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
        showToast('رمز عبور و تکرار آن مطابقت ندارد', 'error');
        return;
    }
    
    setLoading(true);
    try {
        console.log('Sending register request:', {
            fullname: formData.fullname,
            phone: formData.phone,
            email: formData.email
        });
        
        const result = await register({
            fullname: formData.fullname,
            phone: formData.phone,
            email: formData.email,
            password: formData.password
        });
        
        console.log('Register response:', result);
        
        showToast('ثبت نام با موفقیت انجام شد! به فروشگاه خوش آمدید', 'success');
        setTimeout(() => navigate('/'), 2000);
    } catch (error) {
        console.error('Register error FULL:', error);
        console.log('Response data:', error.response?.data);
        console.log('Response status:', error.response?.status);
        
        showToast(error.response?.data?.message || 'خطا در ثبت نام', 'error');
    } finally {
        setLoading(false);
    }
};

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await login(loginData);
      showToast('خوش آمدید!', 'success');
      setTimeout(() => navigate('/'), 1500);
    } catch (error) {
      showToast(error.response?.data?.message || 'ایمیل یا رمز عبور اشتباه است', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-slate-100">
      <Header />
      <Toast 
        isVisible={toast.show} 
        message={toast.message} 
        type={toast.type} 
        onClose={() => setToast({ ...toast, show: false })}
      />

      <div className="container mx-auto px-4 py-16 mt-20">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-yellow-500/20 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
              <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
              <span className="text-yellow-600 text-sm font-medium">
                {isLogin ? 'خوش آمدید' : 'عضو جدید'}
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
              {isLogin ? 'ورود به حساب کاربری' : 'ایجاد حساب کاربری'}
            </h1>
            <p className="text-slate-500">
              {isLogin ? 'وارد حساب خود شوید و از خرید لذت ببرید' : 'همین حالا ثبت نام کنید و از تخفیفات ویژه بهره‌مند شوید'}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
            <div className="p-6 md:p-8">
              <div className="flex gap-2 mb-8 bg-slate-100 p-1 rounded-xl">
                <button
                  onClick={() => setIsLogin(true)}
                  className={`flex-1 py-2.5 rounded-lg font-semibold transition-all duration-300 ${
                    isLogin ? 'bg-slate-900 text-white shadow-md' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  ورود
                </button>
                <button
                  onClick={() => setIsLogin(false)}
                  className={`flex-1 py-2.5 rounded-lg font-semibold transition-all duration-300 ${
                    !isLogin ? 'bg-slate-900 text-white shadow-md' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  ثبت نام
                </button>
              </div>

              {isLogin ? (
                <form onSubmit={handleLogin} className="space-y-5">
                  <div>
                    <label className="block text-slate-700 font-medium mb-2">آدرس ایمیل</label>
                    <input
                      type="email"
                      required
                      value={loginData.email}
                      onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-medium mb-2">رمز عبور</label>
                    <input
                      type="password"
                      required
                      value={loginData.password}
                      onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    />
                  </div>
                  <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-slate-900 text-white py-3 rounded-xl font-semibold hover:bg-slate-800 transition-all duration-300 disabled:opacity-50"
                  >
                    {loading ? 'در حال ورود...' : 'ورود به حساب'}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleRegister} className="space-y-4">
                  <div>
                    <label className="block text-slate-700 font-medium mb-2">نام کامل</label>
                    <input
                      type="text"
                      required
                      value={formData.fullname}
                      onChange={(e) => setFormData({ ...formData, fullname: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-medium mb-2">شماره موبایل</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-medium mb-2">آدرس ایمیل</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-medium mb-2">رمز عبور</label>
                    <input
                      type="password"
                      required
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-medium mb-2">تکرار رمز عبور</label>
                    <input
                      type="password"
                      required
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    />
                  </div>
                  <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-slate-900 text-white py-3 rounded-xl font-semibold hover:bg-slate-800 transition-all duration-300 disabled:opacity-50"
                  >
                    {loading ? 'در حال ثبت نام...' : 'ثبت نام و عضویت'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Register;