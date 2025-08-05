import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Building, MapPin, Phone, Mail, Star, ExternalLink } from "lucide-react";

const Directory = () => {
  const businesses = [
    {
      id: 1,
      name: "Ethiopian Airlines",
      category: "Transportation",
      description: "National flag carrier of Ethiopia, connecting Africa to the world.",
      location: "Addis Ababa, Ethiopia",
      phone: "+251 11 6 17 00 00",
      email: "info@ethiopianairlines.com",
      website: "ethiopianairlines.com",
      rating: 4.5,
      reviews: 234,
      verified: true,
      featured: true
    },
    {
      id: 2,
      name: "Commercial Bank of Ethiopia",
      category: "Banking & Finance",
      description: "Largest commercial bank in Ethiopia providing comprehensive banking services.",
      location: "Multiple Branches",
      phone: "+251 11 5 51 77 88",
      email: "info@combanketh.et",
      website: "combanketh.et",
      rating: 4.2,
      reviews: 156,
      verified: true,
      featured: false
    },
    {
      id: 3,
      name: "Addis Ababa University",
      category: "Education",
      description: "Leading public university in Ethiopia with multiple campuses and programs.",
      location: "Addis Ababa, Ethiopia",
      phone: "+251 11 1 23 96 82",
      email: "info@aau.edu.et",
      website: "aau.edu.et",
      rating: 4.3,
      reviews: 89,
      verified: true,
      featured: true
    },
    {
      id: 4,
      name: "Merkato Market",
      category: "Shopping & Retail",
      description: "Largest open-air market in Africa, offering a wide variety of goods.",
      location: "Addis Ababa, Ethiopia",
      phone: "N/A",
      email: "N/A",
      website: "N/A",
      rating: 4.0,
      reviews: 312,
      verified: false,
      featured: false
    }
  ];

  const categories = [
    "All Categories", "Transportation", "Banking & Finance", "Education", 
    "Shopping & Retail", "Healthcare", "Technology", "Government", "NGO"
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="flex justify-center mb-4">
          <Building className="h-16 w-16 text-primary" />
        </div>
        <h1 className="text-4xl font-bold text-foreground mb-4">
          Ethiopian Directory
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Comprehensive directory of businesses, organizations, and services in Ethiopia
        </p>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-4 mb-8 justify-center">
        {categories.map((category) => (
          <Button key={category} variant="outline" size="sm">
            {category}
          </Button>
        ))}
      </div>

      {/* Search Bar */}
      <div className="max-w-2xl mx-auto mb-8">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Search businesses, organizations, or services..."
            className="flex-1 px-4 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <Button className="bg-primary hover:bg-primary/90">
            Search
          </Button>
        </div>
      </div>

      {/* Business Listings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {businesses.map((business) => (
          <Card key={business.id} className={`hover:shadow-lg transition-shadow ${business.featured ? 'border-primary' : ''}`}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <CardTitle className="text-xl">{business.name}</CardTitle>
                    {business.verified && (
                      <Badge variant="secondary" className="bg-ethio-green text-primary-foreground">
                        ✓ Verified
                      </Badge>
                    )}
                    {business.featured && (
                      <Badge className="bg-ethio-yellow text-primary">
                        Featured
                      </Badge>
                    )}
                  </div>
                  <CardDescription>
                    <Badge variant="outline" className="mb-2">
                      {business.category}
                    </Badge>
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  {business.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 fill-ethio-yellow text-ethio-yellow" />
                    <span className="ml-1 font-medium">{business.rating}</span>
                    <span className="ml-1 text-sm text-muted-foreground">
                      ({business.reviews} reviews)
                    </span>
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center text-muted-foreground">
                    <MapPin className="h-4 w-4 mr-2" />
                    {business.location}
                  </div>
                  {business.phone !== "N/A" && (
                    <div className="flex items-center text-muted-foreground">
                      <Phone className="h-4 w-4 mr-2" />
                      {business.phone}
                    </div>
                  )}
                  {business.email !== "N/A" && (
                    <div className="flex items-center text-muted-foreground">
                      <Mail className="h-4 w-4 mr-2" />
                      {business.email}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-4">
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline">
                      Contact
                    </Button>
                    <Button size="sm" variant="outline">
                      Directions
                    </Button>
                  </div>
                  {business.website !== "N/A" && (
                    <Button size="sm" className="bg-primary hover:bg-primary/90">
                      <ExternalLink className="h-4 w-4 mr-1" />
                      Visit Website
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Call to Action */}
      <div className="text-center mt-12">
        <h3 className="text-2xl font-semibold mb-4">Is your business listed?</h3>
        <p className="text-muted-foreground mb-6">
          Join our directory and reach more customers across Ethiopia
        </p>
        <Button variant="outline" className="mr-4">
          Claim Your Listing
        </Button>
        <Button className="bg-primary hover:bg-primary/90">
          Add Your Business
        </Button>
      </div>
    </div>
  );
};

export default Directory;