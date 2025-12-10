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

//correct code without react toast

// "use client";

// import { useEffect, useState } from "react";
// import { useAuthState } from "react-firebase-hooks/auth";
// import { auth } from "@/lib/firebase";
// import {
//   getProducts,
//   updateProduct,
//   updateStoreProfile,
//   Product,
// } from "@/lib/firebase-service";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Card, CardContent } from "@/components/ui/card";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Sidebar } from "@/components/sidebar";
// import { Plus, Minus } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";

// export default function StockPage() {
//   const [user] = useAuthState(auth);
//   const { toast } = useToast();
//   const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [open, setOpen] = useState(false);
//   const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
//   const [quantity, setQuantity] = useState("0");
//   const [action, setAction] = useState<"add" | "subtract">("add");
//   const [totalInventoryValue, setTotalInventoryValue] = useState<number>(0);

//   // Detect mobile + handle keyboard open/close
//   const [isMobile, setIsMobile] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   // Detect mobile + handle keyboard (mobile browsers)
//   useEffect(() => {
//     const checkMobile = () => {
//       setIsMobile(window.innerWidth < 768); // mobile breakpoint
//     };

//     checkMobile();
//     window.addEventListener("resize", checkMobile);

//     // Detect keyboard open/close on mobile
//     const handleResize = () => {
//       if (window.innerHeight < 500) {
//         // Keyboard open
//         document.body.style.overflow = "hidden";
//       } else {
//         // Keyboard closed
//         document.body.style.overflow = "auto";
//       }
//     };

//     window.addEventListener("resize", handleResize);

//     return () => {
//       window.removeEventListener("resize", checkMobile);
//       window.removeEventListener("resize", handleResize);
//       document.body.style.overflow = "auto";
//     };
//   }, []);

//   useEffect(() => {
//     const fetchProducts = async () => {
//       if (!user) return;
//       try {
//         const data = await getProducts(user.uid);
//         setProducts(data || []);

//         // calculate and set total inventory value on load
//         const total = calculateTotalInventoryValueFromList(data || []);
//         setTotalInventoryValue(total);

//         // save to DB (storeProfiles)
//         try {
//           await updateStoreProfile(user.uid, { totalInventoryValue: total });
//           console.log("[v0] Total inventory value saved to database:", total);
//         } catch (err) {
//           console.error(
//             "[v0] Failed to update totalInventoryValue on load:",
//             err
//           );
//         }
//       } catch (error) {
//         console.error("[v0] Error fetching products:", error);
//         toast({
//           title: "Error",
//           description: "Failed to load products",
//           variant: "destructive",
//         });
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, [user, toast]);

//   // Helper: safe number conversion
//   const safeNumber = (val: any) => {
//     if (val === null || val === undefined) return 0;
//     const n = Number(val);
//     return Number.isFinite(n) ? n : 0;
//   };

//   // Calculate total inventory value from products list
//   const calculateTotalInventoryValueFromList = (productsList: Product[]) => {
//     return productsList.reduce((sum, p) => {
//       const buy = safeNumber(p.buyPrice);
//       const qty = safeNumber(p.quantity);
//       return sum + buy * qty;
//     }, 0);
//   };

//   // Called after any update to products to recalc and save
//   const recalcAndSaveTotal = async (updatedProducts: Product[]) => {
//     const total = calculateTotalInventoryValueFromList(updatedProducts);
//     setTotalInventoryValue(total);

//     if (!user) return;

//     try {
//       await updateStoreProfile(user.uid, { totalInventoryValue: total });
//       console.log("[v0] Total inventory value updated in database:", total);
//     } catch (err) {
//       console.error("[v0] Error saving totalInventoryValue:", err);
//       toast({
//         title: "Warning",
//         description: "Could not save total inventory value to database",
//         variant: "destructive",
//       });
//     }
//   };

//   const handleStockUpdate = async () => {
//     if (!user || !selectedProduct || quantity === "" || quantity === "0") {
//       toast({
//         title: "Error",
//         description: "Please enter a valid quantity",
//         variant: "destructive",
//       });
//       return;
//     }

//     try {
//       const currentQty = safeNumber(selectedProduct.quantity);
//       const qtyChange = safeNumber(quantity);

//       if (qtyChange <= 0) {
//         toast({
//           title: "Error",
//           description: "Quantity must be greater than 0",
//           variant: "destructive",
//         });
//         return;
//       }

//       const newQuantity =
//         action === "add" ? currentQty + qtyChange : currentQty - qtyChange;

//       if (newQuantity < 0) {
//         toast({
//           title: "Error",
//           description: "Stock cannot be negative",
//           variant: "destructive",
//         });
//         return;
//       }

//       // Prepare updated product object
//       const updatedProduct: Product = {
//         ...selectedProduct,
//         quantity: newQuantity,
//         buyPrice: safeNumber(selectedProduct.buyPrice),
//         sellPrice: safeNumber(selectedProduct.sellPrice),
//         price: safeNumber(selectedProduct.price),
//       };

//       // Update product in Firebase
//       await updateProduct(user.uid, selectedProduct.id!, updatedProduct);

//       // Update local state
//       const updatedProducts = products.map((p) =>
//         p.id === selectedProduct.id ? updatedProduct : p
//       );
//       setProducts(updatedProducts);

//       // Recalculate and save total inventory value
//       await recalcAndSaveTotal(updatedProducts);

//       toast({
//         title: "Success",
//         description: `Stock ${
//           action === "add" ? "added" : "removed"
//         } successfully. New quantity: ${newQuantity}`,
//       });

//       setOpen(false);
//       setQuantity("0");
//       setSelectedProduct(null);
//     } catch (error) {
//       console.error("[v0] Error updating stock:", error);
//       toast({
//         title: "Error",
//         description: "Failed to update stock",
//         variant: "destructive",
//       });
//     }
//   };

//   const openDialog = (product: Product, actionType: "add" | "subtract") => {
//     setSelectedProduct(product);
//     setAction(actionType);
//     setQuantity("0");
//     setOpen(true);
//   };

//   const closeDialog = () => {
//     setOpen(false);
//     setSelectedProduct(null);
//     setQuantity("0");
//   };

//   return (
//     <div className="flex h-screen bg-white">
//       <Sidebar />
//       <main className="flex-1 md:ml-64 overflow-auto pt-16 md:pt-0 min-h-screen">
//         <div className="p-4 md:p-8 max-w-7xl mx-auto">
//           <div className="mb-8">
//             <h1 className="text-2xl md:text-4xl font-bold text-black mb-2">
//               Stock Management
//             </h1>
//             <p className="text-gray-600 text-sm md:text-base">
//               Add or remove inventory from your products
//             </p>
//           </div>

//           {loading ? (
//             <div className="flex justify-center items-center h-64">
//               <div className="text-gray-600">Loading stock data...</div>
//             </div>
//           ) : products.length === 0 ? (
//             <Card className="bg-gray-50 border-gray-200">
//               <CardContent className="pt-12 text-center">
//                 <p className="text-gray-600">
//                   No products found. Create products first.
//                 </p>
//               </CardContent>
//             </Card>
//           ) : (
//             <>
//               <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
//                 <Table>
//                   <TableHeader className="bg-gray-100 border-b border-gray-200">
//                     <TableRow>
//                       <TableHead className="text-black font-semibold">
//                         Product Name
//                       </TableHead>
//                       <TableHead className="text-black font-semibold hidden sm:table-cell">
//                         Barcode
//                       </TableHead>
//                       <TableHead className="text-black font-semibold">
//                         Current Stock
//                       </TableHead>
//                       <TableHead className="text-black font-semibold hidden md:table-cell">
//                         Stock Value
//                       </TableHead>
//                       <TableHead className="text-black font-semibold">
//                         Actions
//                       </TableHead>
//                     </TableRow>
//                   </TableHeader>
//                   <TableBody>
//                     {products.map((product) => {
//                       const buy = safeNumber(product.buyPrice);
//                       const qty = safeNumber(product.quantity);
//                       const stockValue = buy * qty;

//                       return (
//                         <TableRow
//                           key={product.id}
//                           className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
//                         >
//                           <TableCell className="text-black font-medium">
//                             {product.name}
//                           </TableCell>
//                           <TableCell className="text-gray-600 font-mono hidden sm:table-cell text-xs">
//                             {product.barcode}
//                           </TableCell>
//                           <TableCell>
//                             <span
//                               className={`px-2 py-1 rounded text-xs font-semibold ${
//                                 qty > 10
//                                   ? "bg-green-100 text-green-700"
//                                   : qty > 0
//                                   ? "bg-yellow-100 text-yellow-700"
//                                   : "bg-red-100 text-red-700"
//                               }`}
//                             >
//                               {qty}
//                             </span>
//                           </TableCell>
//                           <TableCell className="text-black hidden md:table-cell text-sm">
//                             PKR {stockValue.toLocaleString()}
//                           </TableCell>
//                           <TableCell>
//                             <div className="flex gap-1 md:gap-2">
//                               <Button
//                                 size="sm"
//                                 onClick={() => openDialog(product, "add")}
//                                 className="bg-green-100 hover:bg-green-200 border-0 text-green-700 p-1 h-8 w-8 md:w-auto md:px-3"
//                               >
//                                 <Plus className="w-4 h-4" />
//                                 <span className="hidden md:inline ml-1">
//                                   Add
//                                 </span>
//                               </Button>

//                               <Button
//                                 size="sm"
//                                 onClick={() => openDialog(product, "subtract")}
//                                 className="bg-red-100 hover:bg-red-200 border-0 text-red-700 p-1 h-8 w-8 md:w-auto md:px-3"
//                               >
//                                 <Minus className="w-4 h-4" />
//                                 <span className="hidden md:inline ml-1">
//                                   Remove
//                                 </span>
//                               </Button>
//                             </div>
//                           </TableCell>
//                         </TableRow>
//                       );
//                     })}
//                   </TableBody>
//                 </Table>
//               </div>

//               {/* Total Inventory Value */}
//               <Card className="mt-6 bg-gray-50 border-gray-200">
//                 <CardContent className="flex justify-between items-center">
//                   <span className="text-black font-semibold">
//                     Total Inventory Value:
//                   </span>
//                   <span className="text-green-700 font-bold text-lg">
//                     PKR {safeNumber(totalInventoryValue).toLocaleString()}
//                   </span>
//                 </CardContent>
//               </Card>
//             </>
//           )}

//           {/* Single Dialog for both Add and Remove */}
//           <Dialog open={open} onOpenChange={closeDialog}>
//             <DialogContent
//               className={`bg-white border-gray-300 text-black w-full md:max-w-md
//   ${
//     isMobile
//       ? "fixed top-28 left-1/2 -translate-x-1/2 max-h-[85vh] overflow-y-auto rounded-xl shadow-lg"
//       : ""
//   }`}
//             >
//               <DialogHeader>
//                 <DialogTitle>
//                   {action === "add" ? "Add Stock" : "Remove Stock"} -{" "}
//                   {selectedProduct?.name}
//                 </DialogTitle>
//               </DialogHeader>
//               <div className="space-y-4">
//                 <div>
//                   <label className="text-sm text-gray-700 mb-2 block">
//                     Quantity
//                   </label>
//                   <Input
//                     type="number"
//                     placeholder="0"
//                     value={quantity}
//                     onChange={(e) => setQuantity(e.target.value)}
//                     className="bg-white border-gray-300 text-black placeholder-gray-400"
//                     min="1"
//                   />
//                   <p className="text-xs text-gray-500 mt-1">
//                     Current stock: {safeNumber(selectedProduct?.quantity)}
//                   </p>
//                 </div>
//                 <Button
//                   onClick={handleStockUpdate}
//                   className={`w-full text-white border-0 ${
//                     action === "add"
//                       ? "bg-black hover:bg-gray-900"
//                       : "bg-red-600 hover:bg-red-700"
//                   }`}
//                 >
//                   {action === "add" ? "Add Stock" : "Remove Stock"}
//                 </Button>
//               </div>
//             </DialogContent>
//           </Dialog>
//         </div>
//       </main>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "@/lib/firebase";
import {
  getProducts,
  updateProduct,
  updateStoreProfile,
  Product,
} from "@/lib/firebase-service";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Sidebar } from "@/components/sidebar";
import { Plus, Minus } from "lucide-react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function StockPage() {
  const [user] = useAuthState(auth);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState("0");
  const [action, setAction] = useState<"add" | "subtract">("add");
  const [totalInventoryValue, setTotalInventoryValue] = useState<number>(0);

  // Detect mobile + handle keyboard open/close
  const [isMobile, setIsMobile] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Detect mobile + handle keyboard (mobile browsers)
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768); // mobile breakpoint
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    // Detect keyboard open/close on mobile
    const handleResize = () => {
      if (window.innerHeight < 500) {
        // Keyboard open
        document.body.style.overflow = "hidden";
      } else {
        // Keyboard closed
        document.body.style.overflow = "auto";
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("resize", handleResize);
      document.body.style.overflow = "auto";
    };
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      if (!user) return;
      try {
        const data = await getProducts(user.uid);
        setProducts(data || []);

        // calculate and set total inventory value on load
        const total = calculateTotalInventoryValueFromList(data || []);
        setTotalInventoryValue(total);

        // save to DB (storeProfiles)
        try {
          await updateStoreProfile(user.uid, { totalInventoryValue: total });
          console.log("[v0] Total inventory value saved to database:", total);
        } catch (err) {
          console.error(
            "[v0] Failed to update totalInventoryValue on load:",
            err
          );
        }
      } catch (error) {
        console.error("[v0] Error fetching products:", error);
        toast.error("Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [user]);

  // Helper: safe number conversion
  const safeNumber = (val: any) => {
    if (val === null || val === undefined) return 0;
    const n = Number(val);
    return Number.isFinite(n) ? n : 0;
  };

  // Calculate total inventory value from products list
  const calculateTotalInventoryValueFromList = (productsList: Product[]) => {
    return productsList.reduce((sum, p) => {
      const buy = safeNumber(p.buyPrice);
      const qty = safeNumber(p.quantity);
      return sum + buy * qty;
    }, 0);
  };

  // Called after any update to products to recalc and save
  const recalcAndSaveTotal = async (updatedProducts: Product[]) => {
    const total = calculateTotalInventoryValueFromList(updatedProducts);
    setTotalInventoryValue(total);

    if (!user) return;

    try {
      await updateStoreProfile(user.uid, { totalInventoryValue: total });
      console.log("[v0] Total inventory value updated in database:", total);
    } catch (err) {
      console.error("[v0] Error saving totalInventoryValue:", err);
      toast.warning("Could not save total inventory value to database");
    }
  };

  const handleStockUpdate = async () => {
    if (!user || !selectedProduct || quantity === "" || quantity === "0") {
      toast.error("Please enter a valid quantity");
      return;
    }

    try {
      const currentQty = safeNumber(selectedProduct.quantity);
      const qtyChange = safeNumber(quantity);

      if (qtyChange <= 0) {
        toast.error("Quantity must be greater than 0");
        return;
      }

      const newQuantity =
        action === "add" ? currentQty + qtyChange : currentQty - qtyChange;

      if (newQuantity < 0) {
        toast.error("Stock cannot be negative");
        return;
      }

      // Prepare updated product object
      const updatedProduct: Product = {
        ...selectedProduct,
        quantity: newQuantity,
        buyPrice: safeNumber(selectedProduct.buyPrice),
        sellPrice: safeNumber(selectedProduct.sellPrice),
        price: safeNumber(selectedProduct.price),
      };

      // Update product in Firebase
      await updateProduct(user.uid, selectedProduct.id!, updatedProduct);

      // Update local state
      const updatedProducts = products.map((p) =>
        p.id === selectedProduct.id ? updatedProduct : p
      );
      setProducts(updatedProducts);

      // Recalculate and save total inventory value
      await recalcAndSaveTotal(updatedProducts);

      toast.success(
        `Stock ${
          action === "add" ? "added" : "removed"
        } successfully. New quantity: ${newQuantity}`
      );

      setOpen(false);
      setQuantity("0");
      setSelectedProduct(null);
    } catch (error) {
      console.error("[v0] Error updating stock:", error);
      toast.error("Failed to update stock");
    }
  };

  const openDialog = (product: Product, actionType: "add" | "subtract") => {
    setSelectedProduct(product);
    setAction(actionType);
    setQuantity("0");
    setOpen(true);
  };

  const closeDialog = () => {
    setOpen(false);
    setSelectedProduct(null);
    setQuantity("0");
  };

  return (
    <div className="flex h-screen bg-white">
      <Sidebar />
      <main className="flex-1 md:ml-64 overflow-auto pt-16 md:pt-0 min-h-screen">
        <div className="p-4 md:p-8 max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl md:text-4xl font-bold text-black mb-2">
              Stock Management
            </h1>
            <p className="text-gray-600 text-sm md:text-base">
              Add or remove inventory from your products
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="text-gray-600">Loading stock data...</div>
            </div>
          ) : products.length === 0 ? (
            <Card className="bg-gray-50 border-gray-200">
              <CardContent className="pt-12 text-center">
                <p className="text-gray-600">
                  No products found. Create products first.
                </p>
              </CardContent>
            </Card>
          ) : (
            <>
              <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
                <Table>
                  <TableHeader className="bg-gray-100 border-b border-gray-200">
                    <TableRow>
                      <TableHead className="text-black font-semibold">
                        Product Name
                      </TableHead>
                      <TableHead className="text-black font-semibold hidden sm:table-cell">
                        Barcode
                      </TableHead>
                      <TableHead className="text-black font-semibold">
                        Current Stock
                      </TableHead>
                      <TableHead className="text-black font-semibold hidden md:table-cell">
                        Stock Value
                      </TableHead>
                      <TableHead className="text-black font-semibold">
                        Actions
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {products.map((product) => {
                      const buy = safeNumber(product.buyPrice);
                      const qty = safeNumber(product.quantity);
                      const stockValue = buy * qty;

                      return (
                        <TableRow
                          key={product.id}
                          className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                        >
                          <TableCell className="text-black font-medium">
                            {product.name}
                          </TableCell>
                          <TableCell className="text-gray-600 font-mono hidden sm:table-cell text-xs">
                            {product.barcode}
                          </TableCell>
                          <TableCell>
                            <span
                              className={`px-2 py-1 rounded text-xs font-semibold ${
                                qty > 10
                                  ? "bg-green-100 text-green-700"
                                  : qty > 0
                                  ? "bg-yellow-100 text-yellow-700"
                                  : "bg-red-100 text-red-700"
                              }`}
                            >
                              {qty}
                            </span>
                          </TableCell>
                          <TableCell className="text-black hidden md:table-cell text-sm">
                            PKR {stockValue.toLocaleString()}
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-1 md:gap-2">
                              <Button
                                size="sm"
                                onClick={() => openDialog(product, "add")}
                                className="bg-green-100 hover:bg-green-200 border-0 text-green-700 p-1 h-8 w-8 md:w-auto md:px-3"
                              >
                                <Plus className="w-4 h-4" />
                                <span className="hidden md:inline ml-1">
                                  Add
                                </span>
                              </Button>

                              <Button
                                size="sm"
                                onClick={() => openDialog(product, "subtract")}
                                className="bg-red-100 hover:bg-red-200 border-0 text-red-700 p-1 h-8 w-8 md:w-auto md:px-3"
                              >
                                <Minus className="w-4 h-4" />
                                <span className="hidden md:inline ml-1">
                                  Remove
                                </span>
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>

              {/* Total Inventory Value */}
              <Card className="mt-6 bg-gray-50 border-gray-200">
                <CardContent className="flex justify-between items-center">
                  <span className="text-black font-semibold">
                    Total Inventory Value:
                  </span>
                  <span className="text-green-700 font-bold text-lg">
                    PKR {safeNumber(totalInventoryValue).toLocaleString()}
                  </span>
                </CardContent>
              </Card>
            </>
          )}

          {/* Single Dialog for both Add and Remove */}
          <Dialog open={open} onOpenChange={closeDialog}>
            <DialogContent
              className={`bg-white border-gray-300 text-black w-full md:max-w-md 
  ${
    isMobile
      ? "fixed top-28 left-1/2 -translate-x-1/2 max-h-[85vh] overflow-y-auto rounded-xl shadow-lg"
      : ""
  }`}
            >
              <DialogHeader>
                <DialogTitle>
                  {action === "add" ? "Add Stock" : "Remove Stock"} -{" "}
                  {selectedProduct?.name}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-700 mb-2 block">
                    Quantity
                  </label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="bg-white border-gray-300 text-black placeholder-gray-400"
                    min="1"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Current stock: {safeNumber(selectedProduct?.quantity)}
                  </p>
                </div>
                <Button
                  onClick={handleStockUpdate}
                  className={`w-full text-white border-0 ${
                    action === "add"
                      ? "bg-black hover:bg-gray-900"
                      : "bg-red-600 hover:bg-red-700"
                  }`}
                >
                  {action === "add" ? "Add Stock" : "Remove Stock"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          {/* React Toastify Container */}
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
          />
        </div>
      </main>
    </div>
  );
}
