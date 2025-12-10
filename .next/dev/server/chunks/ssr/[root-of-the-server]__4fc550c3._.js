module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/app/stock/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {

// 'use client'
// import { useEffect, useState } from 'react'
// import { useAuthState } from 'react-firebase-hooks/auth'
// import { auth } from '@/lib/firebase'
// import { getProducts, updateProduct, Product } from '@/lib/firebase-service'
// import { Button } from '@/components/ui/button'
// import { Input } from '@/components/ui/input'
// import { Card, CardContent } from '@/components/ui/card'
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
// import { Sidebar } from '@/components/sidebar'
// import { Plus, Minus } from 'lucide-react'
// import { useToast } from '@/hooks/use-toast'
// export default function StockPage() {
//   const [user] = useAuthState(auth)
//   const { toast } = useToast()
//   const [products, setProducts] = useState<Product[]>([])
//   const [loading, setLoading] = useState(true)
//   const [open, setOpen] = useState(false)
//   const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
//   const [quantity, setQuantity] = useState('0')
//   const [action, setAction] = useState<'add' | 'subtract'>('add')
//   useEffect(() => {
//     const fetchProducts = async () => {
//       if (!user) return
//       try {
//         const data = await getProducts(user.uid)
//         setProducts(data)
//       } catch (error) {
//         console.error('[v0] Error fetching products:', error)
//         toast({ title: 'Error', description: 'Failed to load products', variant: 'destructive' })
//       } finally {
//         setLoading(false)
//       }
//     }
//     fetchProducts()
//   }, [user, toast])
//   const handleStockUpdate = async () => {
//     if (!user || !selectedProduct || !quantity) return
//     try {
//       const currentQty = selectedProduct.quantity || 0
//       const qtyChange = Number(quantity)
//       const newQuantity = action === 'add' ? currentQty + qtyChange : currentQty - qtyChange
//       if (newQuantity < 0) {
//         toast({ title: 'Error', description: 'Stock cannot be negative', variant: 'destructive' })
//         return
//       }
//       await updateProduct(user.uid, selectedProduct.id!, {
//         ...selectedProduct,
//         quantity: newQuantity
//       })
//       setProducts(products.map(p => 
//         p.id === selectedProduct.id ? { ...p, quantity: newQuantity } : p
//       ))
//       toast({ 
//         title: 'Success', 
//         description: `Stock ${action === 'add' ? 'added' : 'removed'} successfully` 
//       })
//       setOpen(false)
//       setQuantity('0')
//       setSelectedProduct(null)
//     } catch (error) {
//       console.error('[v0] Error updating stock:', error)
//       toast({ title: 'Error', description: 'Failed to update stock', variant: 'destructive' })
//     }
//   }
//   const openDialog = (product: Product, action: 'add' | 'subtract') => {
//     setSelectedProduct(product)
//     setAction(action)
//     setQuantity('0')
//     setOpen(true)
//   }
//   return (
//     <div className="flex h-screen bg-white">
//       <Sidebar />
//       <main className="flex-1 md:ml-64 overflow-auto pt-16 md:pt-0 min-h-screen">
//         <div className="p-4 md:p-8 max-w-7xl mx-auto">
//           <div className="mb-8">
//             <h1 className="text-2xl md:text-4xl font-bold text-black mb-2">Stock Management</h1>
//             <p className="text-gray-600 text-sm md:text-base">Add or remove inventory from your products</p>
//           </div>
//           {loading ? (
//             <div className="flex justify-center items-center h-64">
//               <div className="text-gray-600">Loading stock data...</div>
//             </div>
//           ) : products.length === 0 ? (
//             <Card className="bg-gray-50 border-gray-200">
//               <CardContent className="pt-12 text-center">
//                 <p className="text-gray-600">No products found. Create products first.</p>
//               </CardContent>
//             </Card>
//           ) : (
//             <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
//               <Table>
//                 <TableHeader className="bg-gray-100 border-b border-gray-200">
//                   <TableRow>
//                     <TableHead className="text-black font-semibold">Product Name</TableHead>
//                     <TableHead className="text-black font-semibold hidden sm:table-cell">Barcode</TableHead>
//                     <TableHead className="text-black font-semibold">Current Stock</TableHead>
//                     <TableHead className="text-black font-semibold hidden md:table-cell">Stock Value</TableHead>
//                     <TableHead className="text-black font-semibold">Actions</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {products.map((product) => {
//                     const stockValue = (product.buyPrice || 0) * product.quantity
//                     return (
//                       <TableRow key={product.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
//                         <TableCell className="text-black font-medium">{product.name}</TableCell>
//                         <TableCell className="text-gray-600 font-mono hidden sm:table-cell text-xs">{product.barcode}</TableCell>
//                         <TableCell>
//                           <span className={`px-2 py-1 rounded text-xs font-semibold ${
//                             product.quantity > 10 ? 'bg-green-100 text-green-700' :
//                             product.quantity > 0 ? 'bg-yellow-100 text-yellow-700' :
//                             'bg-red-100 text-red-700'
//                           }`}>
//                             {product.quantity}
//                           </span>
//                         </TableCell>
//                         <TableCell className="text-black hidden md:table-cell text-sm">PKR {stockValue.toLocaleString()}</TableCell>
//                         <TableCell>
//                           <div className="flex gap-1 md:gap-2">
//                             <Dialog open={open && selectedProduct?.id === product.id && action === 'add'} onOpenChange={setOpen}>
//                               <DialogTrigger asChild>
//                                 <Button 
//                                   size="sm" 
//                                   onClick={() => openDialog(product, 'add')}
//                                   className="bg-green-100 hover:bg-green-200 border-0 text-green-700 p-1 h-8 w-8 md:w-auto md:px-3"
//                                 >
//                                   <Plus className="w-4 h-4" />
//                                   <span className="hidden md:inline ml-1">Add</span>
//                                 </Button>
//                               </DialogTrigger>
//                               {selectedProduct?.id === product.id && (
//                                 <DialogContent className="bg-white border-gray-300 text-black w-full md:max-w-md">
//                                   <DialogHeader>
//                                     <DialogTitle>Add Stock - {product.name}</DialogTitle>
//                                   </DialogHeader>
//                                   <div className="space-y-4">
//                                     <div>
//                                       <label className="text-sm text-gray-700 mb-2 block">Quantity</label>
//                                       <Input 
//                                         type="number" 
//                                         placeholder="0"
//                                         value={quantity}
//                                         onChange={(e) => setQuantity(e.target.value)}
//                                         className="bg-white border-gray-300 text-black placeholder-gray-400"
//                                         min="0"
//                                       />
//                                     </div>
//                                     <Button 
//                                       onClick={handleStockUpdate}
//                                       className="w-full bg-black hover:bg-gray-900 text-white border-0"
//                                     >
//                                       Add Stock
//                                     </Button>
//                                   </div>
//                                 </DialogContent>
//                               )}
//                             </Dialog>
//                             <Dialog open={open && selectedProduct?.id === product.id && action === 'subtract'} onOpenChange={setOpen}>
//                               <DialogTrigger asChild>
//                                 <Button 
//                                   size="sm" 
//                                   onClick={() => openDialog(product, 'subtract')}
//                                   className="bg-red-100 hover:bg-red-200 border-0 text-red-700 p-1 h-8 w-8 md:w-auto md:px-3"
//                                 >
//                                   <Minus className="w-4 h-4" />
//                                   <span className="hidden md:inline ml-1">Remove</span>
//                                 </Button>
//                               </DialogTrigger>
//                               {selectedProduct?.id === product.id && action === 'subtract' && (
//                                 <DialogContent className="bg-white border-gray-300 text-black w-full md:max-w-md">
//                                   <DialogHeader>
//                                     <DialogTitle>Remove Stock - {product.name}</DialogTitle>
//                                   </DialogHeader>
//                                   <div className="space-y-4">
//                                     <div>
//                                       <label className="text-sm text-gray-700 mb-2 block">Quantity</label>
//                                       <Input 
//                                         type="number" 
//                                         placeholder="0"
//                                         value={quantity}
//                                         onChange={(e) => setQuantity(e.target.value)}
//                                         className="bg-white border-gray-300 text-black placeholder-gray-400"
//                                         min="0"
//                                       />
//                                     </div>
//                                     <Button 
//                                       onClick={handleStockUpdate}
//                                       className="w-full bg-red-600 hover:bg-red-700 text-white border-0"
//                                     >
//                                       Remove Stock
//                                     </Button>
//                                   </div>
//                                 </DialogContent>
//                               )}
//                             </Dialog>
//                           </div>
//                         </TableCell>
//                       </TableRow>
//                     )
//                   })}
//                 </TableBody>
//               </Table>
//             </div>
//           )}
//         </div>
//       </main>
//     </div>
//   )
// }
}),
"[project]/app/stock/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/stock/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__4fc550c3._.js.map