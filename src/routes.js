// routes.js
import React, { Suspense, lazy } from 'react';
import PageLoader from './components/common/PageLoader';

// Lazy load all pages
const Home = lazy(() => import('./pages/home'));
const About = lazy(() => import('./pages/aboutus'));
const Products = lazy(() => import('./pages/products'));
const Product = lazy(() => import('./pages/product'));
const Card = lazy(() => import('./pages/card'));
const NotFoundPage = lazy(() => import('./pages/notFound'));
const Register = lazy(() => import('./pages/register'));

// Wrapper component for lazy loading
const LazyWrapper = ({ children }) => (
    <Suspense fallback={<PageLoader />}>
        {children}
    </Suspense>
);

let routes = [
    { path: '/', element: <LazyWrapper><Home /></LazyWrapper> },
    { path: '/about', element: <LazyWrapper><About /></LazyWrapper> },
    { path: '/products', element: <LazyWrapper><Products /></LazyWrapper> },
    { path: "/product/:id", element: <LazyWrapper><Product /></LazyWrapper> },
    { path: '/cart', element: <LazyWrapper><Card /></LazyWrapper> },
    { path: '/register', element: <LazyWrapper><Register /></LazyWrapper> },
    { path: '*', element: <LazyWrapper><NotFoundPage /></LazyWrapper> },
];

export default routes;