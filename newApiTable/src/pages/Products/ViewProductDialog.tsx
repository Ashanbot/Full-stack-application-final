import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { type Product } from "@/services/productApi"

interface ViewProductDialogProps {
  product: Product
  children: React.ReactNode
}

export function ViewProductDialog({ product, children }: ViewProductDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Product Details</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          {product.image && (
            <div>
              <strong>Image:</strong>
              <div className="mt-2">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="h-32 w-32 object-cover rounded-lg cursor-pointer"
                  onClick={() => window.open(product.image, '_blank')}
                />
              </div>
            </div>
          )}
          <div>
            <strong>Name:</strong> {product.name}
          </div>
          <div>
            <strong>Category:</strong> {product.category || "—"}
          </div>
          <div>
            <strong>Price:</strong> ${product.price}
          </div>
          <div>
            <strong>Stock:</strong> {product.stock || 0}
          </div>
          <div>
            <strong>Size:</strong> {product.size || "—"}
          </div>
          <div>
            <strong>Description:</strong> {product.description || "—"}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}