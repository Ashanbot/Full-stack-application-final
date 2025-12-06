import { Table } from "@tanstack/react-table"
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface DataTablePaginationProps<TData> {
  table: Table<TData>
  pagination?: {
    pageIndex: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
  onPaginationChange?: (page: number, pageSize: number) => void;
}

export function DataTablePagination<TData>({
  table,
  pagination,
  onPaginationChange,
}: DataTablePaginationProps<TData>) {
  return (
    <div className="flex items-center justify-between px-2">
      <div className="text-muted-foreground flex-1 text-sm">
        {table.getFilteredSelectedRowModel().rows.length} of{" "}
        {table.getFilteredRowModel().rows.length} row(s) selected.
      </div>
      <div className="flex items-center space-x-6 lg:space-x-8">
        <div className="flex items-center space-x-2">
          <p className="text-sm font-medium">Rows per page</p>
          <Select
            value={`${pagination?.pageSize || table.getState().pagination.pageSize}`}
            onValueChange={(value) => {
              const newPageSize = Number(value);
              console.log('🔄 Page size changed to:', newPageSize);
              table.setPageSize(newPageSize);
              if (onPaginationChange) {
                console.log('📞 Calling onPaginationChange with:', { page: 0, pageSize: newPageSize });
                onPaginationChange(0, newPageSize); // Pass 0-based page, UsersPage will convert to 1-based
              } else {
                console.log('❌ No onPaginationChange callback available');
              }
            }}
          >
            <SelectTrigger className="h-8 w-[70px]">
              <SelectValue placeholder={table.getState().pagination.pageSize} />
            </SelectTrigger>
            <SelectContent side="top">
              {[10, 20, 25, 30, 40, 50].map((pageSize) => (
                <SelectItem key={pageSize} value={`${pageSize}`}>
                  {pageSize}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex w-[100px] items-center justify-center text-sm font-medium">
          Page {pagination ? pagination.pageIndex + 1 : table.getState().pagination.pageIndex + 1} of{" "}
          {pagination?.totalPages || table.getPageCount()}
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="icon"
            className="hidden size-8 lg:flex"
            onClick={() => {
              if (onPaginationChange) {
                onPaginationChange(0, pagination?.pageSize || 10); // 0-based page
              }
            }}
            disabled={pagination ? pagination.pageIndex === 0 : !table.getCanPreviousPage()}
          >
            <span className="sr-only">Go to first page</span>
            <ChevronsLeft />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="size-8"
            onClick={() => {
              if (onPaginationChange && pagination) {
                onPaginationChange(pagination.pageIndex - 1, pagination.pageSize);
              }
            }}
            disabled={pagination ? pagination.pageIndex === 0 : !table.getCanPreviousPage()}
          >
            <span className="sr-only">Go to previous page</span>
            <ChevronLeft />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="size-8"
            onClick={() => {
              if (onPaginationChange && pagination) {
                onPaginationChange(pagination.pageIndex + 1, pagination.pageSize);
              }
            }}
            disabled={pagination ? pagination.pageIndex + 1 >= pagination.totalPages : !table.getCanNextPage()}
          >
            <span className="sr-only">Go to next page</span>
            <ChevronRight />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="hidden size-8 lg:flex"
            onClick={() => {
              if (onPaginationChange && pagination) {
                onPaginationChange(pagination.totalPages - 1, pagination.pageSize); // Convert to 0-based
              }
            }}
            disabled={pagination ? pagination.pageIndex + 1 >= pagination.totalPages : !table.getCanNextPage()}
          >
            <span className="sr-only">Go to last page</span>
            <ChevronsRight />
          </Button>
        </div>
      </div>
    </div>
  )
}
