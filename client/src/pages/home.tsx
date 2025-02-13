import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import FileUpload from "@/components/file-upload";
import ExcelGrid from "@/components/excel-grid";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ExcelFile } from "@shared/schema";

export default function Home() {
  const [selectedFile, setSelectedFile] = useState<ExcelFile | null>(null);

  const { data: files = [], isLoading } = useQuery<ExcelFile[]>({
    queryKey: ["/api/files"],
  });

  return (
    <div className="space-y-4 max-w-full">
      <Card className="p-6 mb-4">
        <FileUpload onUploadComplete={(file) => setSelectedFile(file)} />
      </Card>

      {selectedFile && (
        <Card className="p-4">
          <Tabs defaultValue="data" className="w-full">
            <TabsList className="mb-4">
              <TabsTrigger value="data" className="px-4 py-2">Data</TabsTrigger>
              <TabsTrigger value="template" className="px-4 py-2">Template</TabsTrigger>
            </TabsList>
            <TabsContent value="data" className="mt-0">
              <ExcelGrid data={selectedFile.data as Record<string, any>} />
            </TabsContent>
            <TabsContent value="template" className="mt-0">
              <pre className="p-4 bg-muted rounded-lg overflow-auto max-h-[600px]">
                {JSON.stringify(selectedFile.template, null, 2)}
              </pre>
            </TabsContent>
          </Tabs>
        </Card>
      )}
    </div>
  );
}