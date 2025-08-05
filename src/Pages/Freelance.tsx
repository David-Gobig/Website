import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Code, Star, Clock, DollarSign, User } from "lucide-react";

const Freelance = () => {
  const freelancers = [
    {
      id: 1,
      name: "Abebe Kebede",
      title: "Full Stack Developer",
      rating: 4.9,
      reviews: 47,
      hourlyRate: "500 ETB/hour",
      skills: ["React", "Node.js", "MongoDB", "AWS"],
      completedProjects: 23,
      responseTime: "2 hours",
      avatar: "/placeholder.svg",
      featured: true
    },
    {
      id: 2,
      name: "Meron Tadesse",
      title: "UI/UX Designer",
      rating: 4.8,
      reviews: 31,
      hourlyRate: "400 ETB/hour",
      skills: ["Figma", "Adobe XD", "Sketch", "Prototyping"],
      completedProjects: 18,
      responseTime: "1 hour",
      avatar: "/placeholder.svg",
      featured: false
    },
    {
      id: 3,
      name: "Daniel Worku",
      title: "Digital Marketing Specialist",
      rating: 4.7,
      reviews: 28,
      hourlyRate: "350 ETB/hour",
      skills: ["SEO", "Google Ads", "Social Media", "Analytics"],
      completedProjects: 15,
      responseTime: "3 hours",
      avatar: "/placeholder.svg",
      featured: true
    }
  ];

  const projects = [
    {
      id: 1,
      title: "E-commerce Website Development",
      budget: "15,000 - 25,000 ETB",
      deadline: "2 weeks",
      proposals: 8,
      skills: ["React", "Node.js", "Payment Integration"],
      postedTime: "2 days ago",
      urgent: true
    },
    {
      id: 2,
      title: "Mobile App UI Design",
      budget: "8,000 - 12,000 ETB",
      deadline: "1 week",
      proposals: 12,
      skills: ["Figma", "Mobile Design", "Prototyping"],
      postedTime: "5 days ago",
      urgent: false
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="flex justify-center mb-4">
          <Code className="h-16 w-16 text-primary" />
        </div>
        <h1 className="text-4xl font-bold text-foreground mb-4">
          Freelance Marketplace
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Connect with talented Ethiopian freelancers or find your next project
        </p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center mb-8">
        <div className="flex bg-muted rounded-lg p-1">
          <Button variant="default" className="rounded-md">
            Find Freelancers
          </Button>
          <Button variant="ghost" className="rounded-md">
            Browse Projects
          </Button>
        </div>
      </div>

      {/* Freelancers Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Top Freelancers</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {freelancers.map((freelancer) => (
            <Card key={freelancer.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                      <User className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{freelancer.name}</CardTitle>
                      <CardDescription>{freelancer.title}</CardDescription>
                    </div>
                  </div>
                  {freelancer.featured && (
                    <Badge className="bg-ethio-yellow text-primary">
                      Top Rated
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-ethio-yellow text-ethio-yellow" />
                      <span className="ml-1 font-medium">{freelancer.rating}</span>
                      <span className="ml-1 text-sm text-muted-foreground">
                        ({freelancer.reviews} reviews)
                      </span>
                    </div>
                    <span className="font-semibold text-primary">
                      {freelancer.hourlyRate}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{freelancer.completedProjects} projects completed</span>
                    <span className="flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {freelancer.responseTime}
                    </span>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {freelancer.skills.slice(0, 3).map((skill, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                      {freelancer.skills.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{freelancer.skills.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90">
                      Contact
                    </Button>
                    <Button size="sm" variant="outline">
                      View Profile
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Projects */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Recent Projects</h2>
        <div className="space-y-4">
          {projects.map((project) => (
            <Card key={project.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="text-lg font-semibold">{project.title}</h3>
                      {project.urgent && (
                        <Badge variant="destructive" className="text-xs">
                          Urgent
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3">
                      <span className="flex items-center">
                        <DollarSign className="h-4 w-4 mr-1" />
                        {project.budget}
                      </span>
                      <span className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {project.deadline}
                      </span>
                      <span>{project.proposals} proposals</span>
                      <span>Posted {project.postedTime}</span>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {project.skills.map((skill, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="ml-4">
                    <Button className="bg-primary hover:bg-primary/90">
                      Submit Proposal
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center mt-12">
        <h3 className="text-2xl font-semibold mb-4">Ready to start freelancing?</h3>
        <p className="text-muted-foreground mb-6">
          Join our community of talented freelancers and start earning today
        </p>
        <Button variant="outline" className="mr-4">
          Post a Project
        </Button>
        <Button className="bg-primary hover:bg-primary/90">
          Join as Freelancer
        </Button>
      </div>
    </div>
  );
};

export default Freelance;