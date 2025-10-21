
'use client';

import { WinnerSpinner } from "@/components/winner-spinner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { arisanPayments, arisanParticipants, getFamilyMemberById } from "@/lib/data";
import { DollarSign, Send, Users } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useState, useEffect } from "react";

export default function ArisanPage() {
  const [participants, setParticipants] = useState<typeof arisanParticipants>([]);
  
  useEffect(() => {
    // To prevent hydration errors with the spinner, we only set the participants on the client
    setParticipants(arisanParticipants);
  }, []);
  
  const totalCollected = arisanPayments.reduce((acc, p) => acc + p.amount, 0);

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold font-headline">Family Arisan</h1>
        <p className="text-muted-foreground">Manage payments and draw the next lucky winner.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <Card className="shadow-lg h-full">
                <CardHeader>
                    <CardTitle>Winner Selection</CardTitle>
                    <CardDescription>Click the button to spin the wheel and find out who's next!</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-8 p-6">
                   <div className="md:col-span-1">
                     <Card>
                       <CardHeader className="p-4">
                         <CardTitle className="flex items-center gap-2 text-base">
                           <Users className="h-5 w-5" />
                           Participants ({participants.length})
                         </CardTitle>
                       </CardHeader>
                       <ScrollArea className="h-80">
                         <CardContent className="p-4 pt-0 text-sm space-y-3">
                           {participants.map(p => (
                             <div key={p.id} className="flex items-center gap-3 bg-secondary/30 p-2 rounded-md">
                               <Avatar className="w-8 h-8">
                                 <AvatarImage src={p.avatarUrl} alt={p.name} />
                                 <AvatarFallback>{p.name.substring(0, 2)}</AvatarFallback>
                               </Avatar>
                               <span className="font-medium">{p.name}</span>
                             </div>
                           ))}
                         </CardContent>
                       </ScrollArea>
                     </Card>
                   </div>
                   <div className="md:col-span-2 flex items-center justify-center">
                     <WinnerSpinner participants={participants} />
                   </div>
                </CardContent>
            </Card>
        </div>

        <div className="lg:col-span-1 space-y-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Collected</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalCollected.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">from {arisanPayments.length} payments this round</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
                <CardTitle>Log a Payment</CardTitle>
                <CardDescription>Enter a new arisan payment.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="Family member's name" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="amount">Amount</Label>
                    <Input id="amount" type="number" placeholder="$50.00" />
                </div>
                <Button className="w-full">
                    <Send className="mr-2 h-4 w-4" /> Submit Payment
                </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
