import React, { useEffect, useState } from 'react';
import { useRoutes } from 'react-router-dom';
import Routes from './routes';
import ScrollToTop from './components/ScrollToTop';
import PageLoader from './components/common/PageLoader';

function App() {
  const router = useRoutes(Routes);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeApp = async () => {
      try {
        // اگر در آینده اطلاعات اولیه‌ای داری،
        // اینجا دریافت کن.
        //
        // مثال:
        // await getCurrentUser();
        // await getCart();

      } catch (error) {
        console.error('App initialization error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initializeApp();
  }, []);

  if (isLoading) {
    return <PageLoader />;
  }

  return (
    <div className="font-DanaMedium">
      {router}
      <ScrollToTop />
    </div>
  );
}

export default App;