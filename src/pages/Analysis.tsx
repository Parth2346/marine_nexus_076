import { useState } from "react";
import { 
  Microscope, 
  Dna, 
  Upload, 
  Brain,
  TrendingUp,
  BarChart3,
  Fish,
  Droplets,
  Thermometer
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Analysis = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [sequenceInput, setSequenceInput] = useState("");
  const [analysisResults, setAnalysisResults] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeOtolith = () => {
    if (!selectedImage) return;
    
    setIsAnalyzing(true);
    // Simulate AI analysis
    setTimeout(() => {
      setAnalysisResults({
        type: 'otolith',
        species: 'Gadus morhua',
        commonName: 'Atlantic Cod',
        confidence: 0.87,
        age: '3-4 years',
        ageConfidence: 0.73,
        additionalInfo: {
          length: '42.3 mm',
          width: '31.7 mm',
          growthRings: 4
        }
      });
      setIsAnalyzing(false);
    }, 3000);
  };

  const analyzeSequence = () => {
    if (!sequenceInput.trim()) return;
    
    setIsAnalyzing(true);
    setTimeout(() => {
      setAnalysisResults({
        type: 'edna',
        species: 'Thunnus albacares',
        commonName: 'Yellowfin Tuna',
        confidence: 0.94,
        matches: [
          { species: 'Thunnus albacares', identity: '98.5%' },
          { species: 'Thunnus obesus', identity: '89.2%' },
          { species: 'Thunnus alalunga', identity: '85.7%' }
        ],
        sequenceLength: sequenceInput.length
      });
      setIsAnalyzing(false);
    }, 2500);
  };

  const correlationData = [
    { factor: "Temperature", species: "Coral Species", correlation: 0.73, type: "negative" },
    { factor: "Salinity", species: "Fish Diversity", correlation: 0.45, type: "positive" },
    { factor: "pH Level", species: "Mollusk Count", correlation: -0.62, type: "negative" },
    { factor: "Depth", species: "Plankton Density", correlation: 0.58, type: "positive" }
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">AI Analysis Tools</h1>
          <p className="text-muted-foreground">
            Use advanced AI models to analyze otoliths, eDNA sequences, and environmental correlations
          </p>
        </div>

        <Tabs defaultValue="otolith" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="otolith" className="flex items-center space-x-2">
              <Microscope className="h-4 w-4" />
              <span>Otolith Classifier</span>
            </TabsTrigger>
            <TabsTrigger value="edna" className="flex items-center space-x-2">
              <Dna className="h-4 w-4" />
              <span>eDNA Matcher</span>
            </TabsTrigger>
            <TabsTrigger value="correlations" className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4" />
              <span>Correlations</span>
            </TabsTrigger>
          </TabsList>

          {/* Otolith Analysis */}
          <TabsContent value="otolith" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Microscope className="h-5 w-5 text-biodiversity-primary" />
                    <span>Upload Otolith Image</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                    {selectedImage ? (
                      <div className="space-y-4">
                        <img 
                          src={selectedImage} 
                          alt="Uploaded otolith" 
                          className="max-h-64 mx-auto rounded-lg shadow-subtle"
                        />
                        <Button 
                          onClick={() => setSelectedImage(null)}
                          variant="outline"
                          size="sm"
                        >
                          Remove Image
                        </Button>
                      </div>
                    ) : (
                      <div>
                        <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-lg font-medium mb-2">
                          Drop otolith image here
                        </p>
                        <p className="text-muted-foreground mb-4">
                          Supports JPG, PNG, TIFF formats
                        </p>
                        <input
                          type="file"
                          accept=".jpg,.jpeg,.png,.tiff"
                          onChange={handleImageUpload}
                          className="hidden"
                          id="otolith-upload"
                        />
                        <Button 
                          onClick={() => document.getElementById('otolith-upload')?.click()}
                          variant="outline"
                        >
                          Choose File
                        </Button>
                      </div>
                    )}
                  </div>
                  
                  {selectedImage && (
                    <Button 
                      onClick={analyzeOtolith}
                      disabled={isAnalyzing}
                      className="w-full"
                    >
                      {isAnalyzing ? (
                        <>
                          <Brain className="h-4 w-4 mr-2 animate-pulse" />
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <Brain className="h-4 w-4 mr-2" />
                          Analyze Otolith
                        </>
                      )}
                    </Button>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Analysis Results</CardTitle>
                </CardHeader>
                <CardContent>
                  {isAnalyzing && analysisResults?.type === 'otolith' && (
                    <div className="space-y-4">
                      <Progress value={60} className="w-full" />
                      <p className="text-center text-muted-foreground">
                        Processing image with AI model...
                      </p>
                    </div>
                  )}
                  
                  {analysisResults?.type === 'otolith' && !isAnalyzing && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">Species:</span>
                        <div className="text-right">
                          <p className="font-bold text-biodiversity-primary">
                            {analysisResults.commonName}
                          </p>
                          <p className="text-sm text-muted-foreground italic">
                            {analysisResults.species}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="font-medium">Confidence:</span>
                        <Badge variant="secondary">
                          {(analysisResults.confidence * 100).toFixed(1)}%
                        </Badge>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="font-medium">Estimated Age:</span>
                        <span className="font-medium">{analysisResults.age}</span>
                      </div>
                      
                      <div className="border-t pt-4 space-y-2">
                        <h4 className="font-medium">Measurements:</h4>
                        <div className="text-sm space-y-1">
                          <p>Length: {analysisResults.additionalInfo.length}</p>
                          <p>Width: {analysisResults.additionalInfo.width}</p>
                          <p>Growth Rings: {analysisResults.additionalInfo.growthRings}</p>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {!analysisResults && !isAnalyzing && (
                    <div className="text-center text-muted-foreground">
                      Upload an otolith image to begin analysis
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* eDNA Analysis */}
          <TabsContent value="edna" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Dna className="h-5 w-5 text-ocean-primary" />
                    <span>DNA Sequence Input</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    placeholder="Paste your DNA sequence here (FASTA format or raw sequence)..."
                    value={sequenceInput}
                    onChange={(e) => setSequenceInput(e.target.value)}
                    rows={8}
                    className="font-mono text-sm"
                  />
                  
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>Length: {sequenceInput.length} bp</span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSequenceInput("")}
                    >
                      Clear
                    </Button>
                  </div>
                  
                  <Button 
                    onClick={analyzeSequence}
                    disabled={!sequenceInput.trim() || isAnalyzing}
                    className="w-full"
                  >
                    {isAnalyzing ? (
                      <>
                        <Brain className="h-4 w-4 mr-2 animate-pulse" />
                        Matching Sequence...
                      </>
                    ) : (
                      <>
                        <Brain className="h-4 w-4 mr-2" />
                        Find Species Match
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Species Matches</CardTitle>
                </CardHeader>
                <CardContent>
                  {isAnalyzing && analysisResults?.type === 'edna' && (
                    <div className="space-y-4">
                      <Progress value={75} className="w-full" />
                      <p className="text-center text-muted-foreground">
                        Searching species database...
                      </p>
                    </div>
                  )}
                  
                  {analysisResults?.type === 'edna' && !isAnalyzing && (
                    <div className="space-y-4">
                      <div className="p-4 bg-ocean-primary/10 rounded-lg border border-ocean-primary/20">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-bold text-ocean-primary">Best Match</span>
                          <Badge>{(analysisResults.confidence * 100).toFixed(1)}%</Badge>
                        </div>
                        <p className="font-bold">{analysisResults.commonName}</p>
                        <p className="text-sm text-muted-foreground italic">
                          {analysisResults.species}
                        </p>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="font-medium">Other Matches:</h4>
                        {analysisResults.matches.map((match: any, index: number) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                            <span className="text-sm italic">{match.species}</span>
                            <Badge variant="outline">{match.identity}</Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {!analysisResults && !isAnalyzing && (
                    <div className="text-center text-muted-foreground">
                      Enter a DNA sequence to find species matches
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Correlations */}
          <TabsContent value="correlations" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  <span>Environmental Factor Correlations</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {correlationData.map((item, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          {item.factor === 'Temperature' && <Thermometer className="h-4 w-4 text-orange-500" />}
                          {item.factor === 'Salinity' && <Droplets className="h-4 w-4 text-blue-500" />}
                          {item.factor === 'pH Level' && <BarChart3 className="h-4 w-4 text-purple-500" />}
                          {item.factor === 'Depth' && <TrendingUp className="h-4 w-4 text-green-500" />}
                          <span className="font-medium">{item.factor}</span>
                        </div>
                        <Badge variant={item.type === 'positive' ? 'default' : 'destructive'}>
                          {item.correlation > 0 ? '+' : ''}{item.correlation}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center space-x-2 mb-2">
                        <Fish className="h-4 w-4 text-biodiversity-primary" />
                        <span className="text-sm text-muted-foreground">{item.species}</span>
                      </div>
                      
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            item.type === 'positive' ? 'bg-secondary' : 'bg-destructive'
                          }`}
                          style={{ width: `${Math.abs(item.correlation) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Correlation Chart Placeholder */}
            <Card>
              <CardHeader>
                <CardTitle>Correlation Visualization</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gradient-to-br from-ocean-primary/5 to-biodiversity-primary/5 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <p className="text-lg font-medium text-muted-foreground mb-2">
                      Interactive Correlation Chart
                    </p>
                    <p className="text-muted-foreground">
                      Scatter plots and regression analysis would be displayed here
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

export default Analysis;