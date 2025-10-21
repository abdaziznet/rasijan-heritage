
'use client';

import { WinnerSpinner } from "@/components/winner-spinner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { arisanPayments, arisanParticipants as initialParticipants, getFamilyMemberById } from "@/lib/data";
import { DollarSign, Send, Users, Trash2, UserPlus } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useState, useEffect } from "react";
import type { FamilyMember } from "@/lib/data";

export default function ArisanPage() {
  const [participants, setParticipants] = useState<FamilyMember[]>([]);
  const [newParticipantName, setNewParticipantName] = useState("");
  
  useEffect(() => {
    // To prevent hydration errors with the spinner, we only set the participants on the client
    setParticipants(initialParticipants);
  }, []);
  
  const totalCollected = arisanPayments.reduce((acc, p) => acc + p.amount, 0);

  const handleAddParticipant = (e: React.FormEvent) => {
    e.preventDefault();
    if (newParticipantName.trim() === "") return;

    const newParticipant: FamilyMember = {
      id: crypto.randomUUID(),
      name: newParticipantName.trim(),
      parentId: null,
      avatarUrl: `https://picsum.photos/seed/${newParticipantName.trim()}/100/100`,
      role: 'Participant'
    };
    
    setParticipants(prev => [...prev, newParticipant]);
    setNewParticipantName("");
  };

  const handleRemoveParticipant = (id: string) => {
    setParticipants(prev => prev.filter(p => p.id !== id));
  };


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
                    <CardDescription>Add or remove participants, then spin the wheel to find out who's next!</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-8 p-6">
                   <div className="md:col-span-1">
                     <Card>
                       <CardHeader className="p-4 border-b">
                         <CardTitle className="flex items-center gap-2 text-base">
                           <Users className="h-5 w-5" />
                           Participants ({participants.length})
                         </CardTitle>
                       </CardHeader>
                       <CardContent className="p-0">
                         <form onSubmit={handleAddParticipant} className="p-4 space-y-2 border-b">
                            <Label htmlFor="new-participant" className="sr-only">New Participant</Label>
                             <div className="flex gap-2">
                                <Input 
                                  id="new-participant"
                                  placeholder="Add new participant..."
                                  value={newParticipantName}
                                  onChange={(e) => setNewParticipantName(e.target.value)}
                                  className="h-9"
                                />
                                <Button type="submit" size="icon" className="h-9 w-9 flex-shrink-0">
                                  <UserPlus className="h-4 w-4" />
                                </Button>
                             </div>
                         </form>
                         <ScrollArea className="h-72">
                           <div className="p-4 text-sm space-y-2">
                             {participants.map(p => (
                               <div key={p.id} className="flex items-center gap-3 bg-secondary/30 p-2 rounded-md group">
                                 <Avatar className="w-8 h-8">
                                   <AvatarImage src={p.avatarUrl} alt={p.name} />
                                   <AvatarFallback>{p.name.substring(0, 2)}</AvatarFallback>
                                 </Avatar>
                                 <span className="font-medium flex-grow">{p.name}</span>
                                 <Button 
                                   variant="ghost" 
                                   size="icon" 
                                   className="h-7 w-7 text-muted-foreground opacity-0 group-hover:opacity-100"
                                   onClick={() => handleRemoveParticipant(p.id)}
                                  >
                                    <Trash2 className="h-4 w-4" />
                                 </Button>
                               </div>
                             ))}
                             {participants.length === 0 && (
                                <p className="text-center text-muted-foreground py-4">Add participants to begin.</p>
                             )}
                           </div>
                         </ScrollArea>
                       </CardContent>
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
