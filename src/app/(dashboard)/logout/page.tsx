"use client";

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { textData } from '@/data/text';
import { useAuthStore } from '@/lib/store/auth-store';

const LogoutPage: React.FC = () => {
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);

  useEffect(() => {
    logout();
    setTimeout(() => {
      router.push('/');
    }, 2000);
  }, [router, logout]);

  return (
    <div className="p-6">
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-foreground mb-2">{textData.navigation.logout}</h1>
        <p className="text-muted-foreground">Logging out... Redirecting to login.</p>
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mt-4"></div>
      </div>
    </div>
  );
};

export default LogoutPage;
