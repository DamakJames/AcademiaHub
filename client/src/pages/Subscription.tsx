import { Sidebar, MobileNav } from "@/components/Sidebar";
import { useUpgradeSubscription } from "@/hooks/use-subscription";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";

export default function Subscription() {
  const { user } = useAuth();
  const upgrade = useUpgradeSubscription();
  const { toast } = useToast();

  const handleUpgrade = (plan: 'basic' | 'premium') => {
    upgrade.mutate(plan, {
      onSuccess: () => {
        toast({
          title: "Subscription Updated",
          description: `You have successfully upgraded to the ${plan} plan.`,
        });
      },
      onError: () => {
        toast({
          title: "Upgrade Failed",
          description: "Something went wrong. Please try again.",
          variant: "destructive",
        });
      }
    });
  };

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar />
      <main className="flex-1 md:ml-64 pb-20 md:pb-8">
        <header className="h-16 border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-30 px-6 flex items-center justify-between">
          <h1 className="text-xl font-display font-semibold">Plans & Pricing</h1>
        </header>

        <div className="p-6 max-w-7xl mx-auto">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <h2 className="text-3xl font-display font-bold mb-4">Invest in your academic future</h2>
            <p className="text-muted-foreground text-lg">Choose the plan that fits your needs. Unlimited access to study materials and practice tests.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free */}
            <div className="bg-card p-8 rounded-2xl border border-border shadow-sm flex flex-col">
              <div className="mb-4">
                <span className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Free</span>
              </div>
              <h3 className="text-2xl font-bold mb-2">Basic Access</h3>
              <div className="flex items-baseline mb-6">
                <span className="text-4xl font-bold">$0</span>
                <span className="text-muted-foreground ml-2">/month</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                {['Public Resources', 'Basic GPA Calculator', 'Housing Listings'].map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3" />
                    </div>
                    <span className="text-sm text-foreground/80">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="w-full" disabled>Current Plan</Button>
            </div>

            {/* Basic */}
            <div className="bg-card p-8 rounded-2xl border-2 border-primary/10 shadow-lg flex flex-col relative overflow-hidden">
              <div className="mb-4">
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Basic</span>
              </div>
              <h3 className="text-2xl font-bold mb-2">Standard</h3>
              <div className="flex items-baseline mb-6">
                <span className="text-4xl font-bold">$5</span>
                <span className="text-muted-foreground ml-2">/month</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                {['All Free features', 'Unlimited Practice Tests', 'Access to Past Questions', 'No Ads'].map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3" />
                    </div>
                    <span className="text-sm font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button 
                className="w-full" 
                onClick={() => handleUpgrade('basic')}
                disabled={upgrade.isPending}
              >
                Upgrade to Basic
              </Button>
            </div>

            {/* Premium */}
            <div className="bg-gradient-to-b from-slate-900 to-slate-800 text-white p-8 rounded-2xl shadow-xl flex flex-col relative transform md:-translate-y-4">
               <div className="absolute top-0 right-0 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-bl-lg">POPULAR</div>
              <div className="mb-4">
                <span className="bg-white/20 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Premium</span>
              </div>
              <h3 className="text-2xl font-bold mb-2">Scholar</h3>
              <div className="flex items-baseline mb-6">
                <span className="text-4xl font-bold">$12</span>
                <span className="text-muted-foreground text-white/60 ml-2">/month</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                {['All Standard features', 'Exclusive Textbooks', 'Priority Support', 'Advanced GPA Analytics', 'Offline Access'].map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-yellow-400 text-black flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3" />
                    </div>
                    <span className="text-sm font-medium text-white/90">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button 
                className="w-full bg-white text-slate-900 hover:bg-white/90"
                onClick={() => handleUpgrade('premium')}
                disabled={upgrade.isPending}
              >
                Get Premium
              </Button>
            </div>
          </div>
        </div>
      </main>
      <MobileNav />
    </div>
  );
}
