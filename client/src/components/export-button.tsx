import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import * as XLSX from 'xlsx';

interface Props {
  data: Record<string, any>;
  filename: string;
}

export default function ExportButton({ data, filename }: Props) {
  const handleExport = () => {
    const wb = XLSX.utils.book_new();

    // Convert each sheet's data to worksheet
    Object.entries(data).forEach(([sheetName, sheetData]) => {
      // Ensure data is an array
      const dataArray = Array.isArray(sheetData) ? sheetData : [sheetData];

      // Get all unique columns from the data
      const allColumns = new Set<string>();
      dataArray.forEach(row => {
        Object.keys(row).forEach(key => allColumns.add(key));
      });

      // Create header row with all columns
      const headers = Array.from(allColumns);

      // Create array for XLSX with headers as first row
      const excelData = [
        headers,
        ...dataArray.map(row => 
          headers.map(header => row[header] || '') // Fill missing values with empty string
        )
      ];

      // Convert to worksheet
      const ws = XLSX.utils.aoa_to_sheet(excelData);

      // Add worksheet to workbook
      XLSX.utils.book_append_sheet(wb, ws, sheetName);
    });

    // Generate and download file with .csv extension
    XLSX.writeFile(wb, `${filename}.csv`);
  };

  return (
    <Button
      onClick={handleExport}
      variant="outline"
      size="sm"
      className="gap-2"
    >
      <Download className="w-4 h-4" />
      Export
    </Button>
  );
}