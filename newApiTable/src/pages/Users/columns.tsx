"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { DataTableColumnHeader } from "@/components/DataTable/DataTableColumnHeader";
import { ViewUserDialog } from "./ViewUserDialog";
import { UserForm } from "./UserForm";
import { DeleteUserDialog } from "./DeleteUserDialog";
import { type User } from "@/services/userApi";

export const userColumns: ColumnDef<User>[] = [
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
              alt={row.getValue("firstName") as string}
              className="h-12 w-12 object-cover rounded-full cursor-pointer"
              onClick={() => window.open(image, '_blank')}
            />
          ) : (
            <div className="h-12 w-12 bg-gray-200 rounded-full flex items-center justify-center">
              <span className="text-gray-400 text-xs">No Image</span>
            </div>
          )}
        </div>
      );
    },
  },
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
    accessorKey: "firstName",
    header: ({ column }) => <DataTableColumnHeader column={column} title="First Name" />,
    cell: ({ row }) => <div className="max-w-[150px] truncate">{row.getValue("firstName") ?? "—"}</div>,
  },
  {
    accessorKey: "lastName",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Last Name" />,
    cell: ({ row }) => <div className="max-w-[150px] truncate">{row.getValue("lastName") ?? "—"}</div>,
  },
  {
    accessorKey: "email",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Email" />,
    cell: ({ row }) => <div className="max-w-[200px] truncate">{row.getValue("email")}</div>,
  },
  {
    accessorKey: "birthDate",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Birthday" />,
    cell: ({ row }) => {
      const date = row.getValue("birthDate") as string | undefined;
      return <div className="max-w-[120px] truncate">{date ?? "—"}</div>;
    },
  },
  {
    accessorKey: "gender",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Gender" />,
    cell: ({ row }) => <div className="capitalize">{(row.getValue("gender") as string) ?? "—"}</div>,
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const user = row.original;
      return (
        <div className="flex items-center gap-2">
          <ViewUserDialog user={user}>
            <Button variant="ghost" size="icon" aria-label="View user">
              <Eye className="h-4 w-4 text-blue-500" />
            </Button>
          </ViewUserDialog>

          <UserForm user={user}>
            <Button variant="ghost" size="icon" aria-label="Edit user">
              <Pencil className="h-4 w-4 text-green-500" />
            </Button>
          </UserForm>

          <DeleteUserDialog user={user}>
            <Button variant="ghost" size="icon" aria-label="Delete user">
              <Trash2 className="h-4 w-4 text-red-500" />
            </Button>
          </DeleteUserDialog>
        </div>
      );
    },
  },
];