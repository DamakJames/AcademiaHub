import { Sidebar, MobileNav } from "@/components/Sidebar";
import { useResources } from "@/hooks/use-resources";
import { FeatureCard } from "@/components/FeatureCard";
import { FileText, Book, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";

export default function Resources() {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<string | undefined>();
  const [location, setLocation] = useLocation();

  const { data: resources, isLoading } = useResources({ search, type: filterType });

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar />
      <main className="flex-1 md:ml-64 pb-20 md:pb-8">
        <header className="h-16 border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-30 px-6 flex items-center justify-between">
          <h1 className="text-xl font-display font-semibold">Study Resources</h1>
        </header>

        <div className="p-6 max-w-7xl mx-auto space-y-6">
          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 bg-card p-4 rounded-xl border border-border shadow-sm">
            <div className="flex-1">
              <Input 
                placeholder="Search by course code or title..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-background"
              />
            </div>
            <div className="flex gap-2">
              <Select onValueChange={(val) => setFilterType(val === "all" ? undefined : val)}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Resource Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="past_question">Past Questions</SelectItem>
                  <SelectItem value="material">Lecture Materials</SelectItem>
                  <SelectItem value="textbook">Textbooks</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon">
                <Filter className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-48 bg-muted animate-pulse rounded-xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resources?.length === 0 ? (
                <div className="col-span-full text-center py-12 text-muted-foreground">
                  No resources found matching your criteria.
                </div>
              ) : (
                resources?.map((resource) => (
                  <FeatureCard
                    key={resource.id}
                    title={resource.title}
                    description={resource.description}
                    icon={resource.type === 'past_question' ? <FileText className="w-5 h-5" /> : <Book className="w-5 h-5" />}
                    locked={resource.isPremium} // Mock logic: assume user is free for now unless premium
                    onClick={() => setLocation(`/resources/${resource.id}`)}
                    footer={
                      <div className="flex gap-2 text-xs text-muted-foreground">
                        <span className="bg-muted px-2 py-1 rounded">{resource.courseCode}</span>
                        <span className="bg-muted px-2 py-1 rounded capitalize">{resource.type.replace('_', ' ')}</span>
                      </div>
                    }
                  />
                ))
              )}
            </div>
          )}
        </div>
      </main>
      <MobileNav />
    </div>
  );
}
