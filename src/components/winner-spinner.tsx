
'use client';

import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Award, Trophy } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import type { FamilyMember } from '@/lib/data';

// More vibrant colors for the wheel segments
const segmentColors = [
  'hsl(var(--chart-1))',
  'hsl(var(--chart-2))',
  'hsl(var(--chart-3))',
  'hsl(var(--chart-4))',
  'hsl(var(--chart-5))',
];

interface WinnerSpinnerProps {
    participants: FamilyMember[];
}

export function WinnerSpinner({ participants }: WinnerSpinnerProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState<FamilyMember | null>(null);
  const [finalRotation, setFinalRotation] = useState(0);
  const [showWinnerDialog, setShowWinnerDialog] = useState(false);
  const [wheelRotation, setWheelRotation] = useState(0);

  // Avoid hydration issues by calculating random values on the client only
  const [spinSeed, setSpinSeed] = useState(0);
  useEffect(() => {
    setSpinSeed(Math.random());
  }, []);

  
  const spin = () => {
    if (isSpinning || participants.length === 0) return;
    setIsSpinning(true);
    setWinner(null);

    const winnerIdx = Math.floor(Math.random() * participants.length);
    const itemAngle = 360 / participants.length;
    
    // Add a random offset to stop within the segment, not just at the center
    // Add a small margin (e.g., 5 degrees) from the edges for better visual
    const randomOffset = (Math.random() * (itemAngle - 10)) - (itemAngle / 2) + 5;
    const baseAngle = -winnerIdx * itemAngle;
    const finalAngle = baseAngle + randomOffset;
    
    setFinalRotation(finalAngle);

    // Start the animation
    setWheelRotation(prev => prev + 360 * 15 + (finalAngle - (prev % 360)));

    setTimeout(() => {
      setIsSpinning(false);
      setWinner(participants[winnerIdx]);
      setShowWinnerDialog(true);
    }, 8100);
  };

  const itemAngle = 360 / participants.length;

  const getPath = (angle: number, radius: number): string => {
    const startAngle = -angle / 2;
    const endAngle = angle / 2;
    const start = {
      x: radius + radius * Math.sin(startAngle * Math.PI / 180),
      y: radius - radius * Math.cos(startAngle * Math.PI / 180),
    };
    const end = {
      x: radius + radius * Math.sin(endAngle * Math.PI / 180),
      y: radius - radius * Math.cos(endAngle * Math.PI / 180),
    };
    return `M ${radius},${radius} L ${start.x},${start.y} A ${radius},${radius} 0 0,1 ${end.x},${end.y} Z`;
  };
  
  const getTextPath = (angle: number, radius: number): string => {
    const textRadius = radius * 0.7; // Position text inside the segment
    const startAngle = -angle / 4; // Adjust text curve
    const endAngle = angle / 4;
    const start = {
      x: radius + textRadius * Math.sin(startAngle * Math.PI / 180),
      y: radius - textRadius * Math.cos(startAngle * Math.PI / 180),
    };
    const end = {
      x: radius + textRadius * Math.sin(endAngle * Math.PI / 180),
      y: radius - textRadius * Math.cos(endAngle * Math.PI / 180),
    };
    return `M ${start.x},${start.y} A ${textRadius},${textRadius} 0 0,1 ${end.x},${end.y}`;
  };

  if (participants.length === 0) {
    return (
      <div className="relative w-full aspect-square max-w-sm mx-auto flex items-center justify-center">
        <div className="text-center text-muted-foreground">
          <p>No participants to display.</p>
          <p>Add members to the arisan.</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="relative w-full aspect-square max-w-sm mx-auto flex items-center justify-center">
        {/* The Pointer */}
        <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 z-20 text-primary drop-shadow-lg">
          <svg width="40" height="50" viewBox="0 0 100 125" fill="currentColor">
            <path d="M50 0 L100 50 L50 125 L0 50 Z" />
          </svg>
        </div>

        <div 
          className="absolute w-full h-full rounded-full transition-transform"
          style={{ 
            transform: `rotate(${wheelRotation}deg)`,
            transitionDuration: isSpinning ? '8000ms' : '0ms',
            transitionTimingFunction: 'cubic-bezier(0.1, 0.5, 0.2, 1)',
          }}
        >
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <defs>
              {participants.map((p, i) => (
                <path key={`textpath-${p.id}`} id={`text-path-${i}`} d={getTextPath(itemAngle, 100)} />
              ))}
            </defs>
            <g>
              {participants.map((p, i) => (
                <g key={p.id} transform={`rotate(${i * itemAngle} 100 100)`}>
                  <path
                    d={getPath(itemAngle, 100)}
                    fill={segmentColors[i % segmentColors.length]}
                    stroke="hsl(var(--card))"
                    strokeWidth="2"
                  />
                  <text 
                    fill="hsl(var(--card-foreground))"
                    fontSize="10"
                    fontWeight="bold"
                    textAnchor="middle"
                  >
                    <textPath href={`#text-path-${i}`} startOffset="50%">
                      {p.name}
                    </textPath>
                  </text>
                </g>
              ))}
            </g>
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
