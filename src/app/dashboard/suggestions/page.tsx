import { SuggestionClient } from "@/components/suggestion-client";

export default function SuggestionsPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold font-headline">Event Suggestions</h1>
        <p className="text-muted-foreground">
          Stuck for ideas? Get AI-powered suggestions for your next family adventure.
        </p>
      </header>
      <SuggestionClient />
    </div>
  );
}
