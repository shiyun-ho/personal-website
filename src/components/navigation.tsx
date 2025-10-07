"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Blog", href: "/blog" },
  { name: "Portfolio", href: "/portfolio" },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border transition-all duration-300 hover:bg-background/90 hover:shadow-lg nav-entrance">
      <div className="flex justify-between items-center h-14 px-4 sm:px-6 lg:px-8">
        <Link 
          href="/" 
          className="text-xl font-zapf font-medium hover:opacity-80 transition-all duration-300 hover:scale-110 hover:text-primary"
        >
          Shi Yun
        </Link>
        
        <div className="hidden md:flex space-x-1">
          {navigation.map((item, index) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "text-lg font-medium transition-all duration-300 hover:text-foreground relative group py-1.5 px-3 rounded-lg hover:bg-muted/20 hover:scale-110 hover:shadow-2xl hover:-translate-y-0.5 hover:font-semibold",
                pathname === item.href
                  ? "text-foreground bg-muted/20 shadow-md scale-105 font-semibold"
                  : "text-muted-foreground"
              )}
              style={{ 
                animationDelay: `${index * 0.05}s`,
                animationFillMode: 'forwards'
              }}
            >
              <span className="relative z-10 transition-colors duration-300 group-hover:text-primary">
                {item.name}
              </span>
              
              {/* Simple underline for active state */}
              {pathname === item.href && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full"></span>
              )}
            </Link>
          ))}
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            type="button"
            className="text-muted-foreground hover:text-foreground transition-all duration-300 hover:scale-110 p-2 rounded-lg hover:bg-muted/50 hover:shadow-md"
            aria-label="Open menu"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
