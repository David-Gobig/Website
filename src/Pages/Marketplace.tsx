import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Star, Heart, Eye } from "lucide-react";

const Marketplace = () => {
  const products = [
    {
      id: 1,
      name: "Traditional Ethiopian Coffee Set",
      price: "1,200 ETB",
      originalPrice: "1,500 ETB",
      image: "/placeholder.svg",
      rating: 4.8,
      reviews: 24,
      seller: "Heritage Crafts",
      category: "Traditional",
      featured: true
    },
    {
      id: 2,
      name: "Handwoven Habesha Kemis",
      price: "3,500 ETB",
      originalPrice: null,
      image: "/placeholder.svg",
      rating: 4.9,
      reviews: 15,
      seller: "Addis Textiles",
      category: "Clothing",
      featured: false
    },
    {
      id: 3,
      name: "Ethiopian Spice Collection",
      price: "850 ETB",
      originalPrice: "1,000 ETB",
      image: "/placeholder.svg",
      rating: 4.7,
      reviews: 32,
      seller: "Mercato Spices",
      category: "Food & Beverage",
      featured: true
    },
    {
      id: 4,
      name: "Lalibela Stone Carving",
      price: "2,800 ETB",
      originalPrice: null,
      image: "/placeholder.svg",
      rating: 5.0,
      reviews: 8,
      seller: "Rock Art Ethiopia",
      category: "Art & Crafts",
      featured: false
    }
  ];

  const categories = [
    "All Categories", "Traditional", "Clothing", "Food & Beverage", 
    "Art & Crafts", "Electronics", "Books", "Home & Garden"
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="flex justify-center mb-4">
          <ShoppingCart className="h-16 w-16 text-primary" />
        </div>
        <h1 className="text-4xl font-bold text-foreground mb-4">
          Ethiopian Marketplace
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Discover authentic Ethiopian products, crafts, and services from local sellers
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

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <Card key={product.id} className="hover:shadow-lg transition-shadow group">
            <CardHeader className="p-0">
              <div className="relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                {product.featured && (
                  <Badge className="absolute top-2 left-2 bg-ethio-red">
                    Featured
                  </Badge>
                )}
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>
                {product.originalPrice && (
                  <Badge variant="destructive" className="absolute bottom-2 left-2">
                    Sale
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent className="p-4">
              <CardTitle className="text-lg mb-2 line-clamp-2">
                {product.name}
              </CardTitle>
              <CardDescription className="mb-3">
                by {product.seller}
              </CardDescription>
              
              <div className="flex items-center mb-3">
                <div className="flex items-center">
                  <Star className="h-4 w-4 fill-ethio-yellow text-ethio-yellow" />
                  <span className="ml-1 text-sm font-medium">{product.rating}</span>
                </div>
                <span className="mx-2 text-muted-foreground">•</span>
                <span className="text-sm text-muted-foreground">
                  {product.reviews} reviews
                </span>
              </div>

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-bold text-primary">
                    {product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through">
                      {product.originalPrice}
                    </span>
                  )}
                </div>
                <Badge variant="outline" className="text-xs">
                  {product.category}
                </Badge>
              </div>

              <div className="flex space-x-2">
                <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90">
                  <ShoppingCart className="h-4 w-4 mr-1" />
                  Add to Cart
                </Button>
                <Button size="sm" variant="outline">
                  <Eye className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Call to Action */}
      <div className="text-center mt-12">
        <h3 className="text-2xl font-semibold mb-4">Want to sell on our marketplace?</h3>
        <p className="text-muted-foreground mb-6">
          Join thousands of sellers and reach customers across Ethiopia
        </p>
        <Button variant="outline" className="mr-4">
          Learn More
        </Button>
        <Button className="bg-primary hover:bg-primary/90">
          Start Selling
        </Button>
      </div>
    </div>
  );
};

export default Marketplace;