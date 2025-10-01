import { WinnerSpinner } from "@/components/winner-spinner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { arisanPayments, getFamilyMemberById } from "@/lib/data";
import { DollarSign, Send } from "lucide-react";

export default function ArisanPage() {
  const totalCollected = arisanPayments.reduce((acc, p) => acc + p.amount, 0);

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold font-headline">Family Arisan</h1>
        <p className="text-muted-foreground">Manage payments and draw the next lucky winner.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3">
            <Card className="shadow-lg h-full">
                <CardHeader>
                    <CardTitle>Winner Selection</CardTitle>
                    <CardDescription>Click the button to spin the wheel and find out who's next!</CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-center p-8">
                    <WinnerSpinner />
                </CardContent>
            </Card>
        </div>

        <div className="lg:col-span-2 space-y-8">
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
