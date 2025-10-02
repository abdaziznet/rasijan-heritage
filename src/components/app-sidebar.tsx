'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  GitFork,
  HeartHandshake,
  LayoutDashboard,
  Lightbulb,
  LogOut,
  Trophy,
  UserCog,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from './ui/button';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/dashboard/family-tree', icon: GitFork, label: 'Family Tree' },
  { href: '/dashboard/arisan', icon: Trophy, label: 'Arisan' },
  { href: '/dashboard/suggestions', icon: Lightbulb, label: 'Suggestions' },
  { href: '/dashboard/profile', icon: UserCog, label: 'Profile' },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20 text-primary">
            <HeartHandshake />
          </div>
          <span className="text-lg font-semibold font-headline text-primary-foreground/90">
            Rasijan Heritage
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} passHref>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={{ children: item.label }}
                  asChild
                >
                  <>
                    <item.icon />
                    <span>{item.label}</span>
                  </>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border">
         <div className="flex items-center gap-3 p-2">
           <Avatar className="h-10 w-10">
             <AvatarImage src="https://picsum.photos/seed/user/100/100" alt="@janedoe" />
             <AvatarFallback>JD</AvatarFallback>
           </Avatar>
           <div className="overflow-hidden">
             <p className="font-semibold truncate">Jane Doe</p>
             <p className="text-xs text-muted-foreground truncate">jane.doe@email.com</p>
           </div>
           <Link href="/" className="ml-auto">
            <Button variant="ghost" size="icon" className="text-muted-foreground">
                <LogOut className="h-5 w-5" />
            </Button>
           </Link>
         </div>
      </SidebarFooter>
    </Sidebar>
  );
}

export function AppSidebarTrigger() {
    return <SidebarTrigger className="fixed top-4 left-4 z-20 md:hidden" />
}
