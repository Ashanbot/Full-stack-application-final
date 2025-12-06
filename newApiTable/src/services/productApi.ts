const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000"

export interface Product {
  _id?: string
  name: string
  description?: string
  category?: string
  price: number
  image?: string
  stock?: number
  size?: string
  createdAt?: string
  updatedAt?: string
}

export const productApi = {
  getAll: async (page = 1, limit = 10): Promise<{
    products: Product[]
    total: number
    page: number
    pageSize: number
    totalPages: number
  }> => {
    try {
      console.log('🚀 Fetching products from:', `${API_URL}/products?page=${page}&limit=${limit}`)
      const res = await fetch(`${API_URL}/products?page=${page}&limit=${limit}`)
      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.error || 'Failed to fetch products')
      }
      const data = await res.json()
      console.log('📦 Received products:', data)
      return data
    } catch (error) {
      console.error('Get all products error:', error)
      throw error
    }
  },

  create: async (productData: FormData | Omit<Product, '_id' | 'createdAt' | 'updatedAt'>): Promise<Product> => {
    try {
      const isFormData = productData instanceof FormData
      const res = await fetch(`${API_URL}/products`, {
        method: "POST",
        headers: isFormData ? {} : { "Content-Type": "application/json" },
        body: isFormData ? productData : JSON.stringify(productData)
      })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.error || 'Failed to create product')
      }
      return data
    } catch (error) {
      console.error('Create product error:', error)
      throw error
    }
  },

  update: async (id: string, productData: FormData | Partial<Omit<Product, '_id' | 'createdAt' | 'updatedAt'>>): Promise<Product> => {
    try {
      const isFormData = productData instanceof FormData
      const res = await fetch(`${API_URL}/products/${id}`, {
        method: "PUT",
        headers: isFormData ? {} : { "Content-Type": "application/json" },
        body: isFormData ? productData : JSON.stringify(productData)
      })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.error || 'Failed to update product')
      }
      return data
    } catch (error) {
      console.error('Update product error:', error)
      throw error
    }
  },

  delete: async (id: string): Promise<{ message: string }> => {
    try {
      const res = await fetch(`${API_URL}/products/${id}`, { method: "DELETE" })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.error || 'Failed to delete product')
      }
      return data
    } catch (error) {
      console.error('Delete product error:', error)
      throw error
    }
  },

  getById: async (id: string): Promise<Product> => {
    try {
      const res = await fetch(`${API_URL}/products/${id}`)
      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.error || 'Failed to fetch product')
      }
      return res.json()
    } catch (error) {
      console.error('Get product by ID error:', error)
      throw error
    }
  }
}