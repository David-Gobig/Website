import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, Clock, User, Eye, Play } from "lucide-react";

const Academy = () => {
  const articles = [
    {
      id: 1,
      title: "Complete Guide to Studying Abroad from Ethiopia",
      excerpt: "Everything you need to know about pursuing higher education internationally, from applications to scholarships.",
      category: "Education",
      author: "Dr. Almaz Teshome",
      readTime: "15 min read",
      views: 1234,
      publishedDate: "2024-01-15",
      featured: true,
      type: "article"
    },
    {
      id: 2,
      title: "Building Your First Web Application with React",
      excerpt: "Step-by-step tutorial for beginners to create a modern web application using React and JavaScript.",
      category: "Technology",
      author: "Dawit Kebede",
      readTime: "45 min read",
      views: 856,
      publishedDate: "2024-01-12",
      featured: false,
      type: "tutorial"
    },
    {
      id: 3,
      title: "Ethiopian Traditional Coffee Ceremony: Cultural Significance",
      excerpt: "Explore the rich cultural heritage behind Ethiopia's traditional coffee ceremony and its social importance.",
      category: "Culture",
      author: "Hanan Mohammed",
      readTime: "8 min read",
      views: 642,
      publishedDate: "2024-01-10",
      featured: true,
      type: "article"
    },
    {
      id: 4,
      title: "Introduction to Digital Marketing for Small Businesses",
      excerpt: "Learn essential digital marketing strategies to grow your business online and reach more customers.",
      category: "Business",
      author: "Samuel Tadesse",
      readTime: "20 min read",
      views: 523,
      publishedDate: "2024-01-08",
      featured: false,
      type: "tutorial"
    }
  ];

  const courses = [
    {
      id: 1,
      title: "English Language Proficiency Course",
      description: "Comprehensive English course for IELTS, TOEFL, and academic purposes.",
      duration: "12 weeks",
      level: "All Levels",
      students: 245,
      rating: 4.8,
      price: "2,500 ETB",
      instructor: "Prof. Sarah Johnson"
    },
    {
      id: 2,
      title: "Web Development Bootcamp",
      description: "Full-stack web development course covering HTML, CSS, JavaScript, and React.",
      duration: "16 weeks",
      level: "Beginner",
      students: 189,
      rating: 4.9,
      price: "8,000 ETB",
      instructor: "Eng. Michael Berhanu"
    }
  ];

  const categories = [
    "All Categories", "Education", "Technology", "Culture", "Business", 
    "Health", "Career", "Language Learning"
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="flex justify-center mb-4">
          <BookOpen className="h-16 w-16 text-primary" />
        </div>
        <h1 className="text-4xl font-bold text-foreground mb-4">
          EthioWeb Academy
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Learn new skills, explore Ethiopian culture, and advance your career with our curated content
        </p>
      </div>

      {/* Content Types */}
      <div className="flex justify-center mb-8">
        <div className="flex bg-muted rounded-lg p-1">
          <Button variant="default" className="rounded-md">
            Articles & Tutorials
          </Button>
          <Button variant="ghost" className="rounded-md">
            Online Courses
          </Button>
        </div>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-4 mb-8 justify-center">
        {categories.map((category) => (
          <Button key={category} variant="outline" size="sm">
            {category}
          </Button>
        ))}
      </div>

      {/* Featured Content */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Featured Articles & Tutorials</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {articles.map((article) => (
            <Card key={article.id} className={`hover:shadow-lg transition-shadow ${article.featured ? 'border-primary' : ''}`}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <Badge variant="outline" className="mb-2">
                    {article.category}
                  </Badge>
                  <div className="flex items-center space-x-2">
                    {article.featured && (
                      <Badge className="bg-ethio-yellow text-primary">
                        Featured
                      </Badge>
                    )}
                    <Badge variant="secondary">
                      {article.type === 'tutorial' ? (
                        <><Play className="h-3 w-3 mr-1" />Tutorial</>
                      ) : (
                        'Article'
                      )}
                    </Badge>
                  </div>
                </div>
                <CardTitle className="text-xl line-clamp-2">
                  {article.title}
                </CardTitle>
                <CardDescription className="line-clamp-3">
                  {article.excerpt}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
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
                  <span className="flex items-center">
                    <Eye className="h-4 w-4 mr-1" />
                    {article.views}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    {new Date(article.publishedDate).toLocaleDateString()}
                  </span>
                  <Button size="sm" className="bg-primary hover:bg-primary/90">
                    Read {article.type === 'tutorial' ? 'Tutorial' : 'Article'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Online Courses */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Online Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {courses.map((course) => (
            <Card key={course.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl">{course.title}</CardTitle>
                <CardDescription>{course.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {course.duration}
                      </span>
                      <Badge variant="outline">{course.level}</Badge>
                    </div>
                    <span className="text-lg font-bold text-primary">
                      {course.price}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{course.students} students enrolled</span>
                    <span>⭐ {course.rating}/5</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Instructor: {course.instructor}
                    </span>
                    <Button size="sm" className="bg-primary hover:bg-primary/90">
                      Enroll Now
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
        <h3 className="text-2xl font-semibold mb-4">Want to contribute to our academy?</h3>
        <p className="text-muted-foreground mb-6">
          Share your knowledge and help others learn by contributing articles, tutorials, or courses
        </p>
        <Button variant="outline" className="mr-4">
          Submit Article
        </Button>
        <Button className="bg-primary hover:bg-primary/90">
          Become an Instructor
        </Button>
      </div>
    </div>
  );
};

export default Academy;