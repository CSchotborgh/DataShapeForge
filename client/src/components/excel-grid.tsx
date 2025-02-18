import { useRef } from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import type { ValueFormatterParams, ColDef, CellClassParams } from 'ag-grid-community';

interface Props {
  data: Record<string, any>;
  highlightedData?: any[];
}

function formatValue(params: ValueFormatterParams) {
  const value = params.value;
  if (value === null || value === undefined) return '';

  // Handle document type display
  if (params.column.getColId() === 'document_type') {
    return value.charAt(0).toUpperCase() + value.slice(1);
  }

  // Handle numbers
  if (typeof value === 'number') {
    // Check if it looks like currency
    if (String(value).includes('.') && String(value).split('.')[1].length === 2) {
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
    }
    return new Intl.NumberFormat('en-US').format(value);
  }

  // Handle dates
  if (value instanceof Date || !isNaN(Date.parse(value))) {
    return new Date(value).toLocaleDateString();
  }

  // Return OCR confidence with percentage
  if (params.column.getColId() === 'confidence') {
    return `${value}%`;
  }

  return value;
}

export default function ExcelGrid({ data, highlightedData }: Props) {
  const gridRef = useRef<AgGridReact>(null);

  const firstSheet = Object.values(data)[0] as any[];

  // Create a map of highlighted cells for efficient lookup
  const highlightMap = new Map();
  if (highlightedData) {
    highlightedData.forEach((row, index) => {
      const matchedColumns = row._matchedColumns || [];
      matchedColumns.forEach(col => {
        highlightMap.set(`${index}-${col}`, true);
      });
    });
  }

  const columnDefs: ColDef[] = firstSheet?.length > 0
    ? Object.keys(firstSheet[0]).filter(key => key !== '_matchedColumns').map(key => ({
        field: key,
        headerName: key === 'text' ? 'OCR Text' : 
                   key === 'line_number' ? 'Line #' : 
                   key === 'confidence' ? 'Confidence' :
                   key === 'document_type' ? 'Document Type' :
                   key === 'conduitType' ? 'Conduit Type' :
                   key === 'receptacle' ? 'Receptacle' :
                   key === 'voltage' ? 'Voltage' :
                   key === 'pricing' ? 'Price' :
                   key === 'breaker' ? 'Breaker' :
                   key === 'adder' ? 'Adder' : key,
        editable: true,
        resizable: true,
        sortable: true,
        filter: true,
        headerClass: 'excel-header',
        minWidth: key === 'original_text' ? 300 : 150,
        flex: key === 'original_text' ? 2 : 1,
        valueFormatter: formatValue,
        cellStyle: (params: CellClassParams) => {
          const styles: any = { 
            display: 'flex', 
            alignItems: 'center',
            padding: '4px 8px'
          };

          // Right-align numbers and prices
          if (typeof params.value === 'number' || params.colDef.field?.includes('price')) {
            styles.justifyContent = 'flex-end';
          }

          // Highlight matched cells
          if (highlightMap.has(`${params.rowIndex}-${params.colDef.field}`)) {
            styles.backgroundColor = 'rgba(33, 115, 70, 0.1)';
            styles.fontWeight = 500;
          }

          // Style specific columns
          switch (params.column.getColId()) {
            case 'document_type':
            case 'conduitType':
              styles.backgroundColor = 'rgba(0, 0, 0, 0.05)';
              styles.fontWeight = 500;
              break;
            case 'confidence':
              const confidence = Number(params.value);
              if (confidence >= 90) {
                styles.color = '#15803d'; // Green for high confidence
              } else if (confidence >= 70) {
                styles.color = '#92400e'; // Orange for medium confidence
              } else {
                styles.color = '#dc2626'; // Red for low confidence
              }
              break;
            case 'pricing':
            case 'adder':
              styles.color = '#15803d'; // Green for pricing
              styles.fontFamily = 'monospace';
              break;
          }

          return styles;
        }
      }))
    : [];

  return (
    <div className="ag-theme-alpine w-full h-[400px] border border-border">
      <AgGridReact
        ref={gridRef}
        rowData={firstSheet}
        columnDefs={columnDefs}
        defaultColDef={{
          flex: 1,
          minWidth: 100,
          resizable: true,
          sortable: true,
          filter: true,
          editable: true,
        }}
        rowSelection={{ type: 'multiple' }}
        enableCellTextSelection={true}
        copyHeadersToClipboard={true}
        rowHeight={25}
        headerHeight={32}
        suppressHorizontalScroll={false}
        suppressMovableColumns={false}
        ensureDomOrder={true}
        pagination={false}
        stopEditingWhenCellsLoseFocus={true}
      />
    </div>
  );
}