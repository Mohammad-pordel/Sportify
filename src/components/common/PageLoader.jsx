import { PulseLoader, BarLoader, ScaleLoader } from 'react-spinners';

export default function PageLoader() {
  return (
    <div className="fixed  font-Dana inset-0 z-[99999] flex items-center justify-center bg-gradient-to-br from-gray-950 to-gray-900">
      <div className="flex flex-col items-center space-y-6">
        {/* Animated Logo with shimmer */}
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-yellow-400/20 blur-2xl animate-pulse" />
          <div className="absolute inset-0 rounded-full bg-yellow-400/10 blur-xl animate-pulse delay-150" />
          
          <img
            src="/images/product/logo.jpg"
            alt="ورزشی ولیعصر"
            className="relative w-24 h-24 rounded-full object-cover ring-4 ring-yellow-400/30 shadow-2xl shadow-yellow-400/10"
          />
        </div>

        {/* Professional Spinner */}
        <PulseLoader 
          color="#FACC15" 
          size={15} 
          speedMultiplier={0.8}
          className="mt-2"
        />

        {/* Loading Text with animation */}
        <div className="space-y-2 text-center">
          <p className="text-sm font-light tracking-wider text-gray-300 animate-pulse">
            در حال بارگذاری...
          </p>
          <p className="text-xs text-gray-500">
            فروشگاه ورزشی ولیعصر
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-48 h-1 bg-gray-800 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-yellow-400 to-yellow-600 animate-progress rounded-full" />
        </div>
      </div>
    </div>
  );
};