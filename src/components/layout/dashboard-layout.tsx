"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { textData } from '@/data/text';
import Image from 'next/image';
import {
  Users,
  UserCheck,
  MessageSquare,
  BarChart3,
  FileText,
  Pill,
  Bell,
  User,
  Shield,
  LogOut
} from 'lucide-react';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const navigationItems = [
  {
    title: textData.navigation.management,
    items: [
      {
        title: textData.navigation.doctors,
        href: '/doctors',
        icon: Users,
        count: 10
      },
      {
        title: textData.navigation.users,
        href: '/users',
        icon: UserCheck,
        count: '1.3k'
      },
      {
        title: textData.navigation.consultations,
        href: '/consultations',
        icon: MessageSquare,
        count: 25
      },
      {
        title: textData.navigation.analytics,
        href: '/analytics',
        icon: BarChart3
      },
      {
        title: textData.navigation.content,
        href: '/content',
        icon: FileText,
        count: 25
      },
      {
        title: textData.navigation.prescriptions,
        href: '/prescriptions',
        icon: Pill,
        count: 100
      },
      {
        title: textData.navigation.notifications,
        href: '/notifications',
        icon: Bell
      },
      {
        title: textData.navigation.profile,
        href: '/profile',
        icon: User
      },
      {
        title: textData.navigation.roleBasedAccess,
        href: '/role-access',
        icon: Shield
      },
      {
        title: textData.navigation.logout,
        href: '/logout',
        icon: LogOut
      }
    ]
  }
];

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const pathname = usePathname();

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div className="w-64 bg-secondary/30 border-r border-border flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Her Foundation Logo"
              width={32}
              height={32}
              className="rounded-lg"
            />
            <div>
              <h1 className="font-bold text-lg text-foreground">{textData.appName}</h1>
              <p className="text-sm text-muted-foreground">{textData.appSubtitle}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto py-4">
          {navigationItems.map((section) => (
            <div key={section.title} className="px-4 mb-6">
              <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                {section.title}
              </h2>
              <nav className="space-y-3 py-4">
                {section.items.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex items-center justify-between px-3 py-2 rounded-xs text-sm font-medium transition-colors",
                        isActive
                          ? "bg-background"
                          : "text-foreground hover:bg-accent hover:text-accent-foreground"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <item.icon className="w-4 h-4" />
                        <span>{item.title}</span>
                      </div>
                      {item.count && (
                        <span className={cn(
                          "text-xs px-2 py-1 rounded-full",
                          isActive
                            ? "bg-primary-foreground/20 text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                        )}>
                          {item.count}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-y-auto bg-background">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
