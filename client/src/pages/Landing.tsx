import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { BookOpen, TrendingUp, Users, ShieldCheck, ArrowRight } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-primary" />
            <span className="text-xl font-display font-bold text-foreground">StudyHub</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="/api/login" className="text-sm font-medium text-muted-foreground hover:text-foreground hidden sm:block">Sign In</a>
            <Button asChild className="rounded-full shadow-lg hover:shadow-primary/25">
              <a href="/api/login">Get Started</a>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl translate-x-1/3 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 -z-10 w-[400px] h-[400px] bg-blue-400/5 rounded-full blur-3xl -translate-x-1/3 translate-y-1/4" />

        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-8 animate-fade-in-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            New Semester Resources Added
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold text-foreground tracking-tight mb-6 leading-tight max-w-4xl mx-auto">
            Your Academic Success <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">Starts Here</span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Access verified past questions, comprehensive study materials, and smart GPA tracking tools. Join thousands of students achieving excellence.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="h-14 px-8 rounded-full text-lg shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300" asChild>
              <a href="/api/login">Start Studying Now <ArrowRight className="ml-2 w-5 h-5" /></a>
            </Button>
            <Button variant="outline" size="lg" className="h-14 px-8 rounded-full text-lg border-2" asChild>
              <a href="#features">Explore Features</a>
            </Button>
          </div>

          {/* Hero Image / Abstract Visualization */}
          <div className="mt-20 relative mx-auto max-w-5xl rounded-2xl border border-border bg-card/50 backdrop-blur-sm shadow-2xl overflow-hidden aspect-[16/9]">
            {/* Using a tech/abstract image from unsplash for a modern look */}
            {/* abstract geometric blue shapes */}
            <img 
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop" 
              alt="Platform Preview" 
              className="w-full h-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-secondary/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold text-foreground mb-4">Everything you need to excel</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A comprehensive suite of tools designed specifically for university students to manage their academic journey.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureItem 
              icon={<BookOpen className="w-8 h-8 text-blue-500" />}
              title="Verified Resources"
              description="Access a vast library of past questions, lecture notes, and textbooks curated by top students and faculty."
            />
            <FeatureItem 
              icon={<TrendingUp className="w-8 h-8 text-green-500" />}
              title="GPA Tracking"
              description="Calculate and visualize your academic performance. Set goals and track your progress semester by semester."
            />
            <FeatureItem 
              icon={<ShieldCheck className="w-8 h-8 text-purple-500" />}
              title="Practice Tests"
              description="Test your knowledge with our CBT interface. Get instant feedback and identify areas for improvement."
            />
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex flex-col items-center">
            <Users className="w-12 h-12 text-primary mb-6" />
            <h2 className="text-3xl font-display font-bold text-foreground mb-6">Trusted by Scholars</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mb-10">
              "StudyHub transformed my study routine. The access to organized past questions saved me countless hours of searching."
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden">
                {/* student portrait */}
                <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop" alt="Student" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-foreground">Alex Johnson</p>
                <p className="text-sm text-muted-foreground">Computer Science, Year 3</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" />
            <span className="font-display font-bold text-foreground">StudyHub</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 StudyHub. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary">Privacy</a>
            <a href="#" className="hover:text-primary">Terms</a>
            <a href="#" className="hover:text-primary">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureItem({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-card p-8 rounded-2xl border border-border shadow-sm hover:shadow-md transition-all">
      <div className="mb-6 bg-background p-4 rounded-xl inline-block border border-border/50">{icon}</div>
      <h3 className="text-xl font-bold mb-3 font-display">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}
