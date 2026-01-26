import { Sidebar, MobileNav } from "@/components/Sidebar";
import { useHousing, useAgents } from "@/hooks/use-housing";
import { FeatureCard } from "@/components/FeatureCard";
import { MapPin, DollarSign, User } from "lucide-react";

export default function Housing() {
  const { data: listings, isLoading: listingsLoading } = useHousing();
  const { data: agents, isLoading: agentsLoading } = useAgents();

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar />
      <main className="flex-1 md:ml-64 pb-20 md:pb-8">
        <header className="h-16 border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-30 px-6 flex items-center justify-between">
          <h1 className="text-xl font-display font-semibold">Student Housing</h1>
        </header>

        <div className="p-6 max-w-7xl mx-auto space-y-12">
          {/* Listings */}
          <section>
            <h2 className="text-2xl font-bold mb-6">Available Listings</h2>
            {listingsLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => <div key={i} className="h-64 bg-muted animate-pulse rounded-xl" />)}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {listings?.map((item) => (
                  <FeatureCard
                    key={item.id}
                    title={item.location}
                    description={item.description || "No description provided."}
                    image={item.imageUrl || `https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=500&auto=format&fit=crop`} // hostel interior
                    footer={
                      <div className="flex justify-between items-center text-sm font-medium">
                        <span className="flex items-center text-primary">
                          <DollarSign className="w-4 h-4" /> {item.price}/yr
                        </span>
                        <span className="flex items-center text-muted-foreground">
                          <MapPin className="w-4 h-4 mr-1" /> Near Campus
                        </span>
                      </div>
                    }
                  />
                ))}
              </div>
            )}
          </section>

          {/* Agents */}
          <section>
            <h2 className="text-2xl font-bold mb-6">Verified Agents</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {agentsLoading ? (
                [1, 2, 3, 4].map(i => <div key={i} className="h-40 bg-muted animate-pulse rounded-xl" />)
              ) : (
                agents?.map(agent => (
                  <div key={agent.id} className="bg-card p-6 rounded-xl border border-border flex flex-col items-center text-center">
                    <div className="w-20 h-20 rounded-full bg-muted mb-4 overflow-hidden">
                      <img src={agent.imageUrl || `https://ui-avatars.com/api/?name=${agent.name}`} alt={agent.name} className="w-full h-full object-cover" />
                    </div>
                    <h3 className="font-bold text-lg">{agent.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{agent.area} Area</p>
                    <div className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-medium">
                      {agent.contactInfo}
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>
      </main>
      <MobileNav />
    </div>
  );
}
