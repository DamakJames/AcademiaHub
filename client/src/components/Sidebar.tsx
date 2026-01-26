import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  Library, 
  GraduationCap, 
  Calculator, 
  Home, 
  CreditCard,
  LogOut,
  UserCircle
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";

export function Sidebar() {
  const [location] = useLocation();
  const { user, logout } = useAuth();

  const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/resources", label: "Study Resources", icon: Library },
    { href: "/tests", label: "Practice Tests", icon: GraduationCap },
    { href: "/gpa", label: "GPA Calculator", icon: Calculator },
    { href: "/housing", label: "Housing", icon: Home },
    { href: "/subscribe", label: "Subscription", icon: CreditCard },
  ];

  return (
    <div className="h-full min-h-screen w-64 bg-card border-r border-border flex flex-col fixed left-0 top-0 z-40 hidden md:flex">
      <div className="p-6 border-b border-border/50">
        <h1 className="text-2xl font-display font-bold text-primary tracking-tight">
          Study<span className="text-foreground">Hub</span>
        </h1>
        <p className="text-xs text-muted-foreground mt-1">Academic Excellence</p>
      </div>

      <div className="flex-1 py-6 px-4 space-y-1">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href} className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
              isActive 
                ? "bg-primary/10 text-primary shadow-sm" 
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}>
              <item.icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-muted-foreground")} />
              {item.label}
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-border/50 bg-muted/20">
        <div className="flex items-center gap-3 mb-4 px-2">
          {user?.profileImageUrl ? (
            <img src={user.profileImageUrl} alt="Profile" className="w-10 h-10 rounded-full border border-border" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <UserCircle className="w-6 h-6" />
            </div>
          )}
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium truncate text-foreground">{user?.firstName || "Student"}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
          </div>
        </div>
        <Button 
          variant="outline" 
          className="w-full justify-start text-muted-foreground hover:text-destructive hover:bg-destructive/10 hover:border-destructive/20 transition-colors"
          onClick={() => logout()}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Sign Out
        </Button>
      </div>
    </div>
  );
}

export function MobileNav() {
  // Simple bottom nav for mobile
  const [location] = useLocation();
  const navItems = [
    { href: "/dashboard", icon: LayoutDashboard },
    { href: "/resources", icon: Library },
    { href: "/tests", icon: GraduationCap },
    { href: "/gpa", icon: Calculator },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-background border-t border-border z-50 px-4 py-2 flex justify-between items-center shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      {navItems.map((item) => {
        const isActive = location === item.href;
        return (
          <Link key={item.href} href={item.href} className={cn(
            "p-3 rounded-xl transition-colors",
            isActive ? "bg-primary/10 text-primary" : "text-muted-foreground"
          )}>
            <item.icon className="w-6 h-6" />
          </Link>
        );
      })}
      <Link href="/subscribe" className={cn(
        "p-3 rounded-xl transition-colors",
        location === "/subscribe" ? "bg-primary/10 text-primary" : "text-muted-foreground"
      )}>
        <CreditCard className="w-6 h-6" />
      </Link>
    </div>
  );
}
