import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  GraduationCap, 
  Briefcase, 
  ShoppingCart, 
  Code, 
  Building, 
  BookOpen, 
  Home, 
  Server,
  Newspaper
} from "lucide-react";

const Header = () => {
  const navigation = [
    { name: "Home", href: "/", icon: Home },
    { name: "Scholarships", href: "/scholarships", icon: GraduationCap },
    { name: "Jobs", href: "/jobs", icon: Briefcase },
    { name: "Marketplace", href: "/marketplace", icon: ShoppingCart },
    { name: "Freelance", href: "/freelance", icon: Code },
    { name: "Directory", href: "/directory", icon: Building },
    { name: "Academy", href: "/academy", icon: BookOpen },
    { name: "Real Estate", href: "/real-estate", icon: Home },
    { name: "Hosting", href: "/hosting", icon: Server },
    { name: "News", href: "/news", icon: Newspaper },
  ];

  return (
    <header className="bg-gradient-primary shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-ethio-yellow rounded-full p-2">
              <GraduationCap className="h-6 w-6 text-primary" />
            </div>
            <span className="text-2xl font-bold text-primary-foreground">
              EthioWeb.net
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className="flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium text-primary-foreground hover:bg-primary/20 transition-colors"
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            className="lg:hidden text-primary-foreground hover:bg-primary/20"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;