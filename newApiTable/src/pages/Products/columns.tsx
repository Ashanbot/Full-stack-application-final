"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { DataTableColumnHeader } from "@/components/DataTable/DataTableColumnHeader";
import { ViewProductDialog } from "./ViewProductDialog";
import { ProductForm } from "./ProductForm";
import { DeleteProductDialog } from "./DeleteProductDialog";
import { type Product } from "@/services/productApi";

export const productColumns: ColumnDef<Product>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
  },
  {
    accessorKey: "image",
    header: "Image",
    cell: ({ row }) => {
      const image = row.getValue("image") as string;
      return (
        <div className="flex items-center">
          {image ? (
            <img 
              src={image} 
              alt={row.getValue("name") as string}
              className="h-12 w-12 object-cover rounded-lg cursor-pointer"
              onClick={() => window.open(image, '_blank')}
            />
          ) : (
            <div className="h-12 w-12 bg-gray-200 rounded-lg flex items-center justify-center">
              <span className="text-gray-400 text-xs">No Image</span>
            </div>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: "name",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Name" />,
    cell: ({ row }) => <div className="max-w-[150px] truncate font-medium">{row.getValue("name")}</div>,
  },
  {
    accessorKey: "category",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Category" />,
    cell: ({ row }) => <div className="max-w-[120px] truncate">{row.getValue("category") ?? "—"}</div>,
  },
  {
    accessorKey: "price",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Price" />,
    cell: ({ row }) => <div className="font-medium">${row.getValue("price")}</div>,
  },
  {
    accessorKey: "stock",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Stock" />,
    cell: ({ row }) => <div>{row.getValue("stock") ?? 0}</div>,
  },
  {
    accessorKey: "size",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Size" />,
    cell: ({ row }) => <div className="max-w-[100px] truncate">{row.getValue("size") ?? "—"}</div>,
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const product = row.original;
      return (
        <div className="flex items-center gap-2">
          <ViewProductDialog product={product}>
            <Button variant="ghost" size="icon" aria-label="View product">
              <Eye className="h-4 w-4 text-blue-500" />
            </Button>
          </ViewProductDialog>

          <ProductForm product={product}>
            <Button variant="ghost" size="icon" aria-label="Edit product">
              <Pencil className="h-4 w-4 text-green-500" />
            </Button>
          </ProductForm>

          <DeleteProductDialog product={product}>
            <Button variant="ghost" size="icon" aria-label="Delete product">
              <Trash2 className="h-4 w-4 text-red-500" />
            </Button>
          </DeleteProductDialog>
        </div>
      );
    },
  },
];