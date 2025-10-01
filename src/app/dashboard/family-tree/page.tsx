import { FamilyTreeChart } from '@/components/family-tree-chart';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { familyMembers } from '@/lib/data';

export default function FamilyTreePage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold font-headline">Family Tree</h1>
        <p className="text-muted-foreground">
          Visualize your family connections and heritage.
        </p>
      </header>
      <Card className="w-full h-[70vh] shadow-lg">
        <CardContent className="p-0 h-full">
            <FamilyTreeChart data={familyMembers} />
        </CardContent>
      </Card>
    </div>
  );
}
