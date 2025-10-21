'use client';

import { arisanParticipants } from '@/lib/data';
import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Award, Trophy } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

export function WinnerSpinner() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState<typeof arisanParticipants[0] | null>(null);
  const [winnerIndex, setWinnerIndex] = useState<number | null>(null);
  const [showWinnerDialog, setShowWinnerDialog] = useState(false);
  
  const [participants, setParticipants] = useState<typeof arisanParticipants>([]);

  useEffect(() => {
    setParticipants(arisanParticipants);
  }, []);

  const spin = () => {
    if (isSpinning || participants.length === 0) return;
    setIsSpinning(true);
    setWinner(null);

    const winnerIdx = Math.floor(Math.random() * participants.length);
    setWinnerIndex(winnerIdx);
    
    setTimeout(() => {
      setIsSpinning(false);
      setWinner(participants[winnerIdx]);
      setShowWinnerDialog(true);
    }, 5000); // 5s spin duration
  };

  const itemAngle = 360 / participants.length;
  const wheelRotation = winnerIndex !== null ? -winnerIndex * itemAngle : 0;
  const totalRotation = wheelRotation + 360 * 10;

  return (
    <>
      <div className="relative w-full aspect-square max-w-md mx-auto flex items-center justify-center">
        <div 
          className="absolute w-full h-full rounded-full border-8 border-primary/20 bg-card shadow-inner"
        />
        <div 
          className="absolute w-[95%] h-[95%] rounded-full overflow-hidden transition-transform duration-[5000ms] ease-out"
          style={{
            transform: isSpinning ? `rotate(${totalRotation}deg)` : `rotate(${wheelRotation}deg)`,
          }}
        >
          {participants.map((p, i) => (
            <div
              key={p.id}
              className="absolute w-1/2 h-1/2 origin-bottom-right"
              style={{ 
                transform: `rotate(${i * itemAngle}deg)`,
                clipPath: `polygon(100% 100%, 0 0, ${101 * Math.tan(Math.PI/participants.length)}% 0)`
               }}
            >
              <div
                className={cn(
                  "flex items-center justify-center w-full h-full text-center p-4",
                  i % 2 === 0 ? 'bg-secondary/30' : 'bg-secondary/50',
                  )}
                style={{transform: `rotate(${itemAngle/2}deg) translate(-25%, -25%)`}}
              >
                <span className={cn(
                  "text-sm font-semibold text-secondary-foreground -rotate-90",
                  winner && winner.id === p.id && 'text-lg text-primary font-bold'
                  )}>{p.name}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="absolute top-1/2 right-[-20px] -translate-y-1/2 text-primary z-20 drop-shadow-md">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" transform="scale(2, 2) translate(-6, -6)"/>
          </svg>
        </div>
        
        <Button 
          onClick={spin}
          disabled={isSpinning}
          size="lg"
          className="relative z-10 w-32 h-32 rounded-full text-lg font-bold flex-col gap-1 shadow-xl border-4 border-background"
        >
          <Award size={24} />
          {isSpinning ? 'Spinning...' : 'Draw Winner'}
        </Button>
      </div>
      
      <AlertDialog open={showWinnerDialog} onOpenChange={setShowWinnerDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-yellow-100 text-yellow-500 mb-4">
              <Trophy className="h-8 w-8" />
            </div>
            <AlertDialogTitle className="text-center text-2xl">Congratulations!</AlertDialogTitle>
            <AlertDialogDescription className="text-center text-lg">
              The winner of this round's arisan is...
              <span className="block font-bold text-primary text-2xl mt-2">{winner?.name}</span>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setShowWinnerDialog(false)}>
              Awesome!
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
