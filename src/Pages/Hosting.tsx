import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Server, Check, Zap, Shield, Headphones } from "lucide-react";

const Hosting = () => {
  const plans = [
    {
      name: "Basic",
      price: "150 ETB/month",
      features: ["1 Website", "5GB Storage", "10GB Bandwidth", "Email Support"],
      popular: false
    },
    {
      name: "Professional",
      price: "350 ETB/month", 
      features: ["5 Websites", "25GB Storage", "100GB Bandwidth", "Priority Support", "SSL Certificate"],
      popular: true
    },
    {
      name: "Enterprise",
      price: "750 ETB/month",
      features: ["Unlimited Websites", "100GB Storage", "Unlimited Bandwidth", "24/7 Phone Support", "Advanced Security"],
      popular: false
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <Server className="h-16 w-16 text-primary mx-auto mb-4" />
        <h1 className="text-4xl font-bold mb-4">EthioWeb Hosting</h1>
        <p className="text-xl text-muted-foreground">Reliable web hosting solutions for Ethiopian businesses</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <Card key={plan.name} className={`text-center ${plan.popular ? 'border-primary' : ''}`}>
            <CardHeader>
              {plan.popular && <Badge className="mb-2 bg-ethio-yellow text-primary">Most Popular</Badge>}
              <CardTitle className="text-2xl">{plan.name}</CardTitle>
              <div className="text-3xl font-bold text-primary">{plan.price}</div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 mb-6">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <Check className="h-4 w-4 text-ethio-green mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button className="w-full bg-primary hover:bg-primary/90">Get Started</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Hosting;