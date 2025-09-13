import { useState } from "react";
import { 
  Fish, 
  Droplets, 
  Thermometer, 
  Activity,
  AlertTriangle,
  TrendingUp,
  MapPin,
  Calendar
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import StatCard from "@/components/StatCard";
import heroImage from "@/assets/marine-hero.jpg";

const Dashboard = () => {
  const [selectedMetric, setSelectedMetric] = useState("temperature");

  const stats = [
    {
      title: "Total Species",
      value: 1247,
      description: "Identified in database",
      icon: Fish,
      variant: "biodiversity" as const,
      trend: { value: 12.5, isPositive: true }
    },
    {
      title: "Data Points",
      value: "45.2K",
      description: "Environmental readings",
      icon: Activity,
      variant: "ocean" as const,
      trend: { value: 8.3, isPositive: true }
    },
    {
      title: "Active Surveys",
      value: 28,
      description: "Currently ongoing",
      icon: MapPin,
      variant: "default" as const,
      trend: { value: -3.2, isPositive: false }
    },
    {
      title: "eDNA Samples",
      value: 892,
      description: "Processed this month",
      icon: Droplets,
      variant: "biodiversity" as const,
      trend: { value: 15.7, isPositive: true }
    }
  ];

  const alerts = [
    {
      type: "warning",
      title: "Unusual Temperature Reading",
      description: "Station B-42 showing 3°C above normal for this season",
      time: "2 hours ago"
    },
    {
      type: "info",
      title: "New Species Detected",
      description: "eDNA analysis identified potential new species in sector C",
      time: "4 hours ago"
    },
    {
      type: "error",
      title: "Invasive Species Alert",
      description: "Lionfish population spike detected in protected area",
      time: "6 hours ago"
    }
  ];

  const environmentalData = {
    temperature: [
      { name: "Jan", value: 18.5 },
      { name: "Feb", value: 19.2 },
      { name: "Mar", value: 20.1 },
      { name: "Apr", value: 21.8 },
      { name: "May", value: 23.4 },
      { name: "Jun", value: 25.1 }
    ],
    salinity: [
      { name: "Jan", value: 34.2 },
      { name: "Feb", value: 34.5 },
      { name: "Mar", value: 34.1 },
      { name: "Apr", value: 33.8 },
      { name: "May", value: 34.0 },
      { name: "Jun", value: 34.3 }
    ],
    species: [
      { name: "Jan", value: 127 },
      { name: "Feb", value: 145 },
      { name: "Mar", value: 162 },
      { name: "Apr", value: 178 },
      { name: "May", value: 195 },
      { name: "Jun", value: 210 }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Hero Section */}
      <div className="relative h-64 bg-gradient-ocean overflow-hidden">
        <img 
          src={heroImage} 
          alt="Marine ecosystem" 
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-30"
        />
        <div className="relative z-10 flex items-center justify-center h-full text-white">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-2">Marine AI Platform</h1>
            <p className="text-xl opacity-90">
              Integrating oceanographic, fisheries, and biodiversity data
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Environmental Data */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Thermometer className="h-5 w-5 text-ocean-primary" />
                  <span>Environmental Parameters</span>
                </CardTitle>
                <div className="flex space-x-2">
                  {Object.keys(environmentalData).map((metric) => (
                    <Button
                      key={metric}
                      variant={selectedMetric === metric ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedMetric(metric)}
                      className="capitalize"
                    >
                      {metric}
                    </Button>
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-muted rounded-lg">
                  <div className="text-center">
                    <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                    <p className="text-muted-foreground">
                      Interactive chart showing {selectedMetric} trends
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Chart component would render here with real data
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Interactive Map Placeholder */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-biodiversity-primary" />
                  <span>Species Distribution Map</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-96 bg-gradient-to-br from-ocean-primary/10 to-biodiversity-primary/10 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <p className="text-lg font-medium text-muted-foreground mb-2">
                      Interactive Species Map
                    </p>
                    <p className="text-muted-foreground">
                      Interactive map showing species distribution and environmental parameters
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Alerts Panel */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                  <span>Recent Alerts</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {alerts.map((alert, index) => (
                  <Alert key={index} className={
                    alert.type === "error" ? "border-destructive" :
                    alert.type === "warning" ? "border-orange-500" :
                    "border-ocean-primary"
                  }>
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      <div className="space-y-1">
                        <p className="font-medium">{alert.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {alert.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <Badge variant="secondary" className="text-xs">
                            {alert.time}
                          </Badge>
                        </div>
                      </div>
                    </AlertDescription>
                  </Alert>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full" variant="outline">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Survey
                </Button>
                <Button className="w-full" variant="outline">
                  <Activity className="h-4 w-4 mr-2" />
                  View Live Data
                </Button>
                <Button className="w-full" variant="outline">
                  <Fish className="h-4 w-4 mr-2" />
                  Species Lookup
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;