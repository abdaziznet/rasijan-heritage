'use client';

import { useUser } from "@/firebase";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { familyMembers } from "@/lib/data";

export default function ProfilePage() {
    const { user } = useUser();
    const potentialParents = familyMembers.filter(m => familyMembers.some(child => child.parentId === m.id));

    const firstName = user?.displayName?.split(' ')[0] || '';
    const lastName = user?.displayName?.split(' ').slice(1).join(' ') || '';

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold font-headline">Profile Settings</h1>
        <p className="text-muted-foreground">Manage your personal information and family connections.</p>
      </header>

      <Card className="max-w-2xl mx-auto shadow-lg">
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="relative">
                <Avatar className="w-24 h-24 border-4 border-background shadow-md">
                    <AvatarImage src={user?.photoURL || "https://picsum.photos/seed/user/200/200"} alt={user?.displayName || "User"} />
                    <AvatarFallback>{user?.displayName?.substring(0, 2).toUpperCase() || 'U'}</AvatarFallback>
                </Avatar>
                <Button size="icon" className="absolute -bottom-2 -right-2 rounded-full h-8 w-8">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H3a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h9z"></path><line x1="16" x2="16" y1="2" y2="6"></line><line x1="8" x2="8" y1="2" y2="6"></line><line x1="3" x2="21" y1="12" y2="12"></line><path d="m18.5 14.5-1 1-2-2-1 1 2 2-4 4h3v-3l4-4Z"></path></svg>
                </Button>
            </div>
            <div>
                <CardTitle className="text-2xl">{user?.displayName}</CardTitle>
                <CardDescription>{user?.email}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" defaultValue={firstName} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" defaultValue={lastName} />
                </div>
            </div>
             <div className="space-y-2">
                <Label htmlFor="role">Role in Family</Label>
                <Input id="role" placeholder="e.g., Mother, Cousin, Son" />
            </div>
             <div className="space-y-2">
                <Label htmlFor="parent">Family Relationship (Child of)</Label>
                <Select>
                    <SelectTrigger id="parent">
                        <SelectValue placeholder="Select your parent" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="null">None (I am a root member)</SelectItem>
                        {potentialParents.map(parent => (
                             <SelectItem key={parent.id} value={parent.id}>{parent.name}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                 <p className="text-xs text-muted-foreground">This helps place you correctly in the family tree.</p>
            </div>
            <Button className="w-full sm:w-auto">Save Changes</Button>
        </CardContent>
      </Card>
    </div>
  );
}
