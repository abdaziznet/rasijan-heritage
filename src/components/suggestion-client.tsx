'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  suggestFamilyActivities,
  type SuggestFamilyActivitiesOutput,
} from '@/ai/flows/suggest-family-activities';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Loader2, Wand2, Tent, Palette, TramFront } from 'lucide-react';

const formSchema = z.object({
  location: z.string().min(2, { message: 'Location is required.' }),
  interests: z.string().min(2, { message: 'Please list some interests.' }),
});

const icons = [
    <Tent key="1" className="h-8 w-8 text-primary" />,
    <Palette key="2" className="h-8 w-8 text-primary" />,
    <TramFront key="3" className="h-8 w-8 text-primary" />,
]

export function SuggestionClient() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SuggestFamilyActivitiesOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      location: '',
      interests: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const res = await suggestFamilyActivities(values);
      setResult(res);
    } catch (e) {
      setError('An error occurred while getting suggestions. Please try again.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Event Idea Generator</CardTitle>
          <CardDescription>
            Let AI help you find the perfect family-friendly activity.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Location</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., San Francisco Bay Area" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="interests"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Family Interests</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., museums, parks, hiking" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={loading} className="w-full">
                {loading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Wand2 className="mr-2 h-4 w-4" />
                )}
                Get Suggestions
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <div className="w-full">
        <Card className="min-h-full">
          <CardHeader>
            <CardTitle>Suggestions</CardTitle>
            <CardDescription>Here are some ideas for your next family outing.</CardDescription>
          </CardHeader>
          <CardContent>
            {loading && (
              <div className="flex flex-col items-center justify-center text-muted-foreground space-y-4 py-8">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
                <p>Thinking of great ideas...</p>
              </div>
            )}
            {error && <p className="text-destructive">{error}</p>}
            {result && result.activities.length > 0 && (
              <ul className="space-y-4">
                {result.activities.map((activity, index) => (
                  <li key={index} className="flex items-start gap-4 p-4 bg-secondary/30 rounded-lg">
                    <div className="flex-shrink-0 mt-1">
                        {icons[index % icons.length]}
                    </div>
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            )}
             {!loading && !result && !error && (
                <div className="flex flex-col items-center justify-center text-center text-muted-foreground space-y-4 py-8">
                    <Wand2 className="h-10 w-10" />
                    <p>Your personalized event suggestions will appear here.</p>
                </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
