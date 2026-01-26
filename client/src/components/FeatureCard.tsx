import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Lock } from "lucide-react";

interface FeatureCardProps {
  title: string;
  description: string;
  icon?: ReactNode;
  locked?: boolean;
  onClick?: () => void;
  className?: string;
  footer?: ReactNode;
  image?: string;
}

export function FeatureCard({ title, description, icon, locked, onClick, className, footer, image }: FeatureCardProps) {
  return (
    <div 
      onClick={locked ? undefined : onClick}
      className={cn(
        "group relative bg-card rounded-xl border border-border shadow-sm overflow-hidden transition-all duration-300",
        !locked && "hover:shadow-lg hover:border-primary/30 cursor-pointer hover:-translate-y-1",
        locked && "opacity-75 cursor-not-allowed bg-muted/30",
        className
      )}
    >
      {image && (
        <div className="h-40 w-full overflow-hidden relative">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          {icon && (
            <div className="absolute bottom-4 left-4 text-white bg-white/20 backdrop-blur-md p-2 rounded-lg">
              {icon}
            </div>
          )}
        </div>
      )}

      <div className="p-6">
        {!image && icon && (
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
            {icon}
          </div>
        )}
        
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
            {title}
          </h3>
          {locked && <Lock className="w-4 h-4 text-muted-foreground" />}
        </div>
        
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
          {description}
        </p>

        {footer && (
          <div className="mt-4 pt-4 border-t border-border/50">
            {footer}
          </div>
        )}
      </div>

      {locked && (
        <div className="absolute inset-0 bg-background/10 backdrop-blur-[1px] flex items-center justify-center">
          <div className="bg-background/90 backdrop-blur-md px-4 py-2 rounded-full border border-border shadow-lg flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
            <Lock className="w-3 h-3" />
            Premium Only
          </div>
        </div>
      )}
    </div>
  );
}
