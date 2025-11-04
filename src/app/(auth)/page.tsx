"use client";

import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import CustomButton from '@/components/ui/custom-button';
import Image from 'next/image';

export default function Home() {
  const router = useRouter();

  return (
      <Card className="w-full max-w-md shadow-lg">
        <CardContent className="text-center">
          <h1 className="text-4xl font-bold text-foreground">Lets get started</h1>
          <p className="text-muted-foreground">Sign in as admin</p>
          <div className='py-10'>
            <CustomButton 
                variant={"outline"} 
                onClick={() => router.push('/login')} 
                className="w-full border-blue-500 text-gray-800"
                iconImage={<div className='relative w-6 h-6'><Image src={'/google.png'} alt='google icon' fill/></div>}
                iconPosition={"left"}
                rounded='full'
            >
                Continue with Google
            </CustomButton>
          </div>
          <div className="space-y-4">
            <CustomButton 
                onClick={() => router.push('/signup')} 
                className="w-full" 
                rounded='full'
            >
                Sign Up
            </CustomButton>
            <CustomButton 
                onClick={() => router.push('/login')} 
                variant="secondary" 
                className="w-full" 
                rounded='full'
            >
                Sign In
            </CustomButton>

          </div>
        </CardContent>
      </Card>
  );
}