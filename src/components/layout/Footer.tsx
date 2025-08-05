import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">EthioWeb.net</h3>
            <p className="text-primary-foreground/80 mb-4">
              Your comprehensive platform for scholarships, jobs, marketplace, and educational resources in Ethiopia.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 text-primary-foreground/60 hover:text-primary-foreground cursor-pointer" />
              <Twitter className="h-5 w-5 text-primary-foreground/60 hover:text-primary-foreground cursor-pointer" />
              <Linkedin className="h-5 w-5 text-primary-foreground/60 hover:text-primary-foreground cursor-pointer" />
              <Instagram className="h-5 w-5 text-primary-foreground/60 hover:text-primary-foreground cursor-pointer" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li><Link to="/scholarships" className="hover:text-primary-foreground">Scholarships</Link></li>
              <li><Link to="/jobs" className="hover:text-primary-foreground">Jobs</Link></li>
              <li><Link to="/marketplace" className="hover:text-primary-foreground">Marketplace</Link></li>
              <li><Link to="/freelance" className="hover:text-primary-foreground">Freelance</Link></li>
              <li><Link to="/directory" className="hover:text-primary-foreground">Directory</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li><Link to="/academy" className="hover:text-primary-foreground">Academy</Link></li>
              <li><Link to="/real-estate" className="hover:text-primary-foreground">Real Estate</Link></li>
              <li><Link to="/hosting" className="hover:text-primary-foreground">Hosting</Link></li>
              <li><Link to="/news" className="hover:text-primary-foreground">News</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <div className="space-y-2 text-primary-foreground/80">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>info@ethioweb.net</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+251 911 123 456</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>Addis Ababa, Ethiopia</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/60">
          <p>&copy; {currentYear} EthioWeb.net. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;