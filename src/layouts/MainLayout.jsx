import React, { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { BroadcastTicker } from '../components/BroadcastTicker';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { BookingModal } from '../components/BookingModal';
import { ToastContainer } from '../components/ToastContainer';
import { ScrollToTop } from '../components/ScrollToTop';
import { LoadingSpinner } from '../components/LoadingSpinner';

export const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      <ScrollToTop />
      <BroadcastTicker />
      <Navbar />

      <main className="flex-1">
        <Suspense fallback={<LoadingSpinner />}>
          <Outlet />
        </Suspense>
      </main>

      <Footer />
      <BookingModal />
      <ToastContainer />
    </div>
  );
};
