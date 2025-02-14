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
  matches: Record<string, any>;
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
      const matches: Record<string, any> = {};

      // Get template columns from the first sheet
      const templateSheet = Object.keys(templateData)[0];
      const templateColumns = Object.keys((templateData[templateSheet] as any[])[0] || {});

      Object.entries(sourceData).forEach(([sheetName, rows]) => {
        // Initialize filtered and matches arrays for this sheet
        filtered[sheetName] = [];
        matches[sheetName] = [];

        // Convert rows to array if it's not already
        const rowsArray = Array.isArray(rows) ? rows : [rows];

        rowsArray.forEach((row: any) => {
          const filteredRow: Record<string, any> = {};
          const matchedColumns: string[] = [];

          // Check each template column
          templateColumns.forEach(col => {
            if (row.hasOwnProperty(col)) {
              filteredRow[col] = row[col];
              matchedColumns.push(col);
            }
          });

          // Only add rows that have matches
          if (matchedColumns.length > 0) {
            filtered[sheetName].push(filteredRow);
            matches[sheetName].push({
              ...filteredRow,
              _matchedColumns: matchedColumns
            });
          }
        });
      });

      return {
        original: sourceData,
        filtered,
        matches
      };
    };

    const leftFiltered = filterData(leftFile.data as Record<string, any>);
    const rightFiltered = filterData(rightFile.data as Record<string, any>);

    setFilteredData({
      left: leftFiltered,
      right: rightFiltered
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
                  filename={`${leftFile.name}_filtered`}
                />
              </div>
              {Object.entries(
                (filteredData.left?.filtered || leftFile.data) as Record<string, any>
              ).map(([sheetName, sheetData]) => (
                <div key={sheetName} className="space-y-2">
                  <h4 className="font-medium text-sm text-muted-foreground">
                    Sheet: {sheetName}
                  </h4>
                  <ExcelGrid 
                    data={{ [sheetName]: sheetData }}
                    highlightedData={filteredData.left?.matches?.[sheetName]}
                  />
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
                  filename={`${rightFile.name}_filtered`}
                />
              </div>
              {Object.entries(
                (filteredData.right?.filtered || rightFile.data) as Record<string, any>
              ).map(([sheetName, sheetData]) => (
                <div key={sheetName} className="space-y-2">
                  <h4 className="font-medium text-sm text-muted-foreground">
                    Sheet: {sheetName}
                  </h4>
                  <ExcelGrid 
                    data={{ [sheetName]: sheetData }}
                    highlightedData={filteredData.right?.matches?.[sheetName]}
                  />
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}