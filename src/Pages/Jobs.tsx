import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Briefcase, MapPin, Clock, Building, DollarSign } from "lucide-react";

const Jobs = () => {
  const jobs = [
    {
      id: 1,
      title: "Senior Software Engineer",
      company: "Tech Solutions Ethiopia",
      location: "Addis Ababa, Ethiopia",
      type: "Full-time",
      salary: "25,000 - 35,000 ETB",
      posted: "2 days ago",
      description: "Looking for an experienced software engineer to join our growing team.",
      requirements: ["React", "Node.js", "3+ years experience"],
      featured: true
    },
    {
      id: 2,
      title: "Marketing Specialist",
      company: "Ethiopian Airlines",
      location: "Addis Ababa, Ethiopia",
      type: "Full-time",
      salary: "18,000 - 25,000 ETB",
      posted: "1 week ago",
      description: "Drive marketing campaigns and brand awareness for our airline services.",
      requirements: ["Marketing degree", "2+ years experience", "English fluent"],
      featured: false
    },
    {
      id: 3,
      title: "English Teacher",
      company: "International School",
      location: "Bahir Dar, Ethiopia",
      type: "Contract",
      salary: "15,000 - 20,000 ETB",
      posted: "3 days ago",
      description: "Teach English to high school students in a multicultural environment.",
      requirements: ["Teaching certificate", "Native English speaker", "Bachelor's degree"],
      featured: true
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="flex justify-center mb-4">
          <Briefcase className="h-16 w-16 text-primary" />
        </div>
        <h1 className="text-4xl font-bold text-foreground mb-4">
          Job Opportunities
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Find your next career opportunity in Ethiopia and beyond
        </p>
      </div>

      {/* Filter Section */}
      <div className="flex flex-wrap gap-4 mb-8 justify-center">
        <Button variant="outline">All Jobs</Button>
        <Button variant="outline">Full-time</Button>
        <Button variant="outline">Part-time</Button>
        <Button variant="outline">Contract</Button>
        <Button variant="outline">Remote</Button>
      </div>

      {/* Jobs Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {jobs.map((job) => (
          <Card key={job.id} className={`hover:shadow-lg transition-shadow ${job.featured ? 'border-primary' : ''}`}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-xl">{job.title}</CardTitle>
                  <CardDescription className="flex items-center space-x-4 mt-2">
                    <span className="flex items-center">
                      <Building className="h-4 w-4 mr-1" />
                      {job.company}
                    </span>
                  </CardDescription>
                </div>
                {job.featured && (
                  <Badge className="bg-ethio-yellow text-primary">
                    Featured
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    {job.location}
                  </span>
                  <Badge variant="outline">{job.type}</Badge>
                  <span className="flex items-center">
                    <DollarSign className="h-4 w-4 mr-1" />
                    {job.salary}
                  </span>
                </div>
                
                <p className="text-muted-foreground">
                  {job.description}
                </p>
                
                <div>
                  <h4 className="font-medium mb-2">Requirements:</h4>
                  <div className="flex flex-wrap gap-1">
                    {job.requirements.map((req, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {req}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-4">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="h-4 w-4 mr-1" />
                    Posted {job.posted}
                  </div>
                  <Button className="bg-primary hover:bg-primary/90">
                    Apply Now
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Call to Action */}
      <div className="text-center mt-12">
        <h3 className="text-2xl font-semibold mb-4">Looking to hire talent?</h3>
        <p className="text-muted-foreground mb-6">
          Post your job openings and reach thousands of qualified candidates
        </p>
        <Button variant="outline" className="mr-4">
          Post a Job
        </Button>
        <Button className="bg-primary hover:bg-primary/90">
          View All Jobs
        </Button>
      </div>
    </div>
  );
};

export default Jobs;