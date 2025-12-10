import { 
  ref, 
  push, 
  update, 
  remove, 
  get,
} from 'firebase/database'
import { rtdb } from './firebase'

export interface Product {
  id?: string
  name: string
  barcode?: string
  serialNumber?: string
  price?: number
  sellPrice?: number
  buyPrice?: number
  quantity: number
  userId: string
  userEmail?: string
  createdAt?: number
}

export interface Invoice {
  id?: string
  invoiceNumber: string
  items: InvoiceItem[]
  totalAmount: number
  discountPercent?: number
  status: 'draft' | 'sent' | 'paid' | "done"
  userId: string
  userEmail?: string
  customerId?: string
  customerName?: string
  createdAt?: number
  remainingAmount?: number 
    paidAmount: number;  
}

export interface InvoiceItem {
  productId: string
  productName: string
  quantity: number
  price: number
  total: number
}

export interface StoreProfile {
  userId: string
  storeName: string
  phone?: string
  email: string
  createdAt?: number
  updatedAt?: number
  totalInventoryValue?: number  // <-- add this
   totalBuyValue?: number
  totalSellValue?: number
}


export interface Customer {
  id?: string
  userId: string
  name: string
  phone?: string
  location?: string
  area?: string
  zipCode?: string
  createdAt?: number
}

// Store Profile
export const getStoreProfile = async (userId: string): Promise<StoreProfile | null> => {
  try {
    const profileRef = ref(rtdb, `storeProfiles/${userId}`)
    const snapshot = await get(profileRef)
    
    if (snapshot.exists()) {
      return snapshot.val() as StoreProfile
    }
    return null
  } catch (error) {
    console.error('[v0] Error getting store profile:', error)
    throw error
  }
}

export const updateStoreProfile = async (userId: string, profile: Partial<StoreProfile>) => {
  try {
    const profileRef = ref(rtdb, `storeProfiles/${userId}`)
    await update(profileRef, {
      ...profile,
      userId,
      updatedAt: Date.now()
    })
    console.log('[v0] Store profile updated')
  } catch (error) {
    console.error('[v0] Error updating store profile:', error)
    throw error
  }
}

// Customers
export const addCustomer = async (customer: Customer) => {
  try {
    const customersRef = ref(rtdb, `customers/${customer.userId}`)
    const newCustomerRef = push(customersRef)
    
    await update(newCustomerRef, {
      name: customer.name,
      phone: customer.phone || '',
      location: customer.location || '',
      area: customer.area || '',
      zipCode: customer.zipCode || '',
      userId: customer.userId,
      createdAt: Date.now()
    })
    
    console.log('[v0] Customer added:', newCustomerRef.key)
    return { id: newCustomerRef.key, ...customer }
  } catch (error) {
    console.error('[v0] Error adding customer:', error)
    throw error
  }
}

export const getCustomers = async (userId: string): Promise<Customer[]> => {
  try {
    const customersRef = ref(rtdb, `customers/${userId}`)
    const snapshot = await get(customersRef)
    
    const customers: Customer[] = []
    if (snapshot.exists()) {
      const data = snapshot.val()
      Object.keys(data).forEach(key => {
        customers.push({
          id: key,
          ...data[key]
        })
      })
    }
    
    console.log('[v0] Fetched customers:', customers.length)
    return customers
  } catch (error) {
    console.error('[v0] Error getting customers:', error)
    throw error
  }
}

export const updateCustomer = async (userId: string, customerId: string, customer: Partial<Customer>) => {
  try {
    const customerRef = ref(rtdb, `customers/${userId}/${customerId}`)
    await update(customerRef, customer)
    console.log('[v0] Customer updated:', customerId)
  } catch (error) {
    console.error('[v0] Error updating customer:', error)
    throw error
  }
}

export const deleteCustomer = async (userId: string, customerId: string) => {
  try {
    await remove(ref(rtdb, `customers/${userId}/${customerId}`))
    console.log('[v0] Customer deleted:', customerId)
  } catch (error) {
    console.error('[v0] Error deleting customer:', error)
    throw error
  }
}

// Products
// export const addProduct = async (product: Product, userEmail?: string) => {
//   try {
//     if (!product.name || !product.barcode) {
//       throw new Error('Invalid product data')
//     }

//     const productsRef = ref(rtdb, `products/${product.userId}`)
//     const newProductRef = push(productsRef)
    
//     await update(newProductRef, {
//       name: product.name,
//       barcode: product.barcode,
//       serialNumber: product.serialNumber || '',
//       sellPrice: Number(product.sellPrice || 0),
//       buyPrice: Number(product.buyPrice || 0),
//       quantity: Number(product.quantity || 0),
//       userId: product.userId,
//       userEmail: userEmail || 'unknown',
//       createdAt: Date.now()
//     })
    
//     console.log('[v0] Product added with ID:', newProductRef.key)
//     return { id: newProductRef.key, ...product }
//   } catch (error) {
//     console.error('[v0] Error adding product:', error)
//     throw error
//   }
// }


export const addProduct = async (product: Product, userEmail?: string) => {
  try {
    if (!product.name) {
      throw new Error('Product name is required')
    }

    const productsRef = ref(rtdb, `products/${product.userId}`)
    const newProductRef = push(productsRef)
    
    await update(newProductRef, {
      name: product.name,
      barcode: product.barcode || '', // Allow empty barcode
      serialNumber: product.serialNumber || '',
      sellPrice: Number(product.sellPrice || 0),
      buyPrice: Number(product.buyPrice || 0),
      quantity: Number(product.quantity || 0),
      userId: product.userId,
      userEmail: userEmail || 'unknown',
      createdAt: Date.now()
    })
    
    console.log('[v0] Product added with ID:', newProductRef.key)
    return { id: newProductRef.key, ...product }
  } catch (error) {
    console.error('[v0] Error adding product:', error)
    throw error
  }
}




export const getProducts = async (userId: string) => {
  try {
    const productsRef = ref(rtdb, `products/${userId}`)
    const snapshot = await get(productsRef)
    
    const products: Product[] = []
    if (snapshot.exists()) {
      const data = snapshot.val()
      Object.keys(data).forEach(key => {
        products.push({
          id: key,
          ...data[key]
        })
      })
    }
    
    console.log('[v0] Fetched products:', products.length)
    return products
  } catch (error) {
    console.error('[v0] Error getting products:', error)
    throw error
  }
}

export const updateProduct = async (userId: string, productId: string, product: Partial<Product>) => {
  try {
    const productRef = ref(rtdb, `products/${userId}/${productId}`)
    await update(productRef, {
      ...product,
      updatedAt: Date.now()
    })
    console.log('[v0] Product updated:', productId)
  } catch (error) {
    console.error('[v0] Error updating product:', error)
    throw error
  }
}

export const deleteProduct = async (userId: string, productId: string) => {
  try {
    await remove(ref(rtdb, `products/${userId}/${productId}`))
    console.log('[v0] Product deleted:', productId)
  } catch (error) {
    console.error('[v0] Error deleting product:', error)
    throw error
  }
}

// Invoices
export const createInvoice = async (invoice: Invoice, userEmail?: string) => {
  try {
    const invoicesRef = ref(rtdb, `invoices/${invoice.userId}`)
    const newInvoiceRef = push(invoicesRef)
    
    await update(newInvoiceRef, {
      invoiceNumber: invoice.invoiceNumber,
      items: invoice.items,
      totalAmount: invoice.totalAmount,
      discountPercent: invoice.discountPercent || 0,
      status: invoice.status,
      userId: invoice.userId,
      userEmail: userEmail || 'unknown',
      customerId: invoice.customerId || '',
      customerName: invoice.customerName || '',
      createdAt: Date.now()
    })
    
    for (const item of invoice.items) {
      try {
        const productRef = ref(rtdb, `products/${invoice.userId}/${item.productId}`)
        const productSnap = await get(productRef)
        
        if (productSnap.exists()) {
          const currentProduct = productSnap.val() as Product
          const newQuantity = currentProduct.quantity - item.quantity
          
          await update(productRef, {
            quantity: Math.max(0, newQuantity)
          })
          console.log('[v0] Updated stock for product:', item.productId, 'New quantity:', newQuantity)
        }
      } catch (err) {
        console.error('[v0] Error updating product stock:', err)
      }
    }
    
    console.log('[v0] Invoice created:', newInvoiceRef.key)
    return { id: newInvoiceRef.key, ...invoice }
  } catch (error) {
    console.error('[v0] Error creating invoice:', error)
    throw error
  }
}

export const getInvoices = async (userId: string) => {
  try {
    const invoicesRef = ref(rtdb, `invoices/${userId}`)
    const snapshot = await get(invoicesRef)
    
    const invoices: Invoice[] = []
    if (snapshot.exists()) {
      const data = snapshot.val()
      Object.keys(data).forEach(key => {
        invoices.push({
          id: key,
          ...data[key]
        })
      })
    }
    
    console.log('[v0] Fetched invoices:', invoices.length)
    return invoices
  } catch (error) {
    console.error('[v0] Error getting invoices:', error)
    throw error
  }
}

export const updateInvoice = async (userId: string, invoiceId: string, invoice: Partial<Invoice>) => {
  try {
    const invoiceRef = ref(rtdb, `invoices/${userId}/${invoiceId}`)
    await update(invoiceRef, invoice)
    console.log('[v0] Invoice updated:', invoiceId)
  } catch (error) {
    console.error('[v0] Error updating invoice:', error)
    throw error
  }
}

export const deleteInvoice = async (userId: string, invoiceId: string) => {
  try {
    await remove(ref(rtdb, `invoices/${userId}/${invoiceId}`))
    console.log('[v0] Invoice deleted:', invoiceId)
  } catch (error) {
    console.error('[v0] Error deleting invoice:', error)
    throw error
  }
}
