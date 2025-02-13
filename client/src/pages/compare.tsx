import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import ExcelGrid from "@/components/excel-grid";
import type { ExcelFile } from "@shared/schema";

export default function Compare() {
  const [leftFileId, setLeftFileId] = useState<string>();
  const [rightFileId, setRightFileId] = useState<string>();

  const { data: files = [] } = useQuery<ExcelFile[]>({
    queryKey: ["/api/files"],
  });

  const leftFile = files.find(f => f.id.toString() === leftFileId);
  const rightFile = files.find(f => f.id.toString() === rightFileId);

  return (
    <div className="space-y-4">
      <Card className="p-4">
        <div className="flex gap-4 mb-4">
          <div className="flex-1">
            <label className="text-sm font-medium mb-2 block">Left File</label>
            <Select value={leftFileId} onValueChange={setLeftFileId}>
              <SelectTrigger>
                <SelectValue placeholder="Select a file" />
              </SelectTrigger>
              <SelectContent>
                {files.map((file) => (
                  <SelectItem key={file.id} value={file.id.toString()}>
                    {file.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex-1">
            <label className="text-sm font-medium mb-2 block">Right File</label>
            <Select value={rightFileId} onValueChange={setRightFileId}>
              <SelectTrigger>
                <SelectValue placeholder="Select a file" />
              </SelectTrigger>
              <SelectContent>
                {files.map((file) => (
                  <SelectItem key={file.id} value={file.id.toString()}>
                    {file.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-4">
        <Card className="p-4 max-h-[800px] overflow-auto">
          {leftFile && (
            <div className="space-y-6">
              <h3 className="font-medium sticky top-0 bg-background p-2 border-b">
                {leftFile.name}
              </h3>
              {Object.entries(leftFile.data as Record<string, any>).map(([sheetName, sheetData]) => (
                <div key={sheetName} className="space-y-2">
                  <h4 className="font-medium text-sm text-muted-foreground">
                    Sheet: {sheetName}
                  </h4>
                  <ExcelGrid data={{ [sheetName]: sheetData }} />
                </div>
              ))}
            </div>
          )}
        </Card>
        <Card className="p-4 max-h-[800px] overflow-auto">
          {rightFile && (
            <div className="space-y-6">
              <h3 className="font-medium sticky top-0 bg-background p-2 border-b">
                {rightFile.name}
              </h3>
              {Object.entries(rightFile.data as Record<string, any>).map(([sheetName, sheetData]) => (
                <div key={sheetName} className="space-y-2">
                  <h4 className="font-medium text-sm text-muted-foreground">
                    Sheet: {sheetName}
                  </h4>
                  <ExcelGrid data={{ [sheetName]: sheetData }} />
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}