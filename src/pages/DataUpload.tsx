import { useState } from "react";
import { 
  Upload, 
  FileSpreadsheet, 
  Image, 
  Dna,
  Calendar,
  MapPin,
  Tag,
  CheckCircle,
  AlertCircle,
  Clock
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

const DataUpload = () => {
  const [uploadProgress, setUploadProgress] = useState<{[key: string]: number}>({});
  const [uploadedFiles, setUploadedFiles] = useState<Array<{
    name: string;
    type: string;
    status: 'uploading' | 'completed' | 'error';
    timestamp: string;
  }>>([
    { name: "survey_data_2024_01.csv", type: "Survey Data", status: "completed", timestamp: "2024-01-15 14:30" },
    { name: "otolith_batch_42.zip", type: "Otolith Images", status: "completed", timestamp: "2024-01-15 12:15" },
    { name: "edna_sample_north.fasta", type: "eDNA Sequences", status: "uploading", timestamp: "2024-01-15 16:45" }
  ]);

  const handleFileUpload = (type: string, files: FileList | null) => {
    if (!files) return;
    
    Array.from(files).forEach(file => {
      const fileId = `${type}-${Date.now()}`;
      setUploadProgress(prev => ({ ...prev, [fileId]: 0 }));
      
      // Simulate upload progress
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          const currentProgress = prev[fileId] || 0;
          if (currentProgress >= 100) {
            clearInterval(interval);
            setUploadedFiles(prevFiles => [...prevFiles, {
              name: file.name,
              type,
              status: 'completed',
              timestamp: new Date().toLocaleString()
            }]);
            toast.success(`${file.name} uploaded successfully!`);
            return prev;
          }
          return { ...prev, [fileId]: currentProgress + 10 };
        });
      }, 200);
    });
  };

  const uploadSections = [
    {
      title: "Survey Data",
      description: "Upload CSV or Excel files containing survey results",
      icon: FileSpreadsheet,
      acceptedTypes: ".csv,.xlsx,.xls",
      color: "ocean" as const,
      examples: "Temperature, salinity, coordinates, depth measurements"
    },
    {
      title: "Otolith Images",
      description: "Upload images of otoliths for species and age classification",
      icon: Image,
      acceptedTypes: ".jpg,.jpeg,.png,.tiff",
      color: "biodiversity" as const,
      examples: "High-resolution otolith photographs, microscopy images"
    },
    {
      title: "eDNA Sequences",
      description: "Upload FASTA files containing environmental DNA sequences",
      icon: Dna,
      acceptedTypes: ".fasta,.fa,.fas,.seq",
      color: "default" as const,
      examples: "Metabarcoding results, 16S/18S sequences, COI barcodes"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Data Upload</h1>
          <p className="text-muted-foreground">
            Upload your marine data files for analysis and integration into the platform
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upload Sections */}
          <div className="lg:col-span-2 space-y-6">
            {uploadSections.map((section, index) => (
              <Card key={index} className={`border-2 transition-all duration-200 hover:shadow-lg ${
                section.color === 'ocean' ? 'hover:border-ocean-primary' :
                section.color === 'biodiversity' ? 'hover:border-biodiversity-primary' :
                'hover:border-border'
              }`}>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${
                      section.color === 'ocean' ? 'bg-gradient-ocean text-white' :
                      section.color === 'biodiversity' ? 'bg-gradient-biodiversity text-white' :
                      'bg-muted text-muted-foreground'
                    }`}>
                      <section.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">{section.title}</h3>
                      <p className="text-sm text-muted-foreground font-normal">
                        {section.description}
                      </p>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors">
                    <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-4" />
                    <p className="text-sm font-medium mb-2">
                      Drag files here or click to browse
                    </p>
                    <p className="text-xs text-muted-foreground mb-4">
                      Accepted formats: {section.acceptedTypes}
                    </p>
                    <input
                      type="file"
                      multiple
                      accept={section.acceptedTypes}
                      className="hidden"
                      id={`upload-${index}`}
                      onChange={(e) => handleFileUpload(section.title, e.target.files)}
                    />
                    <Button 
                      variant="outline" 
                      onClick={() => document.getElementById(`upload-${index}`)?.click()}
                    >
                      Choose Files
                    </Button>
                  </div>
                  <div className="bg-muted p-3 rounded-lg">
                    <p className="text-xs text-muted-foreground">
                      <strong>Examples:</strong> {section.examples}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Metadata Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Tag className="h-5 w-5" />
                  <span>Upload Metadata</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="collection-date">Collection Date</Label>
                  <Input
                    id="collection-date"
                    type="date"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    placeholder="e.g., Gulf of Mexico, 25.7617° N, 80.1918° W"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="data-type">Data Type</Label>
                  <Select>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select data type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="survey">Survey Data</SelectItem>
                      <SelectItem value="otolith">Otolith Images</SelectItem>
                      <SelectItem value="edna">eDNA Sequences</SelectItem>
                      <SelectItem value="mixed">Mixed Dataset</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea
                    id="notes"
                    placeholder="Additional information about this upload..."
                    className="mt-1"
                    rows={3}
                  />
                </div>
                <Button className="w-full">
                  Save Metadata
                </Button>
              </CardContent>
            </Card>

            {/* Upload Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="h-5 w-5" />
                  <span>Upload History</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {uploadedFiles.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{file.name}</p>
                      <p className="text-xs text-muted-foreground">{file.type}</p>
                      <p className="text-xs text-muted-foreground">{file.timestamp}</p>
                    </div>
                    <div className="ml-2">
                      {file.status === 'completed' && (
                        <CheckCircle className="h-5 w-5 text-secondary" />
                      )}
                      {file.status === 'uploading' && (
                        <div className="space-y-1">
                          <Clock className="h-5 w-5 text-primary" />
                          <Progress value={65} className="w-16 h-1" />
                        </div>
                      )}
                      {file.status === 'error' && (
                        <AlertCircle className="h-5 w-5 text-destructive" />
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataUpload;