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
  
  // Use state for participants to prevent hydration errors if data were dynamic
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

  return (
    <>
      <div className="relative w-full aspect-square max-w-md mx-auto flex items-center justify-center">
        <div 
          className="absolute w-[95%] h-[95%] rounded-full border-4 border-dashed border-secondary transition-transform duration-[5000ms] ease-in-out"
          style={{
            transform: isSpinning ? `rotate(${wheelRotation + 360 * 10}deg)` : `rotate(${wheelRotation}deg)`,
          }}
        >
          {participants.map((p, i) => (
            <div
              key={p.id}
              className="absolute top-1/2 left-1/2 w-1/2 h-1 origin-left text-sm"
              style={{ transform: `rotate(${i * itemAngle}deg)` }}
            >
              <span className={cn(
                "ml-4 p-1 rounded",
                winner && winner.id === p.id && 'bg-yellow-300 font-bold'
                )}>{p.name}</span>
            </div>
          ))}
        </div>
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-primary rounded-full z-10"></div>
        <div className="absolute top-1/2 right-[-10px] -translate-y-1/2 text-primary z-20">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
            <path d="M15 4L6 12l9 8z"/>
          </svg>
        </div>
        
        <Button 
          onClick={spin}
          disabled={isSpinning}
          size="lg"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full text-lg font-bold flex-col gap-1 shadow-lg"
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
