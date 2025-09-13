import { 
  Users, 
  Mail, 
  ExternalLink, 
  Database,
  Globe,
  BookOpen,
  Target,
  Waves,
  Fish,
  Microscope
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const About = () => {
  const teamMembers = [
    {
      name: "Dr. Maria Santos",
      role: "Marine Biologist & Project Lead",
      email: "maria.santos@marineai.org",
      expertise: ["Fisheries Research", "eDNA Analysis", "Species Identification"]
    },
    {
      name: "Dr. James Chen",
      role: "AI/ML Specialist",
      email: "james.chen@marineai.org",
      expertise: ["Computer Vision", "Deep Learning", "Otolith Analysis"]
    },
    {
      name: "Dr. Sarah Johnson",
      role: "Oceanographer",
      email: "sarah.johnson@marineai.org",
      expertise: ["Ocean Dynamics", "Environmental Monitoring", "Data Integration"]
    },
    {
      name: "Alex Rodriguez",
      role: "Data Engineer",
      email: "alex.rodriguez@marineai.org",
      expertise: ["Database Systems", "API Development", "Cloud Infrastructure"]
    }
  ];

  const references = [
    {
      name: "CMLRE",
      fullName: "Centre for Marine Living Resources and Ecology",
      description: "Leading marine research institute providing critical data and expertise",
      url: "http://cmlre.gov.in",
      logo: "🌊"
    },
    {
      name: "OBIS",
      fullName: "Ocean Biodiversity Information System",
      description: "Global repository of marine biodiversity data",
      url: "https://obis.org",
      logo: "🐟"
    },
    {
      name: "WoRMS",
      fullName: "World Register of Marine Species",
      description: "Authoritative classification and catalog of marine names",
      url: "https://www.marinespecies.org",
      logo: "📚"
    }
  ];

  const features = [
    {
      icon: Fish,
      title: "Species Identification",
      description: "AI-powered identification using otolith morphometry and eDNA sequencing"
    },
    {
      icon: Database,
      title: "Data Integration",
      description: "Seamless integration of oceanographic, fisheries, and biodiversity datasets"
    },
    {
      icon: Microscope,
      title: "Advanced Analytics",
      description: "Correlation analysis between environmental factors and species distribution"
    },
    {
      icon: Globe,
      title: "Global Coverage",
      description: "Support for worldwide marine ecosystems and research projects"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Waves className="h-12 w-12 text-ocean-primary" />
            <h1 className="text-4xl font-bold text-foreground">Marine AI Platform</h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Advancing marine science through artificial intelligence and integrated data analysis
          </p>
        </div>

        {/* Mission Section */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-2xl">
              <Target className="h-6 w-6 text-biodiversity-primary" />
              <span>Our Mission</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="prose max-w-none">
            <p className="text-lg text-muted-foreground leading-relaxed">
              The Marine AI Platform is designed to revolutionize marine research by integrating 
              oceanographic data, fisheries information, otolith morphometrics, and environmental 
              DNA (eDNA) analysis. Our platform leverages cutting-edge artificial intelligence 
              to provide researchers, conservationists, and policymakers with unprecedented 
              insights into marine biodiversity and ecosystem health.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
              {features.map((feature, index) => (
                <div key={index} className="text-center p-4 rounded-lg bg-muted/50">
                  <feature.icon className="h-8 w-8 mx-auto mb-3 text-ocean-primary" />
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Team Section */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-2xl">
              <Users className="h-6 w-6 text-biodiversity-primary" />
              <span>Our Team</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {teamMembers.map((member, index) => (
                <div key={index} className="p-6 border rounded-lg hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold">{member.name}</h3>
                      <p className="text-muted-foreground">{member.role}</p>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <a href={`mailto:${member.email}`}>
                        <Mail className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {member.expertise.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* References & Partners */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-2xl">
              <BookOpen className="h-6 w-6 text-biodiversity-primary" />
              <span>References & Partners</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {references.map((ref, index) => (
                <Card key={index} className="border-2 hover:border-ocean-primary transition-colors">
                  <CardContent className="p-6">
                    <div className="text-center mb-4">
                      <div className="text-4xl mb-2">{ref.logo}</div>
                      <h3 className="text-lg font-semibold">{ref.name}</h3>
                      <p className="text-sm text-muted-foreground font-medium">
                        {ref.fullName}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4 text-center">
                      {ref.description}
                    </p>
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <a href={ref.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Visit Website
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Contact Section */}
        <div className="mt-12 text-center">
          <Card className="bg-gradient-ocean text-white">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
              <p className="text-white/90 mb-6 max-w-2xl mx-auto">
                Interested in collaborating or learning more about our platform? 
                We'd love to hear from you.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <Button variant="secondary" asChild>
                  <a href="mailto:contact@marineai.org">
                    <Mail className="h-4 w-4 mr-2" />
                    contact@marineai.org
                  </a>
                </Button>
                <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Documentation
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default About;