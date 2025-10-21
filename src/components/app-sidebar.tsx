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
import { useAuth, useUser } from '@/firebase';
import { getAuth } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { SheetTitle } from './ui/sheet';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/dashboard/family-tree', icon: GitFork, label: 'Family Tree' },
  { href: '/dashboard/arisan', icon: Trophy, label: 'Arisan' },
  { href: '/dashboard/suggestions', icon: Lightbulb, label: 'Suggestions' },
  { href: '/dashboard/profile', icon: UserCog, label: 'Profile' },
];

export function AppSidebar() {
  const pathname = usePathname();
  const auth = useAuth();
  const { user } = useUser();
  const router = useRouter();

  const handleSignOut = async () => {
    if (auth) {
      await auth.signOut();
      router.push('/');
    }
  };

  return (
    <Sidebar>
      <SheetTitle className="sr-only">Sidebar Navigation</SheetTitle>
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
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={{ children: item.label }}
                  asChild
                >
                  <div>
                    <item.icon />
                    <span>{item.label}</span>
                  </div>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border">
         <div className="flex items-center gap-3 p-2">
           <Avatar className="h-10 w-10">
             <AvatarImage src={user?.photoURL || "https://picsum.photos/seed/user/100/100"} alt={user?.displayName || "user"} />
             <AvatarFallback>{user?.displayName?.substring(0,2) || 'U'}</AvatarFallback>
           </Avatar>
           <div className="overflow-hidden">
             <p className="font-semibold truncate">{user?.displayName}</p>
             <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
           </div>
           <Button variant="ghost" size="icon" className="text-muted-foreground ml-auto" onClick={handleSignOut}>
                <LogOut className="h-5 w-5" />
            </Button>
         </div>
      </SidebarFooter>
    </Sidebar>
  );
}

export function AppSidebarTrigger() {
    return <SidebarTrigger className="fixed top-4 left-4 z-20 md:hidden" />
}
