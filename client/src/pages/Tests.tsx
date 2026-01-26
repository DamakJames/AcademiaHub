import { Sidebar, MobileNav } from "@/components/Sidebar";
import { useTests } from "@/hooks/use-tests";
import { FeatureCard } from "@/components/FeatureCard";
import { Clock, HelpCircle } from "lucide-react";
import { useLocation } from "wouter";

export default function Tests() {
  const { data: tests, isLoading } = useTests();
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar />
      <main className="flex-1 md:ml-64 pb-20 md:pb-8">
        <header className="h-16 border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-30 px-6 flex items-center justify-between">
          <h1 className="text-xl font-display font-semibold">Practice Tests</h1>
        </header>

        <div className="p-6 max-w-7xl mx-auto">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2">Available Tests</h2>
            <p className="text-muted-foreground">Sharpen your skills with timed practice questions.</p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-48 bg-muted animate-pulse rounded-xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tests?.map((test) => (
                <FeatureCard
                  key={test.id}
                  title={test.title}
                  description={test.description || "No description provided."}
                  icon={<HelpCircle className="w-5 h-5" />}
                  locked={test.isPremium}
                  onClick={() => setLocation(`/tests/${test.id}`)}
                  footer={
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {test.durationMinutes} mins
                      </div>
                      <div className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full font-medium">
                        {test.courseCode}
                      </div>
                    </div>
                  }
                />
              ))}
            </div>
          )}
        </div>
      </main>
      <MobileNav />
    </div>
  );
}
