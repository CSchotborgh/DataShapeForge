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
    <div className="space-y-6">
      <Card className="p-6">
        <FileUpload onUploadComplete={(file) => setSelectedFile(file)} />
      </Card>

      {selectedFile && (
        <Card className="p-6">
          <Tabs defaultValue="data">
            <TabsList>
              <TabsTrigger value="data">Data</TabsTrigger>
              <TabsTrigger value="template">Template</TabsTrigger>
            </TabsList>
            <TabsContent value="data">
              <ExcelGrid data={selectedFile.data as Record<string, any>} />
            </TabsContent>
            <TabsContent value="template">
              <pre className="p-4 bg-muted rounded-lg">
                {JSON.stringify(selectedFile.template, null, 2)}
              </pre>
            </TabsContent>
          </Tabs>
        </Card>
      )}
    </div>
  );
}