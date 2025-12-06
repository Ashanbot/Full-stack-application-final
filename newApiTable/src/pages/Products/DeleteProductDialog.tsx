import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useDeleteProduct } from "@/hooks/useProducts"
import { type Product } from "@/services/productApi"

interface DeleteProductDialogProps {
  product: Product
  children: React.ReactNode
}

export function DeleteProductDialog({ product, children }: DeleteProductDialogProps) {
  const [open, setOpen] = useState(false)
  const deleteProductMutation = useDeleteProduct()

  const handleDelete = () => {
    if (product._id) {
      deleteProductMutation.mutate(product._id, {
        onSuccess: () => setOpen(false)
      })
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete Product</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete "{product.name}"? This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={handleDelete} disabled={deleteProductMutation.isPending}>
            {deleteProductMutation.isPending ? "Deleting..." : "Delete"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}