import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GraduationCap, Calendar, Globe, ExternalLink } from "lucide-react";

const Scholarships = () => {
  const scholarships = [
    {
      id: 1,
      title: "Ethiopian Government Scholarship 2024",
      country: "Ethiopia",
      level: "Master's",
      deadline: "2024-03-15",
      description: "Full scholarship for Ethiopian students pursuing Master's degree in Engineering and Technology.",
      link: "#",
      sponsored: true
    },
    {
      id: 2,
      title: "African Union STEM Scholarship",
      country: "Multiple",
      level: "Bachelor's",
      deadline: "2024-04-20",
      description: "Supporting African students in Science, Technology, Engineering, and Mathematics.",
      link: "#",
      sponsored: false
    },
    {
      id: 3,
      title: "World Bank Graduate Scholarship",
      country: "International",
      level: "PhD",
      deadline: "2024-05-30",
      description: "Research-focused scholarship for development economics and policy studies.",
      link: "#",
      sponsored: true
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="flex justify-center mb-4">
          <GraduationCap className="h-16 w-16 text-primary" />
        </div>
        <h1 className="text-4xl font-bold text-foreground mb-4">
          Scholarship Opportunities
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Discover and apply for scholarships to advance your education and career goals
        </p>
      </div>

      {/* Filter Section */}
      <div className="flex flex-wrap gap-4 mb-8 justify-center">
        <Button variant="outline">All Scholarships</Button>
        <Button variant="outline">Bachelor's</Button>
        <Button variant="outline">Master's</Button>
        <Button variant="outline">PhD</Button>
        <Button variant="outline">Ethiopian Only</Button>
      </div>

      {/* Scholarships Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {scholarships.map((scholarship) => (
          <Card key={scholarship.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg">{scholarship.title}</CardTitle>
                {scholarship.sponsored && (
                  <Badge variant="secondary" className="bg-ethio-yellow text-primary">
                    Sponsored
                  </Badge>
                )}
              </div>
              <CardDescription className="flex items-center space-x-4">
                <span className="flex items-center">
                  <Globe className="h-4 w-4 mr-1" />
                  {scholarship.country}
                </span>
                <Badge variant="outline">{scholarship.level}</Badge>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                {scholarship.description}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4 mr-1" />
                  Deadline: {scholarship.deadline}
                </div>
                <Button size="sm" className="bg-primary hover:bg-primary/90">
                  <ExternalLink className="h-4 w-4 mr-1" />
                  Apply
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Call to Action */}
      <div className="text-center mt-12">
        <h3 className="text-2xl font-semibold mb-4">Can't find what you're looking for?</h3>
        <p className="text-muted-foreground mb-6">
          Subscribe to our newsletter to get notified about new scholarship opportunities
        </p>
        <Button className="bg-primary hover:bg-primary/90">
          Subscribe to Updates
        </Button>
      </div>
    </div>
  );
};

export default Scholarships;