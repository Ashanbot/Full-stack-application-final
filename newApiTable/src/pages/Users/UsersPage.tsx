"use client";

import * as React from "react";
import { useUsers } from "@/hooks/useUsers";
import { DataTable } from "@/components/DataTable/DataTable";
import { userColumns } from "./columns";
import { UserForm } from "./UserForm";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export function UsersPage() {
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);
  const { data, isLoading } = useUsers(page, pageSize);
  const users = data?.users || [];
  const pagination = data || { page: 1, pageSize: 10, total: 0, totalPages: 0 };

  if (isLoading) {
    return <div className="flex justify-center p-8">Loading users...</div>;
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between p-6 border-b">
        <div>
          <h1 className="text-2xl font-bold">Users Management</h1>
          <p className="text-muted-foreground">Manage your users here</p>
        </div>
        <UserForm>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add User
          </Button>
        </UserForm>
      </div>

      <div className="flex-1 overflow-auto p-6">
        <DataTable
          columns={userColumns}
          data={users}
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
          filterColumn="email"
          filterPlaceholder="Filter by email..."
        />
      </div>
    </div>
  );
}