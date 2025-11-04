"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import CustomButton from '@/components/ui/custom-button';
import { MoveLeft } from 'lucide-react';

export default function Logout() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement login logic
    router.push('/dashboard');
  };

  return (
      <Card className="w-full max-w-md">
        <CardContent className="space-y-4">
          <h1 className="text-4xl font-bold text-foreground text-center">Authentication</h1>
          <p className='text-center'>
            You have logged out... 
          </p>
          <CustomButton 
            rounded='full'
            className='w-full'
            onClick={() => router.push('/login')}
          >
            Go to login
          </CustomButton>
           <CustomButton 
            rounded='full'
            className='w-full'
            variant={'outline'}
            onClick={() => router.push('/')}
          >
            Home
          </CustomButton>
        </CardContent>
      </Card>
  );
}
