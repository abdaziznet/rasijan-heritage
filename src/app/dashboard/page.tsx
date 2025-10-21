'use client';

import { CountdownTimer } from "@/components/countdown-timer";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { announcements, nextEvent } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Calendar, Newspaper, Pin } from "lucide-react";
import Image from "next/image";
import { format } from 'date-fns';
import { useUser } from "@/firebase";

export default function DashboardPage() {
  const { user } = useUser();
  const familyHighlights = PlaceHolderImages.slice(0, 4);

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold font-headline">Welcome, {user?.displayName?.split(' ')[0] || 'Friend'}!</h1>
        <p className="text-muted-foreground">Here's what's happening in your family circle.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="w-full shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="text-primary" />
                <span>Next Family Event</span>
              </CardTitle>
              <CardDescription>{nextEvent.title}</CardDescription>
            </CardHeader>
            <CardContent>
              <CountdownTimer targetDate={nextEvent.date} />
            </CardContent>
            <CardFooter className="flex-col sm:flex-row items-start sm:items-center gap-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Pin size={16} />
                <span>John & Jane's Place</span>
              </div>
              <Separator orientation="vertical" className="h-4 hidden sm:block" />
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                <span>{format(new Date(nextEvent.date), "EEEE, MMMM do, yyyy")}</span>
              </div>
            </CardFooter>
          </Card>
          
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Newspaper className="text-primary"/>
                <span>Family Announcements</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {announcements.map((ann) => (
                <div key={ann.id} className="flex gap-4">
                  <Avatar>
                    <AvatarImage src={`https://picsum.photos/seed/${ann.author}/100/100`} />
                    <AvatarFallback>{ann.author.substring(0,2)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{ann.title}</h3>
                    <p className="text-sm text-muted-foreground">{ann.content}</p>
                    <p className="text-xs text-muted-foreground/80 mt-1">
                      Posted by {ann.author} on {format(new Date(ann.date), "MMM d")}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
           <Card className="w-full">
            <CardHeader>
                <CardTitle>Family Highlights</CardTitle>
                <CardDescription>Recent moments from your loved ones.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
                {familyHighlights.map((img) => (
                    <div key={img.id} className="relative aspect-square overflow-hidden rounded-lg shadow-sm">
                        <Image
                            src={img.imageUrl}
                            alt={img.description}
                            fill
                            className="object-cover transition-transform hover:scale-105"
                            data-ai-hint={img.imageHint}
                        />
                    </div>
                ))}
            </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
}
