import { useState } from "react";
import { 
  BarChart3, 
  Download, 
  Filter,
  Calendar,
  MapPin,
  Fish,
  TrendingUp,
  FileText,
  PieChart
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Reports = () => {
  const [dateRange, setDateRange] = useState("last-month");
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [selectedSpecies, setSelectedSpecies] = useState("all");

  const biodiversityData = [
    { species: "Atlantic Cod", count: 145, trend: "+12%", status: "Stable" },
    { species: "Bluefin Tuna", count: 23, trend: "-8%", status: "Declining" },
    { species: "Common Dolphin", count: 78, trend: "+23%", status: "Increasing" },
    { species: "Green Sea Turtle", count: 34, trend: "+5%", status: "Stable" },
    { species: "Hammerhead Shark", count: 12, trend: "-15%", status: "Declining" }
  ];

  const regionalData = [
    { region: "Gulf Stream", species: 342, surveys: 28, avgTemp: "24.5°C" },
    { region: "Continental Shelf", species: 218, surveys: 34, avgTemp: "18.2°C" },
    { region: "Deep Ocean", species: 156, surveys: 19, avgTemp: "12.1°C" },
    { region: "Coastal Waters", species: 289, surveys: 45, avgTemp: "22.8°C" }
  ];

  const environmentalTrends = [
    { parameter: "Temperature", current: "23.4°C", change: "+1.2°C", period: "vs last year" },
    { parameter: "Salinity", current: "34.2 PSU", change: "-0.3 PSU", period: "vs last year" },
    { parameter: "pH Level", current: "8.1", change: "-0.05", period: "vs last year" },
    { parameter: "Dissolved O2", current: "6.8 mg/L", change: "+0.2 mg/L", period: "vs last year" }
  ];

  const exportReport = (format: string) => {
    // Simulate export functionality
    console.log(`Exporting report as ${format}`);
    // In a real application, this would generate and download the file
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Reports & Visualization</h1>
            <p className="text-muted-foreground">
              Analyze biodiversity trends and environmental data
            </p>
          </div>
          
          <div className="flex items-center space-x-2 mt-4 sm:mt-0">
            <Button variant="outline" onClick={() => exportReport('csv')}>
              <Download className="h-4 w-4 mr-2" />
              Export CSV
            </Button>
            <Button variant="outline" onClick={() => exportReport('pdf')}>
              <FileText className="h-4 w-4 mr-2" />
              Export PDF
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Filter className="h-5 w-5" />
              <span>Filters</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <Label htmlFor="date-range">Date Range</Label>
                <Select value={dateRange} onValueChange={setDateRange}>
                  <SelectTrigger id="date-range">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="last-week">Last Week</SelectItem>
                    <SelectItem value="last-month">Last Month</SelectItem>
                    <SelectItem value="last-quarter">Last Quarter</SelectItem>
                    <SelectItem value="last-year">Last Year</SelectItem>
                    <SelectItem value="custom">Custom Range</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="region">Region</Label>
                <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                  <SelectTrigger id="region">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Regions</SelectItem>
                    <SelectItem value="gulf-stream">Gulf Stream</SelectItem>
                    <SelectItem value="continental-shelf">Continental Shelf</SelectItem>
                    <SelectItem value="deep-ocean">Deep Ocean</SelectItem>
                    <SelectItem value="coastal">Coastal Waters</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="species">Species Group</Label>
                <Select value={selectedSpecies} onValueChange={setSelectedSpecies}>
                  <SelectTrigger id="species">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Species</SelectItem>
                    <SelectItem value="fish">Fish</SelectItem>
                    <SelectItem value="mammals">Marine Mammals</SelectItem>
                    <SelectItem value="reptiles">Marine Reptiles</SelectItem>
                    <SelectItem value="invertebrates">Invertebrates</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="search">Search Species</Label>
                <Input id="search" placeholder="Type species name..." />
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="biodiversity" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="biodiversity">Biodiversity Trends</TabsTrigger>
            <TabsTrigger value="environmental">Environmental Data</TabsTrigger>
            <TabsTrigger value="regional">Regional Analysis</TabsTrigger>
          </TabsList>

          {/* Biodiversity Trends */}
          <TabsContent value="biodiversity" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Species Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 className="h-5 w-5 text-biodiversity-primary" />
                    <span>Species Distribution</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-gradient-to-br from-biodiversity-primary/5 to-ocean-primary/5 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <PieChart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                      <p className="text-lg font-medium text-muted-foreground mb-2">
                        Species Distribution Chart
                      </p>
                      <p className="text-muted-foreground">
                        Interactive pie chart showing species composition
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Trends Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-ocean-primary" />
                    <span>Population Trends</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-gradient-to-br from-ocean-primary/5 to-biodiversity-primary/5 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <TrendingUp className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                      <p className="text-lg font-medium text-muted-foreground mb-2">
                        Population Trends
                      </p>
                      <p className="text-muted-foreground">
                        Time series showing population changes over time
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Species Table */}
            <Card>
              <CardHeader>
                <CardTitle>Species Observation Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Species</TableHead>
                      <TableHead>Count</TableHead>
                      <TableHead>Trend</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {biodiversityData.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{item.species}</TableCell>
                        <TableCell>{item.count}</TableCell>
                        <TableCell>
                          <span className={`font-medium ${
                            item.trend.startsWith('+') ? 'text-secondary' : 'text-destructive'
                          }`}>
                            {item.trend}
                          </span>
                        </TableCell>
                        <TableCell>
                          <Badge variant={
                            item.status === 'Increasing' ? 'default' :
                            item.status === 'Stable' ? 'secondary' : 'destructive'
                          }>
                            {item.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Environmental Data */}
          <TabsContent value="environmental" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {environmentalTrends.map((trend, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-muted-foreground">
                        {trend.parameter}
                      </span>
                      <div className="text-right">
                        <p className="text-lg font-bold">{trend.current}</p>
                        <p className={`text-xs ${
                          trend.change.startsWith('+') || trend.change.startsWith('-') 
                            ? trend.change.startsWith('+') ? 'text-secondary' : 'text-destructive'
                            : 'text-muted-foreground'
                        }`}>
                          {trend.change} {trend.period}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Environmental Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="h-5 w-5 text-ocean-primary" />
                  <span>Environmental Parameters Over Time</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80 bg-gradient-to-br from-ocean-primary/5 to-biodiversity-primary/5 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 className="h-20 w-20 text-muted-foreground mx-auto mb-4" />
                    <p className="text-xl font-medium text-muted-foreground mb-2">
                      Multi-Parameter Time Series
                    </p>
                    <p className="text-muted-foreground">
                      Interactive charts showing temperature, salinity, pH, and oxygen levels
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Regional Analysis */}
          <TabsContent value="regional" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-biodiversity-primary" />
                  <span>Regional Comparison</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Region</TableHead>
                      <TableHead>Species Count</TableHead>
                      <TableHead>Surveys</TableHead>
                      <TableHead>Avg Temperature</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {regionalData.map((region, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{region.region}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Fish className="h-4 w-4 text-biodiversity-primary" />
                            <span>{region.species}</span>
                          </div>
                        </TableCell>
                        <TableCell>{region.surveys}</TableCell>
                        <TableCell>{region.avgTemp}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Regional Map */}
            <Card>
              <CardHeader>
                <CardTitle>Regional Distribution Map</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-96 bg-gradient-to-br from-ocean-primary/10 to-biodiversity-primary/10 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-20 w-20 text-muted-foreground mx-auto mb-4" />
                    <p className="text-xl font-medium text-muted-foreground mb-2">
                      Interactive Regional Map
                    </p>
                    <p className="text-muted-foreground">
                      Heat map showing species diversity and environmental conditions by region
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Reports;