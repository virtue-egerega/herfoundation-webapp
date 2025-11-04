"use client";
import { Button } from "@/components/ui/button";
import { MoveLeft } from "lucide-react";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import CustomButton from "@/components/ui/custom-button";
import type { Metadata } from "next";
import "./globals.css";

export default function Page404({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();
  const route = usePathname();
  return (
    <html lang="en">
      <body className="antialiased" style={{ fontFamily: 'var(--font-geist-sans)' }}>
        <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-b from-background to-primary">
          <div className="flex w-20 h-20 justify-center items-center relative">
            <Image alt="logo" src={"/logo.png"} fill />
          </div>
          <span className="text-primary font-bold text-lg">
            Her Foundation Outreach
          </span>
          <div className="flex flex-col items-center justify-center w-full">
            {route !== "/" && (
              <div className="flex w-[70%] md:w-[35%] relative">
                <Button
                  variant="link"
                  onClick={() => router.push("/")}
                  className="rounded-full flex items-center justify-center cursor-pointer"
                >
                  <MoveLeft size={24} className="text-primary" /> Back
                </Button>
              </div>
            )}
            <Card className="w-full max-w-md shadow-lg">
              <CardContent className="text-center space-y-6">
                <h1 className="text-4xl font-bold text-foreground">
                  404 page not found
                </h1>
                <p className="text-muted-foreground">
                  Please make sure the page you entered is correct...
                </p>

                <div className="space-y-4">
                  <CustomButton
                    onClick={() => router.push("/")}
                    className="w-full"
                    rounded="full"
                  >
                    Go to Home
                  </CustomButton>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </body>
    </html>
  );
}
