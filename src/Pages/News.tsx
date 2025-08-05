import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Newspaper, Clock, User, Eye } from "lucide-react";

const News = () => {
  const articles = [
    {
      id: 1,
      title: "Ethiopia Launches New Digital Education Initiative",
      excerpt: "Government announces comprehensive digital learning program for schools nationwide.",
      category: "Education",
      author: "EthioWeb Staff",
      publishedDate: "2024-01-15",
      readTime: "5 min read",
      views: 2341,
      featured: true
    },
    {
      id: 2,
      title: "Tech Startup Boom in Addis Ababa",
      excerpt: "Growing number of technology companies establishing operations in Ethiopia's capital.",
      category: "Technology",
      author: "Samuel Bekele",
      publishedDate: "2024-01-14",
      readTime: "8 min read",
      views: 1876,
      featured: false
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <Newspaper className="h-16 w-16 text-primary mx-auto mb-4" />
        <h1 className="text-4xl font-bold mb-4">EthioWeb News</h1>
        <p className="text-xl text-muted-foreground">Latest news and updates from Ethiopia</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {articles.map((article) => (
          <Card key={article.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <Badge variant="outline">{article.category}</Badge>
                {article.featured && <Badge className="bg-ethio-yellow text-primary">Featured</Badge>}
              </div>
              <CardTitle className="text-xl">{article.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">{article.excerpt}</p>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center space-x-4">
                  <span className="flex items-center">
                    <User className="h-4 w-4 mr-1" />
                    {article.author}
                  </span>
                  <span className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {article.readTime}
                  </span>
                </div>
                <Button size="sm" className="bg-primary hover:bg-primary/90">Read More</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default News;