import { useParams, Link } from "wouter";
import { useResource } from "@/hooks/use-resources";
import { useAuth } from "@/hooks/use-auth";
import { Sidebar } from "@/components/Sidebar";
import { ArrowLeft, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ResourceReader() {
  const { id } = useParams();
  const { data: resource, isLoading, error } = useResource(Number(id));
  const { user } = useAuth();

  if (isLoading) return <div className="h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" /></div>;

  if (error) {
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-4 text-center p-4">
        <div className="w-16 h-16 bg-destructive/10 text-destructive rounded-full flex items-center justify-center">
          <Lock className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold">Access Denied</h1>
        <p className="text-muted-foreground max-w-md">
          {error.message === "Premium access required" 
            ? "This resource is available exclusively to Premium members. Upgrade your plan to access it."
            : "The resource you are looking for does not exist or has been removed."}
        </p>
        <Button asChild>
          <Link href="/subscribe">Upgrade to Premium</Link>
        </Button>
        <Button variant="ghost" asChild>
          <Link href="/resources">Back to Resources</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar />
      <main className="flex-1 md:ml-64 relative">
        <header className="h-16 border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-30 px-6 flex items-center gap-4">
          <Link href="/resources">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <h1 className="text-lg font-semibold truncate">{resource?.title}</h1>
        </header>

        <div className="max-w-4xl mx-auto p-8 min-h-[calc(100vh-4rem)]">
          <div className="bg-card shadow-lg border border-border rounded-xl p-8 md:p-12 relative watermark-container no-select">
            {/* Watermark */}
            <div className="watermark-text">
              {user?.firstName} {user?.lastName} - {user?.email}
            </div>

            <h1 className="text-3xl font-display font-bold mb-2">{resource?.title}</h1>
            <div className="flex gap-3 text-sm text-muted-foreground mb-8 pb-4 border-b border-border">
              <span>{resource?.courseCode}</span>
              <span>•</span>
              <span className="capitalize">{resource?.type.replace('_', ' ')}</span>
              <span>•</span>
              <span>{new Date(resource?.createdAt || "").toLocaleDateString()}</span>
            </div>

            <div className="prose prose-blue max-w-none text-foreground/90 leading-loose">
              {/* In a real app, this would handle markdown or PDF rendering */}
              {resource?.content ? (
                <div className="whitespace-pre-wrap">{resource.content}</div>
              ) : (
                <div className="text-center py-20 text-muted-foreground bg-muted/20 rounded-lg border border-dashed border-border">
                  <p>Content preview not available in this demo.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
