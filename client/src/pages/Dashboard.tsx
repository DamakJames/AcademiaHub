import { useAuth } from "@/hooks/use-auth";
import { Sidebar, MobileNav } from "@/components/Sidebar";
import { FeatureCard } from "@/components/FeatureCard";
import { BookOpen, GraduationCap, TrendingUp, Search, Bell } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  // Determine user plan display
  const planName = "Free Plan"; // Default, would come from DB in real app if extended
  // In a real app, check user.subscriptionStatus or similar

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar />
      <main className="flex-1 md:ml-64 pb-20 md:pb-8">
        {/* Header */}
        <header className="h-16 border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-30 px-6 flex items-center justify-between">
          <h1 className="text-xl font-display font-semibold">Dashboard</h1>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="text-muted-foreground">
              <Search className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-muted-foreground">
              <Bell className="w-5 h-5" />
            </Button>
          </div>
        </header>

        <div className="p-6 max-w-7xl mx-auto space-y-8">
          {/* Welcome Card */}
          <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10">
              <h2 className="text-3xl font-display font-bold mb-2">Welcome back, {user?.firstName}!</h2>
              <p className="text-blue-100 mb-6 max-w-xl">
                You are currently on the <span className="font-semibold bg-white/20 px-2 py-0.5 rounded text-white">{planName}</span>. 
                Keep up your study streak to achieve your academic goals.
              </p>
              <div className="flex gap-4">
                <Button variant="secondary" className="font-semibold" asChild>
                  <Link href="/resources">Browse Resources</Link>
                </Button>
                <Button 
                  className="bg-white/20 hover:bg-white/30 text-white border-none backdrop-blur-sm" 
                  asChild
                >
                  <Link href="/subscribe">Upgrade Plan</Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Access</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link href="/resources">
                <FeatureCard 
                  title="Study Resources" 
                  description="Access 500+ past questions and lecture notes."
                  icon={<BookOpen className="w-6 h-6" />}
                  className="h-full"
                />
              </Link>
              <Link href="/tests">
                <FeatureCard 
                  title="Practice Tests" 
                  description="Take a quick test to evaluate your knowledge."
                  icon={<GraduationCap className="w-6 h-6" />}
                  className="h-full"
                />
              </Link>
              <Link href="/gpa">
                <FeatureCard 
                  title="GPA Calculator" 
                  description="Track your semester grades and CGPA."
                  icon={<TrendingUp className="w-6 h-6" />}
                  className="h-full"
                />
              </Link>
            </div>
          </div>

          {/* Recent Activity Section Placeholder */}
          <div className="border border-border rounded-xl bg-card p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold">Recent Activity</h3>
              <Button variant="ghost" size="sm" className="text-muted-foreground">View All</Button>
            </div>
            <div className="flex flex-col gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-4 p-3 hover:bg-muted/50 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-border/50">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                    {i === 1 ? 'M' : i === 2 ? 'P' : 'C'}
                  </div>
                  <div>
                    <p className="font-medium text-sm text-foreground">Viewed "MTH 101 Past Questions"</p>
                    <p className="text-xs text-muted-foreground">2 hours ago</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <MobileNav />
    </div>
  );
}
