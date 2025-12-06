"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { type User } from "@/services/userApi";

type Props = {
  user: User;
  children?: React.ReactNode;
};

export function ViewUserDialog({ user, children }: Props) {
  const [open, setOpen] = React.useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[520px]">
        <DialogHeader>
          <DialogTitle>User Details</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {user.image && (
            <div className="flex justify-center">
              <img 
                src={user.image} 
                alt={user.firstName || 'User'}
                className="h-32 w-32 object-cover rounded-full cursor-pointer"
                onClick={() => window.open(user.image, '_blank')}
              />
            </div>
          )}
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <p><span className="font-medium">First name:</span> {user.firstName || "—"}</p>
            <p><span className="font-medium">Last name:</span> {user.lastName || "—"}</p>
            <p className="sm:col-span-2"><span className="font-medium">Email:</span> {user.email}</p>
            <p><span className="font-medium">Birthday:</span> {user.birthDate || "—"}</p>
            <p><span className="font-medium">Gender:</span> {user.gender || "—"}</p>
          </div>
        </div>

        <DialogFooter>
          <Button onClick={() => setOpen(false)}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}