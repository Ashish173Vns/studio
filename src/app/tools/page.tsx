import { Wrench } from "lucide-react";

export default function ToolsPage() {
  return (
    <div className="container py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
          Our Toolkit
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-xl text-muted-foreground">
          Powerful tools to enhance your writing and learning experience.
        </p>
      </div>
      <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg">
        <Wrench className="h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="font-headline text-2xl font-semibold">AI Grammar Tool Coming Soon</h2>
        <p className="mt-2 max-w-md text-muted-foreground">
            We're building an intelligent grammar checker that provides smart, context-aware feedback on your writing. Check back soon!
        </p>
      </div>
    </div>
  );
}
