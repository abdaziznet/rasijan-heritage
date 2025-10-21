'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { HeartHandshake } from "lucide-react";
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { GoogleAuthProvider, signInWithRedirect, getRedirectResult } from 'firebase/auth';
import { useAuth, useUser } from '@/firebase';

function GoogleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" {...props}>
      <title>Google Logo</title>
      <clipPath id="g">
        <path d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
      </clipPath>
      <g clipPath="url(#g)">
        <path fill="#FBBC05" d="M0 37V11l17 13z" />
        <path fill="#EA4335" d="M0 11l17 13 7-6.1L48 14V0H0z" />
        <path fill="#34A853" d="M0 37l30-23 7.9 1L48 0v48H0z" />
        <path fill="#4285F4" d="M48 48L17 24l-4-3 35-10z" />
      </g>
    </svg>
  );
}

export default function LoginPage() {
  const auth = useAuth();
  const { user, loading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (loading) {
      return; // Wait for Firebase auth to initialize
    }
    if (user) {
      router.push('/dashboard');
    } else if (auth) {
      // If no user, check for redirect result. This is crucial for the redirect flow.
      getRedirectResult(auth).catch((error) => {
        // Handle errors from getRedirectResult, such as `auth/account-exists-with-different-credential`
        console.error("Error from getRedirectResult: ", error);
      });
    }
  }, [user, loading, auth, router]);


  const signInWithGoogle = async () => {
    if (auth) {
      const provider = new GoogleAuthProvider();
      // Using signInWithRedirect is essential in some environments like Firebase Studio
      await signInWithRedirect(auth, provider);
    } else {
        console.error("Firebase auth object is not available.");
    }
  };

  // Render a loading state to prevent the login UI from flashing
  if (loading || user) {
    return <div className="flex min-h-screen w-full items-center justify-center">Loading...</div>;
  }

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-background to-secondary p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HeartHandshake className="h-8 w-8" />
          </div>
          <CardTitle className="font-headline text-3xl font-bold text-primary-foreground/90">
            Rasijan Heritage
          </CardTitle>
          <CardDescription>
            Connecting families, one moment at a time.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-6 p-6">
          <p className="text-center text-sm text-muted-foreground">
            Sign in to access your family dashboard.
          </p>
          <Button variant="outline" className="w-full h-12 text-base" onClick={signInWithGoogle} disabled={!auth}>
            <GoogleIcon className="mr-3 h-6 w-6" />
            Sign in with Google
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
