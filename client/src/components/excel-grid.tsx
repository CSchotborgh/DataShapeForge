import { useEffect, useRef } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { ClientSideRowModelModule } from 'ag-grid-community';
import { ValueFormatterParams, ColDef } from 'ag-grid-community';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';

interface Props {
  data: Record<string, any>;
}

function formatValue(params: ValueFormatterParams) {
  const value = params.value;
  if (value === null || value === undefined) return '';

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

  return value;
}

export default function ExcelGrid({ data }: Props) {
  const gridRef = useRef<AgGridReact>(null);

  const firstSheet = Object.values(data)[0] as any[];
  const columnDefs: ColDef[] = firstSheet?.length > 0
    ? Object.keys(firstSheet[0]).map(key => ({
        field: key,
        headerName: key,
        editable: true,
        resizable: true,
        sortable: true,
        filter: true,
        headerClass: 'excel-header',
        minWidth: 150,
        flex: 1,
        valueFormatter: formatValue,
        cellStyle: (params) => {
          const styles: any = { 
            display: 'flex', 
            alignItems: 'center',
            padding: '4px 8px'
          };

          // Right-align numbers
          if (typeof params.value === 'number') {
            styles.justifyContent = 'flex-end';
          }

          // Add border when cell is focused
          if (params.node.isFocused()) {
            styles.border = '2px solid #217346';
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
        modules={[ClientSideRowModelModule]}
        enableRangeSelection={true}
        allowContextMenuWithControlKey={true}
        copyHeadersToClipboard={true}
        suppressPropertyNamesCheck={true}
        rowHeight={25}
        headerHeight={32}
        suppressHorizontalScroll={false}
        suppressMovableColumns={false}
        undoRedoCellEditing={true}
        enableFillHandle={true}
        enableRangeHandle={true}
        rowSelection="multiple"
        enableCellTextSelection={true}
        ensureDomOrder={true}
        pagination={false}
        stopEditingWhenCellsLoseFocus={true}
      />
    </div>
  );
}