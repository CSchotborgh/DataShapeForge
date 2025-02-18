import { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Upload } from "lucide-react";
import * as XLSX from 'xlsx';

interface Props {
  onFilterApplied: (template: Record<string, any[]>) => void;
}

export default function TemplateFilter({ onFilterApplied }: Props) {
  const { toast } = useToast();
  const [template, setTemplate] = useState<Record<string, any[]> | null>(null);

  const onDrop = async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;

    const file = acceptedFiles[0];
    if (!file.name.endsWith('.csv')) {
      toast({
        title: "Invalid file type",
        description: "Please upload a CSV template file",
        variant: "destructive",
      });
      return;
    }

    try {
      const buffer = await file.arrayBuffer();
      const workbook = XLSX.read(buffer);
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];

      // Convert to JSON while preserving header names exactly as in the CSV
      const jsonData = XLSX.utils.sheet_to_json(worksheet, { 
        raw: false,
        defval: '', // Default empty string for missing values
        header: 1 // Use first row as headers
      });

      // Get headers from first row
      const headers = jsonData[0];

      // Convert remaining rows to objects with exact header names
      const rows = jsonData.slice(1).map(row => {
        const obj: Record<string, any> = {};
        headers.forEach((header: string, index: number) => {
          obj[header] = row[index] || '';
        });
        return obj;
      });

      const templateData = {
        [sheetName]: rows
      };

      setTemplate(templateData);
      onFilterApplied(templateData);

      toast({
        title: "Template loaded",
        description: "Template has been successfully loaded and applied",
      });
    } catch (error) {
      toast({
        title: "Error loading template",
        description: error instanceof Error ? error.message : "Failed to load template",
        variant: "destructive",
      });
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv']
    },
    maxFiles: 1
  });

  return (
    <Card className="p-4">
      <div
        {...getRootProps()}
        className={`
          border-2 border-dashed rounded-lg p-4 text-center cursor-pointer
          transition-colors hover:border-primary
          ${isDragActive ? 'border-primary bg-primary/5' : 'border-border'}
        `}
      >
        <input {...getInputProps()} />
        <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">
          Drop your TemplateFilter.csv here or click to select
        </p>
      </div>
    </Card>
  );
}