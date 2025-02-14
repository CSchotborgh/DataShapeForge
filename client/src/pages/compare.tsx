import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import ExcelGrid from "@/components/excel-grid";
import ExportButton from "@/components/export-button";
import TemplateFilter from "@/components/template-filter";
import type { ExcelFile } from "@shared/schema";

interface FilteredData {
  original: Record<string, any>;
  filtered: Record<string, any>;
}

export default function Compare() {
  const [leftFileId, setLeftFileId] = useState<string>();
  const [rightFileId, setRightFileId] = useState<string>();
  const [filteredData, setFilteredData] = useState<{
    left: FilteredData | null;
    right: FilteredData | null;
  }>({ left: null, right: null });

  const { data: files = [] } = useQuery<ExcelFile[]>({
    queryKey: ["/api/files"],
  });

  const leftFile = files.find(f => f.id.toString() === leftFileId);
  const rightFile = files.find(f => f.id.toString() === rightFileId);

  const applyTemplate = (templateData: Record<string, any[]>) => {
    if (!leftFile || !rightFile) return;

    const filterData = (sourceData: Record<string, any>) => {
      const filtered: Record<string, any> = {};
      const templateColumns = Object.keys((templateData[Object.keys(templateData)[0]] as any[])[0] || {});

      Object.entries(sourceData).forEach(([sheetName, rows]) => {
        filtered[sheetName] = (rows as any[]).map(row => {
          const filteredRow: Record<string, any> = {};
          templateColumns.forEach(col => {
            if (row.hasOwnProperty(col)) {
              filteredRow[col] = row[col];
            }
          });
          return filteredRow;
        });
      });

      return {
        original: sourceData,
        filtered
      };
    };

    setFilteredData({
      left: filterData(leftFile.data as Record<string, any>),
      right: filterData(rightFile.data as Record<string, any>)
    });
  };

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

        <TemplateFilter onFilterApplied={applyTemplate} />
      </Card>

      <div className="grid grid-cols-2 gap-4">
        <Card className="p-4 max-h-[800px] overflow-auto">
          {leftFile && (
            <div className="space-y-6">
              <div className="flex items-center justify-between sticky top-0 bg-background p-2 border-b">
                <h3 className="font-medium">{leftFile.name}</h3>
                <ExportButton
                  data={filteredData.left?.filtered || leftFile.data}
                  filename={leftFile.name}
                />
              </div>
              {Object.entries(
                (filteredData.left?.filtered || leftFile.data) as Record<string, any>
              ).map(([sheetName, sheetData]) => (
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
              <div className="flex items-center justify-between sticky top-0 bg-background p-2 border-b">
                <h3 className="font-medium">{rightFile.name}</h3>
                <ExportButton
                  data={filteredData.right?.filtered || rightFile.data}
                  filename={rightFile.name}
                />
              </div>
              {Object.entries(
                (filteredData.right?.filtered || rightFile.data) as Record<string, any>
              ).map(([sheetName, sheetData]) => (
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