"use client";
import { Button } from "@/components/ui/button";
import { MoveLeft } from "lucide-react";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function AuthRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();
  const route = usePathname();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-b from-background to-primary">
      <div className="flex w-20 h-20 justify-center items-center relative">
        <Image alt="logo" src={"/logo.png"} fill />
      </div>
      <span className="text-primary font-bold text-lg">
        Her Foundation Outreach
      </span>
      <div className="flex flex-col items-center justify-center w-full pt-6">
        {route !== "/" && <div className="flex w-[70%] md:w-[35%] relative">
          <Button
            variant="link"
            onClick={() => router.push("/")}
            className="rounded-full flex items-center justify-center cursor-pointer"
          >
            <MoveLeft size={24} className="text-primary" /> Back
          </Button>
        </div>}
        {children}
      </div>
    </div>
  );
}
