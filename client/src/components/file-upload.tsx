import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Upload } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import type { ExcelFile } from "@shared/schema";

interface Props {
  onUploadComplete: (file: ExcelFile) => void;
}

export default function FileUpload({ onUploadComplete }: Props) {
  const { toast } = useToast();
  
  const uploadMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);
      const res = await apiRequest("POST", "/api/upload", formData);
      return res.json();
    },
    onSuccess: (data) => {
      toast({
        title: "File uploaded successfully",
        description: `Uploaded ${data.name}`,
      });
      onUploadComplete(data);
    },
    onError: () => {
      toast({
        title: "Upload failed",
        description: "There was an error uploading your file",
        variant: "destructive",
      });
    },
  });

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      uploadMutation.mutate(acceptedFiles[0]);
    }
  }, [uploadMutation]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'text/csv': ['.csv']
    }
  });

  return (
    <div
      {...getRootProps()}
      className={`
        border-2 border-dashed rounded-lg p-8 text-center cursor-pointer
        transition-colors hover:border-primary
        ${isDragActive ? 'border-primary bg-primary/5' : 'border-border'}
      `}
    >
      <input {...getInputProps()} />
      <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
      <h3 className="text-lg font-medium mb-2">
        Drop your Excel or CSV file here
      </h3>
      <p className="text-sm text-muted-foreground mb-4">
        or click to select a file
      </p>
      <Button disabled={uploadMutation.isPending}>
        {uploadMutation.isPending ? "Uploading..." : "Select File"}
      </Button>
    </div>
  );
}
