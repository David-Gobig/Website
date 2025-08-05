import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Home, MapPin, Bed, Bath, Square, DollarSign, Phone, Heart } from "lucide-react";

const RealEstate = () => {
  const properties = [
    {
      id: 1,
      title: "Modern 3-Bedroom Apartment in Bole",
      type: "For Rent",
      price: "25,000 ETB/month",
      location: "Bole, Addis Ababa",
      bedrooms: 3,
      bathrooms: 2,
      area: "120 sqm",
      image: "/placeholder.svg",
      features: ["Furnished", "Parking", "Security", "Garden"],
      agent: "Meron Real Estate",
      phone: "+251 911 123 456",
      featured: true,
      posted: "2 days ago"
    },
    {
      id: 2,
      title: "Luxury Villa in Kazanchis",
      type: "For Sale",
      price: "8,500,000 ETB",
      location: "Kazanchis, Addis Ababa",
      bedrooms: 5,
      bathrooms: 4,
      area: "350 sqm",
      image: "/placeholder.svg",
      features: ["Swimming Pool", "Garden", "Garage", "Modern Kitchen"],
      agent: "Prime Properties",
      phone: "+251 911 987 654",
      featured: true,
      posted: "1 week ago"
    },
    {
      id: 3,
      title: "Commercial Office Space",
      type: "For Rent",
      price: "45,000 ETB/month",
      location: "CMC, Addis Ababa",
      bedrooms: 0,
      bathrooms: 2,
      area: "200 sqm",
      image: "/placeholder.svg",
      features: ["Elevator", "Parking", "Reception", "Conference Room"],
      agent: "Business Realty",
      phone: "+251 911 555 777",
      featured: false,
      posted: "3 days ago"
    },
    {
      id: 4,
      title: "Cozy 2-Bedroom House in Piassa",
      type: "For Rent",
      price: "18,000 ETB/month",
      location: "Piassa, Addis Ababa",
      bedrooms: 2,
      bathrooms: 1,
      area: "85 sqm",
      image: "/placeholder.svg",
      features: ["Traditional Style", "Courtyard", "Near Market"],
      agent: "Heritage Homes",
      phone: "+251 911 333 999",
      featured: false,
      posted: "5 days ago"
    }
  ];

  const filters = [
    "All Properties", "For Rent", "For Sale", "Residential", "Commercial", 
    "Furnished", "Unfurnished"
  ];

  const locations = [
    "All Areas", "Bole", "Kazanchis", "CMC", "Piassa", "4 Kilo", 
    "Megenagna", "Old Airport", "Gerji"
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="flex justify-center mb-4">
          <Home className="h-16 w-16 text-primary" />
        </div>
        <h1 className="text-4xl font-bold text-foreground mb-4">
          Ethiopian Real Estate
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Find your dream home or investment property in Ethiopia's growing real estate market
        </p>
      </div>

      {/* Filters */}
      <div className="mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="text-sm font-medium mb-2 block">Property Type</label>
            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <Button key={filter} variant="outline" size="sm">
                  {filter}
                </Button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">Location</label>
            <div className="flex flex-wrap gap-2">
              {locations.map((location) => (
                <Button key={location} variant="outline" size="sm">
                  {location}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Price Range Filter */}
        <div className="max-w-md mx-auto">
          <label className="text-sm font-medium mb-2 block">Price Range</label>
          <div className="flex items-center space-x-4">
            <input
              type="number"
              placeholder="Min Price (ETB)"
              className="flex-1 px-3 py-2 border border-input rounded-md text-sm"
            />
            <span>to</span>
            <input
              type="number"
              placeholder="Max Price (ETB)"
              className="flex-1 px-3 py-2 border border-input rounded-md text-sm"
            />
            <Button className="bg-primary hover:bg-primary/90">Search</Button>
          </div>
        </div>
      </div>

      {/* Properties Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((property) => (
          <Card key={property.id} className="hover:shadow-lg transition-shadow group">
            <CardHeader className="p-0">
              <div className="relative">
                <img 
                  src={property.image} 
                  alt={property.title}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <div className="absolute top-2 left-2 flex space-x-2">
                  <Badge 
                    className={`${property.type === 'For Rent' ? 'bg-ethio-green' : 'bg-ethio-red'} text-primary-foreground`}
                  >
                    {property.type}
                  </Badge>
                  {property.featured && (
                    <Badge className="bg-ethio-yellow text-primary">
                      Featured
                    </Badge>
                  )}
                </div>
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>
                <div className="absolute bottom-2 left-2">
                  <Badge variant="secondary" className="bg-black/70 text-white">
                    {property.area}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-4">
              <CardTitle className="text-lg mb-2 line-clamp-2">
                {property.title}
              </CardTitle>
              <CardDescription className="flex items-center mb-3">
                <MapPin className="h-4 w-4 mr-1" />
                {property.location}
              </CardDescription>
              
              <div className="flex items-center justify-between mb-4">
                <div className="text-xl font-bold text-primary">
                  {property.price}
                </div>
                <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                  {property.bedrooms > 0 && (
                    <span className="flex items-center">
                      <Bed className="h-4 w-4 mr-1" />
                      {property.bedrooms}
                    </span>
                  )}
                  <span className="flex items-center">
                    <Bath className="h-4 w-4 mr-1" />
                    {property.bathrooms}
                  </span>
                  <span className="flex items-center">
                    <Square className="h-4 w-4 mr-1" />
                    {property.area}
                  </span>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex flex-wrap gap-1">
                  {property.features.slice(0, 3).map((feature, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                  {property.features.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{property.features.length - 3} more
                    </Badge>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t">
                <div className="text-sm">
                  <div className="font-medium">{property.agent}</div>
                  <div className="text-muted-foreground">Posted {property.posted}</div>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">
                    <Phone className="h-4 w-4" />
                  </Button>
                  <Button size="sm" className="bg-primary hover:bg-primary/90">
                    View Details
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Call to Action */}
      <div className="text-center mt-12">
        <h3 className="text-2xl font-semibold mb-4">Have a property to list?</h3>
        <p className="text-muted-foreground mb-6">
          Reach thousands of potential buyers and renters by listing your property with us
        </p>
        <Button variant="outline" className="mr-4">
          List Your Property
        </Button>
        <Button className="bg-primary hover:bg-primary/90">
          Contact Agent
        </Button>
      </div>
    </div>
  );
};

export default RealEstate;