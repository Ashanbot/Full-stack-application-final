"use client";

import * as React from "react";
import { useProducts } from "@/hooks/useProducts";
import { DataTable } from "@/components/DataTable/DataTable";
import { productColumns } from "./columns";
import { ProductForm } from "./ProductForm";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export function ProductsPage() {
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);
  const { data, isLoading } = useProducts(page, pageSize);
  const products = data?.products || [];
  const pagination = data || { page: 1, pageSize: 10, total: 0, totalPages: 0 };

  if (isLoading) {
    return <div className="flex justify-center p-8">Loading products...</div>;
  }

  return (
    <div className="container mx-auto py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Products Management</h1>
          <p className="text-muted-foreground">Manage your products here</p>
        </div>
        <ProductForm>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Product
          </Button>
        </ProductForm>
      </div>

      <DataTable
        columns={productColumns}
        data={products}
        pagination={{
          pageIndex: pagination.page - 1,
          pageSize: pagination.pageSize,
          total: pagination.total,
          totalPages: pagination.totalPages,
        }}
        onPaginationChange={(newPage, newPageSize) => {
          setPage(newPage + 1);
          setPageSize(newPageSize);
        }}
        filterColumn="name"
        filterPlaceholder="Filter by name..."
      />
    </div>
  );
}