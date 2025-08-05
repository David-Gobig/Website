import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Briefcase, ShoppingCart, Code, Building, BookOpen, Home, Server, Newspaper } from "lucide-react";

const Index = () => {
  const modules = [
    { name: "Scholarships", href: "/scholarships", icon: GraduationCap, desc: "Find scholarship opportunities" },
    { name: "Jobs", href: "/jobs", icon: Briefcase, desc: "Discover career opportunities" },
    { name: "Marketplace", href: "/marketplace", icon: ShoppingCart, desc: "Buy & sell products" },
    { name: "Freelance", href: "/freelance", icon: Code, desc: "Find freelance work" },
    { name: "Directory", href: "/directory", icon: Building, desc: "Business directory" },
    { name: "Academy", href: "/academy", icon: BookOpen, desc: "Learn new skills" },
    { name: "Real Estate", href: "/real-estate", icon: Home, desc: "Find properties" },
    { name: "Hosting", href: "/hosting", icon: Server, desc: "Web hosting services" },
    { name: "News", href: "/news", icon: Newspaper, desc: "Latest Ethiopian news" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-gradient-hero text-primary-foreground py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Welcome to EthioWeb.net</h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Your comprehensive platform for scholarships, jobs, marketplace, education, and services in Ethiopia
          </p>
          <Button size="lg" className="bg-ethio-yellow text-primary hover:bg-ethio-yellow/90">
            Explore Modules
          </Button>
        </div>
      </div>

      {/* Modules Grid */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Explore Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module) => {
            const Icon = module.icon;
            return (
              <Link key={module.name} to={module.href}>
                <Card className="hover:shadow-lg transition-shadow h-full">
                  <CardHeader className="text-center">
                    <Icon className="h-12 w-12 text-primary mx-auto mb-2" />
                    <CardTitle>{module.name}</CardTitle>
                    <CardDescription>{module.desc}</CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <Button variant="outline" className="w-full">
                      Explore {module.name}
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Index;