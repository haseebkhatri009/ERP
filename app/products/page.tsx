// "use client";

// import { useEffect, useState } from "react";
// import { useAuthState } from "react-firebase-hooks/auth";
// import { auth } from "@/lib/firebase";
// import {
//   getProducts,
//   addProduct,
//   updateProduct,
//   deleteProduct,
//   Product,
// } from "@/lib/firebase-service";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
// import { Plus, Edit2, Trash2, Barcode } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import Swal from "sweetalert2";

// export default function ProductsPage() {
//   const [user] = useAuthState(auth);
//   const { toast } = useToast();
//   const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [open, setOpen] = useState(false);
//   const [editingId, setEditingId] = useState<string | null>(null);
//   const [formData, setFormData] = useState({
//     name: "",
//     barcode: "",
//     serialNumber: "",
//     sellPrice: "",
//     buyPrice: "",
//   });

//   useEffect(() => {
//     const fetchProducts = async () => {
//       if (!user) return;
//       try {
//         const data = await getProducts(user.uid);
//         setProducts(data);
//         console.log("[v0] Products loaded:", data.length);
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

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!user) return;

//     if (
//       !formData.name ||
//       !formData.barcode ||
//       !formData.sellPrice ||
//       !formData.buyPrice
//     ) {
//       toast({
//         title: "Error",
//         description: "Please fill all required fields",
//         variant: "destructive",
//       });
//       return;
//     }

//     try {
//       const productData = {
//         name: formData.name,
//         barcode: formData.barcode,
//         serialNumber: formData.serialNumber,
//         sellPrice: Number(formData.sellPrice),
//         buyPrice: Number(formData.buyPrice),
//         quantity: 0,
//         userId: user.uid,
//       };

//       if (editingId) {
//         await updateProduct(user.uid, editingId, productData);
//         setProducts(
//           products.map((p) =>
//             p.id === editingId ? { ...p, ...productData } : p
//           )
//         );
//         await Swal.fire({
//           title: "Success!",
//           text: "Product updated successfully",
//           icon: "success",
//           confirmButtonColor: "#000000",
//         });
//       } else {
//         const newProduct = await addProduct(
//           productData,
//           user.email || undefined
//         );
//         setProducts([...products, newProduct as Product]);
//         await Swal.fire({
//           title: "Success!",
//           text: "Product added successfully",
//           icon: "success",
//           confirmButtonColor: "#000000",
//         });
//       }

//       setFormData({
//         name: "",
//         barcode: "",
//         serialNumber: "",
//         sellPrice: "",
//         buyPrice: "",
//       });
//       setEditingId(null);
//       setOpen(false);
//     } catch (error) {
//       console.error("[v0] Error saving product:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to save product",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   const handleEdit = (product: Product) => {
//     setFormData({
//       name: product.name,
//       barcode: product.barcode || "",
//       serialNumber: product.serialNumber || "",
//       sellPrice:
//         product.sellPrice?.toString() || product.price?.toString() || "",
//       buyPrice: product.buyPrice?.toString() || "",
//     });
//     setEditingId(product.id || null);
//     setOpen(true);
//   };

//   const handleDelete = async (productId: string) => {
//     if (!user) return;

//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "This product will be deleted permanently.",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#000000",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, delete it!",
//     });

//     if (!result.isConfirmed) return;

//     try {
//       await deleteProduct(user.uid, productId);
//       setProducts(products.filter((p) => p.id !== productId));
//       await Swal.fire({
//         title: "Deleted!",
//         text: "Product has been deleted.",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error deleting product:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to delete product",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   return (
//     <div className="flex h-screen bg-white">
//       <Sidebar />
//       <main className="flex-1 md:ml-64 overflow-auto pt-16 md:pt-0 min-h-screen">
//         <div className="p-4 md:p-8 max-w-7xl mx-auto">
//           <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
//             <div>
//               <h1 className="text-2xl md:text-4xl font-bold text-black mb-2">
//                 Products Catalog
//               </h1>
//               <p className="text-gray-600 text-sm md:text-base">
//                 Add and manage your products
//               </p>
//             </div>
//             <Dialog open={open} onOpenChange={setOpen}>
//               <DialogTrigger asChild>
//                 <Button
//                   onClick={() => {
//                     setEditingId(null);
//                     setFormData({
//                       name: "",
//                       barcode: "",
//                       serialNumber: "",
//                       sellPrice: "",
//                       buyPrice: "",
//                     });
//                   }}
//                   className="bg-black hover:bg-gray-900 text-white border-0 w-full md:w-auto"
//                 >
//                   <Plus className="w-5 h-5 mr-2" />
//                   Add Product
//                 </Button>
//               </DialogTrigger>
//               <DialogContent className="bg-white border-gray-300 text-black w-full md:max-w-md">
//                 <DialogHeader>
//                   <DialogTitle className="text-xl text-black">
//                     {editingId ? "Edit Product" : "Add New Product"}
//                   </DialogTitle>
//                 </DialogHeader>
//                 <form onSubmit={handleSubmit} className="space-y-4">
//                   <div>
//                     <label className="text-sm text-gray-700 mb-1 block">
//                       Product Name *
//                     </label>
//                     <Input
//                       placeholder="e.g., Super Biscuit"
//                       value={formData.name}
//                       onChange={(e) =>
//                         setFormData({ ...formData, name: e.target.value })
//                       }
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                       required
//                     />
//                   </div>
//                   <div>
//                     <label className="text-sm text-gray-700 mb-1 block">
//                       Barcode *
//                     </label>
//                     <Input
//                       placeholder="e.g., 123456789"
//                       value={formData.barcode}
//                       onChange={(e) =>
//                         setFormData({ ...formData, barcode: e.target.value })
//                       }
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                       required
//                     />
//                   </div>
//                   <div>
//                     <label className="text-sm text-gray-700 mb-1 block">
//                       Serial Number (Optional)
//                     </label>
//                     <Input
//                       placeholder="e.g., SKU123"
//                       value={formData.serialNumber}
//                       onChange={(e) =>
//                         setFormData({
//                           ...formData,
//                           serialNumber: e.target.value,
//                         })
//                       }
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                     />
//                   </div>
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                     <div>
//                       <label className="text-sm text-gray-700 mb-1 block">
//                         Buy Price (PKR) *
//                       </label>
//                       <Input
//                         type="number"
//                         placeholder="5000"
//                         value={formData.buyPrice}
//                         onChange={(e) =>
//                           setFormData({ ...formData, buyPrice: e.target.value })
//                         }
//                         className="bg-white border-gray-300 text-black placeholder-gray-400"
//                         required
//                         step="0.01"
//                         min="0"
//                       />
//                     </div>
//                     <div>
//                       <label className="text-sm text-gray-700 mb-1 block">
//                         Sell Price (PKR) *
//                       </label>
//                       <Input
//                         type="number"
//                         placeholder="7500"
//                         value={formData.sellPrice}
//                         onChange={(e) =>
//                           setFormData({
//                             ...formData,
//                             sellPrice: e.target.value,
//                           })
//                         }
//                         className="bg-white border-gray-300 text-black placeholder-gray-400"
//                         required
//                         step="0.01"
//                         min="0"
//                       />
//                     </div>
//                   </div>
//                   <Button
//                     type="submit"
//                     className="w-full bg-black hover:bg-gray-900 text-white border-0"
//                   >
//                     {editingId ? "Update Product" : "Create Product"}
//                   </Button>
//                 </form>
//               </DialogContent>
//             </Dialog>
//           </div>

//           {loading ? (
//             <div className="flex justify-center items-center h-64">
//               <div className="text-gray-600">Loading products...</div>
//             </div>
//           ) : products.length === 0 ? (
//             <Card className="bg-gray-50 border-gray-200">
//               <CardContent className="pt-12 text-center">
//                 <Barcode className="w-12 h-12 text-gray-400 mx-auto mb-4" />
//                 <p className="text-gray-600">
//                   No products yet. Add your first product to get started.
//                 </p>
//               </CardContent>
//             </Card>
//           ) : (
//             <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
//               <Table>
//                 <TableHeader className="bg-gray-100 border-b border-gray-200">
//                   <TableRow>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Product Name
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden sm:table-cell">
//                       Barcode
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden md:table-cell">
//                       Serial
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Buy Price
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Sell Price
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Margin %
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden lg:table-cell">
//                       Added By
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Actions
//                     </TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {products.map((product) => {
//                     const sellPrice = product.sellPrice || product.price || 0;
//                     const buyPrice = product.buyPrice || 0;
//                     const margin =
//                       buyPrice > 0
//                         ? (((sellPrice - buyPrice) / buyPrice) * 100).toFixed(1)
//                         : 0;
//                     return (
//                       <TableRow
//                         key={product.id}
//                         className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
//                       >
//                         <TableCell className="text-black font-medium text-xs md:text-sm">
//                           {product.name}
//                         </TableCell>
//                         <TableCell className="text-gray-600 font-mono hidden sm:table-cell text-xs">
//                           {product.barcode}
//                         </TableCell>
//                         <TableCell className="text-gray-600 hidden md:table-cell text-xs">
//                           {product.serialNumber || "-"}
//                         </TableCell>
//                         <TableCell className="text-black text-xs md:text-sm">
//                           PKR {buyPrice.toLocaleString()}
//                         </TableCell>
//                         <TableCell className="text-black font-semibold text-xs md:text-sm">
//                           PKR {sellPrice.toLocaleString()}
//                         </TableCell>
//                         {/* <TableCell className={margin > 0 ? 'text-green-700 font-semibold text-xs md:text-sm' : 'text-black text-xs md:text-sm'}>{margin}%</TableCell> */}
//                         <TableCell
//                           className={
//                             Number(margin) > 0
//                               ? "text-green-700 font-semibold text-xs md:text-sm"
//                               : "text-black text-xs md:text-sm"
//                           }
//                         >
//                           {margin}%
//                         </TableCell>

//                         <TableCell className="text-gray-600 text-xs hidden lg:table-cell">
//                           {product.userEmail}
//                         </TableCell>
//                         <TableCell>
//                           <div className="flex gap-1 md:gap-2">
//                             <Button
//                               size="sm"
//                               variant="outline"
//                               onClick={() => handleEdit(product)}
//                               className="border-gray-300 hover:bg-gray-100 hover:text-black p-1 h-8 w-8"
//                             >
//                               <Edit2 className="w-4 h-4" />
//                             </Button>
//                             <Button
//                               size="sm"
//                               variant="destructive"
//                               onClick={() => handleDelete(product.id!)}
//                               className="bg-red-50 hover:bg-red-100 border-0 text-red-600 p-1 h-8 w-8"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </Button>
//                           </div>
//                         </TableCell>
//                       </TableRow>
//                     );
//                   })}
//                 </TableBody>
//               </Table>
//             </div>
//           )}
//         </div>
//       </main>
//     </div>
//   );
// }

//correct without mobile mode form

//   "use client";

// import { useEffect, useState } from "react";
// import { useAuthState } from "react-firebase-hooks/auth";
// import { auth } from "@/lib/firebase";
// import {
//   getProducts,
//   addProduct,
//   updateProduct,
//   deleteProduct,
//   updateStoreProfile,
//   Product,
// } from "@/lib/firebase-service";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
// import { Plus, Edit2, Trash2, Barcode, Package } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import Swal from "sweetalert2";

// export default function ProductsPage() {
//   const [user] = useAuthState(auth);
//   const { toast } = useToast();
//   const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [open, setOpen] = useState(false);
//   const [stockOpen, setStockOpen] = useState(false);
//   const [editingId, setEditingId] = useState<string | null>(null);
//   const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
//   const [formData, setFormData] = useState({
//     name: "",
//     barcode: "",
//     serialNumber: "",
//     sellPrice: "",
//     buyPrice: "",
//   });
//   const [stockQuantity, setStockQuantity] = useState("0");
//   const [stockAction, setStockAction] = useState<'add' | 'set'>('add');
//   const [totalBuyValue, setTotalBuyValue] = useState<number>(0);
//   const [totalSellValue, setTotalSellValue] = useState<number>(0);

//   useEffect(() => {
//     const fetchProducts = async () => {
//       if (!user) return;
//       try {
//         const data = await getProducts(user.uid);
//         setProducts(data);
//         console.log("[v0] Products loaded:", data.length);

//         // Calculate totals with stock multiplication
//         const buyTotal = data.reduce((sum, product) => {
//           const buyPrice = product.buyPrice || 0;
//           const quantity = product.quantity || 0;
//           return sum + (buyPrice * quantity);
//         }, 0);

//         const sellTotal = data.reduce((sum, product) => {
//           const sellPrice = product.sellPrice || product.price || 0;
//           const quantity = product.quantity || 0;
//           return sum + (sellPrice * quantity);
//         }, 0);

//         setTotalBuyValue(buyTotal);
//         setTotalSellValue(sellTotal);

//         // Save to database
//         try {
//           await updateStoreProfile(user.uid, {
//             totalBuyValue: buyTotal,
//             totalSellValue: sellTotal
//           });
//           console.log('[v0] Total values saved to database');
//         } catch (err) {
//           console.error('[v0] Failed to update total values:', err);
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

//   // Recalculate and save totals whenever products change
//   const recalcAndSaveTotals = async (productsList: Product[]) => {
//     const buyTotal = productsList.reduce((sum, product) => {
//       const buyPrice = product.buyPrice || 0;
//       const quantity = product.quantity || 0;
//       return sum + (buyPrice * quantity);
//     }, 0);

//     const sellTotal = productsList.reduce((sum, product) => {
//       const sellPrice = product.sellPrice || product.price || 0;
//       const quantity = product.quantity || 0;
//       return sum + (sellPrice * quantity);
//     }, 0);

//     setTotalBuyValue(buyTotal);
//     setTotalSellValue(sellTotal);

//     if (!user) return;

//     try {
//       await updateStoreProfile(user.uid, {
//         totalBuyValue: buyTotal,
//         totalSellValue: sellTotal
//       });
//     } catch (err) {
//       console.error('[v0] Error saving total values:', err);
//     }
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!user) return;

//     if (
//       !formData.name ||
//       !formData.barcode ||
//       !formData.sellPrice ||
//       !formData.buyPrice
//     ) {
//       toast({
//         title: "Error",
//         description: "Please fill all required fields",
//         variant: "destructive",
//       });
//       return;
//     }

//     try {
//       const productData = {
//         name: formData.name,
//         barcode: formData.barcode,
//         serialNumber: formData.serialNumber,
//         sellPrice: Number(formData.sellPrice),
//         buyPrice: Number(formData.buyPrice),
//         quantity: 0,
//         userId: user.uid,
//       };

//       let updatedProducts: Product[];

//       if (editingId) {
//         await updateProduct(user.uid, editingId, productData);
//         updatedProducts = products.map((p) =>
//           p.id === editingId ? { ...p, ...productData } : p
//         );
//         setProducts(updatedProducts);
//         await Swal.fire({
//           title: "Success!",
//           text: "Product updated successfully",
//           icon: "success",
//           confirmButtonColor: "#000000",
//         });
//       } else {
//         const newProduct = await addProduct(
//           productData,
//           user.email || undefined
//         );
//         updatedProducts = [...products, newProduct as Product];
//         setProducts(updatedProducts);
//         await Swal.fire({
//           title: "Success!",
//           text: "Product added successfully",
//           icon: "success",
//           confirmButtonColor: "#000000",
//         });
//       }

//       // Recalculate and save totals
//       await recalcAndSaveTotals(updatedProducts);

//       setFormData({
//         name: "",
//         barcode: "",
//         serialNumber: "",
//         sellPrice: "",
//         buyPrice: "",
//       });
//       setEditingId(null);
//       setOpen(false);
//     } catch (error) {
//       console.error("[v0] Error saving product:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to save product",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   const handleEdit = (product: Product) => {
//     setFormData({
//       name: product.name,
//       barcode: product.barcode || "",
//       serialNumber: product.serialNumber || "",
//       sellPrice:
//         product.sellPrice?.toString() || product.price?.toString() || "",
//       buyPrice: product.buyPrice?.toString() || "",
//     });
//     setEditingId(product.id || null);
//     setOpen(true);
//   };

//   const handleDelete = async (productId: string) => {
//     if (!user) return;

//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "This product will be deleted permanently.",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#000000",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, delete it!",
//     });

//     if (!result.isConfirmed) return;

//     try {
//       await deleteProduct(user.uid, productId);
//       const updatedProducts = products.filter((p) => p.id !== productId);
//       setProducts(updatedProducts);

//       // Recalculate and save totals
//       await recalcAndSaveTotals(updatedProducts);

//       await Swal.fire({
//         title: "Deleted!",
//         text: "Product has been deleted.",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error deleting product:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to delete product",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   const handleStockUpdate = async () => {
//     if (!user || !selectedProduct || stockQuantity === "" || Number(stockQuantity) < 0) {
//       toast({
//         title: "Error",
//         description: "Please enter a valid quantity",
//         variant: "destructive"
//       });
//       return;
//     }

//     try {
//       const currentQty = selectedProduct.quantity || 0;
//       const qtyChange = Number(stockQuantity);

//       let newQuantity;
//       if (stockAction === 'add') {
//         newQuantity = currentQty + qtyChange;
//       } else {
//         // Set action - directly set the quantity
//         newQuantity = qtyChange;
//       }

//       if (newQuantity < 0) {
//         toast({
//           title: "Error",
//           description: "Stock cannot be negative",
//           variant: "destructive"
//         });
//         return;
//       }

//       // Prepare updated product object
//       const updatedProduct: Product = {
//         ...selectedProduct,
//         quantity: newQuantity,
//         buyPrice: selectedProduct.buyPrice || 0,
//         sellPrice: selectedProduct.sellPrice || selectedProduct.price || 0,
//       };

//       // Update product in Firebase
//       await updateProduct(user.uid, selectedProduct.id!, updatedProduct);

//       // Update local state
//       const updatedProducts = products.map(p =>
//         p.id === selectedProduct.id ? updatedProduct : p
//       );
//       setProducts(updatedProducts);

//       // Recalculate and save total inventory value
//       await recalcAndSaveTotals(updatedProducts);

//       toast({
//         title: "Success",
//         description: `Stock ${stockAction === 'add' ? 'added' : 'set'} successfully. New quantity: ${newQuantity}`
//       });

//       setStockOpen(false);
//       setStockQuantity("0");
//       setSelectedProduct(null);
//     } catch (error) {
//       console.error("[v0] Error updating stock:", error);
//       toast({
//         title: "Error",
//         description: "Failed to update stock",
//         variant: "destructive"
//       });
//     }
//   };

//   const openStockDialog = (product: Product, action: 'add' | 'set') => {
//     setSelectedProduct(product);
//     setStockAction(action);
//     setStockQuantity(action === 'add' ? '0' : (product.quantity || 0).toString());
//     setStockOpen(true);
//   };

//   const closeStockDialog = () => {
//     setStockOpen(false);
//     setSelectedProduct(null);
//     setStockQuantity("0");
//   };

//   return (
//     <div className="flex h-screen bg-white">
//       <Sidebar />
//       <main className="flex-1 md:ml-64 overflow-auto pt-16 md:pt-0 min-h-screen">
//         <div className="p-4 md:p-8 max-w-7xl mx-auto">
//           <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
//             <div>
//               <h1 className="text-2xl md:text-4xl font-bold text-black mb-2">
//                 Products Catalog
//               </h1>
//               <p className="text-gray-600 text-sm md:text-base">
//                 Add and manage your products
//               </p>
//             </div>
//             <Dialog open={open} onOpenChange={setOpen}>
//               <DialogTrigger asChild>
//                 <Button
//                   onClick={() => {
//                     setEditingId(null);
//                     setFormData({
//                       name: "",
//                       barcode: "",
//                       serialNumber: "",
//                       sellPrice: "",
//                       buyPrice: "",
//                     });
//                   }}
//                   className="bg-black hover:bg-gray-900 text-white border-0 w-full md:w-auto"
//                 >
//                   <Plus className="w-5 h-5 mr-2" />
//                   Add Product
//                 </Button>
//               </DialogTrigger>
//               <DialogContent className="bg-white border-gray-300 text-black w-full md:max-w-md">
//                 <DialogHeader>
//                   <DialogTitle className="text-xl text-black">
//                     {editingId ? "Edit Product" : "Add New Product"}
//                   </DialogTitle>
//                 </DialogHeader>
//                 <form onSubmit={handleSubmit} className="space-y-4">
//                   <div>
//                     <label className="text-sm text-gray-700 mb-1 block">
//                       Product Name *
//                     </label>
//                     <Input
//                       placeholder="e.g., Super Biscuit"
//                       value={formData.name}
//                       onChange={(e) =>
//                         setFormData({ ...formData, name: e.target.value })
//                       }
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                       required
//                     />
//                   </div>
//                   <div>
//                     <label className="text-sm text-gray-700 mb-1 block">
//                       Barcode *
//                     </label>
//                     <Input
//                       placeholder="e.g., 123456789"
//                       value={formData.barcode}
//                       onChange={(e) =>
//                         setFormData({ ...formData, barcode: e.target.value })
//                       }
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                       required
//                     />
//                   </div>
//                   <div>
//                     <label className="text-sm text-gray-700 mb-1 block">
//                       Serial Number (Optional)
//                     </label>
//                     <Input
//                       placeholder="e.g., SKU123"
//                       value={formData.serialNumber}
//                       onChange={(e) =>
//                         setFormData({
//                           ...formData,
//                           serialNumber: e.target.value,
//                         })
//                       }
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                     />
//                   </div>
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                     <div>
//                       <label className="text-sm text-gray-700 mb-1 block">
//                         Buy Price (PKR) *
//                       </label>
//                       <Input
//                         type="number"
//                         placeholder="5000"
//                         value={formData.buyPrice}
//                         onChange={(e) =>
//                           setFormData({ ...formData, buyPrice: e.target.value })
//                         }
//                         className="bg-white border-gray-300 text-black placeholder-gray-400"
//                         required
//                         step="0.01"
//                         min="0"
//                       />
//                     </div>
//                     <div>
//                       <label className="text-sm text-gray-700 mb-1 block">
//                         Sell Price (PKR) *
//                       </label>
//                       <Input
//                         type="number"
//                         placeholder="7500"
//                         value={formData.sellPrice}
//                         onChange={(e) =>
//                           setFormData({
//                             ...formData,
//                             sellPrice: e.target.value,
//                           })
//                         }
//                         className="bg-white border-gray-300 text-black placeholder-gray-400"
//                         required
//                         step="0.01"
//                         min="0"
//                       />
//                     </div>
//                   </div>
//                   <Button
//                     type="submit"
//                     className="w-full bg-black hover:bg-gray-900 text-white border-0"
//                   >
//                     {editingId ? "Update Product" : "Create Product"}
//                   </Button>
//                 </form>
//               </DialogContent>
//             </Dialog>
//           </div>

//           {/* Total Value Summary Cards */}
//           {products.length > 0 && (
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
//               <Card className="bg-white border-gray-200">
//                 <CardContent className="p-4">
//                   <div className="flex justify-between items-center">
//                     <div>
//                       <p className="text-sm font-medium text-gray-600">Total Buy Value</p>
//                       <p className="text-2xl font-bold text-blue-600">PKR {totalBuyValue.toLocaleString()}</p>
//                       <p className="text-xs text-gray-500 mt-1">(Buy Price × Stock)</p>
//                     </div>
//                     <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
//                       <span className="text-blue-600 font-bold">B</span>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>

//               <Card className="bg-white border-gray-200">
//                 <CardContent className="p-4">
//                   <div className="flex justify-between items-center">
//                     <div>
//                       <p className="text-sm font-medium text-gray-600">Total Sell Value</p>
//                       <p className="text-2xl font-bold text-green-600">PKR {totalSellValue.toLocaleString()}</p>
//                       <p className="text-xs text-gray-500 mt-1">(Sell Price × Stock)</p>
//                     </div>
//                     <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
//                       <span className="text-green-600 font-bold">S</span>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             </div>
//           )}

//           {loading ? (
//             <div className="flex justify-center items-center h-64">
//               <div className="text-gray-600">Loading products...</div>
//             </div>
//           ) : products.length === 0 ? (
//             <Card className="bg-gray-50 border-gray-200">
//               <CardContent className="pt-12 text-center">
//                 <Barcode className="w-12 h-12 text-gray-400 mx-auto mb-4" />
//                 <p className="text-gray-600">
//                   No products yet. Add your first product to get started.
//                 </p>
//               </CardContent>
//             </Card>
//           ) : (
//             <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
//               <Table>
//                 <TableHeader className="bg-gray-100 border-b border-gray-200">
//                   <TableRow>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Product Name
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden sm:table-cell">
//                       Barcode
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden md:table-cell">
//                       Serial
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Stock
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Buy Price
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Sell Price
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Buy Value
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Sell Value
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Margin %
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden lg:table-cell">
//                       Added By
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Actions
//                     </TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {products.map((product) => {
//                     const sellPrice = product.sellPrice || product.price || 0;
//                     const buyPrice = product.buyPrice || 0;
//                     const stock = product.quantity || 0;
//                     const buyValue = buyPrice * stock;
//                     const sellValue = sellPrice * stock;
//                     const marginValue = buyPrice > 0 ? ((sellPrice - buyPrice) / buyPrice * 100) : 0;
//                     const margin = marginValue.toFixed(1);

//                     return (
//                       <TableRow
//                         key={product.id}
//                         className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
//                       >
//                         <TableCell className="text-black font-medium text-xs md:text-sm">
//                           {product.name}
//                         </TableCell>
//                         <TableCell className="text-gray-600 font-mono hidden sm:table-cell text-xs">
//                           {product.barcode}
//                         </TableCell>
//                         <TableCell className="text-gray-600 hidden md:table-cell text-xs">
//                           {product.serialNumber || "-"}
//                         </TableCell>
//                         <TableCell>
//                           <div className="flex items-center gap-2">
//                             <span className={`px-2 py-1 rounded text-xs font-semibold ${
//                               stock > 10 ? 'bg-green-100 text-green-700' :
//                               stock > 0 ? 'bg-yellow-100 text-yellow-700' :
//                               'bg-red-100 text-red-700'
//                             }`}>
//                               {stock}
//                             </span>
//                             <Button
//                               size="sm"
//                               variant="outline"
//                               onClick={() => openStockDialog(product, 'set')}
//                               className="border-gray-300 hover:bg-gray-100 hover:text-black p-1 h-6 w-6"
//                               title="Adjust Stock"
//                             >
//                               <Package className="w-3 h-3" />
//                             </Button>
//                           </div>
//                         </TableCell>
//                         <TableCell className="text-black text-xs md:text-sm">
//                           PKR {buyPrice.toLocaleString()}
//                         </TableCell>
//                         <TableCell className="text-black font-semibold text-xs md:text-sm">
//                           PKR {sellPrice.toLocaleString()}
//                         </TableCell>
//                         <TableCell className="text-blue-600 font-semibold text-xs md:text-sm">
//                           PKR {buyValue.toLocaleString()}
//                         </TableCell>
//                         <TableCell className="text-green-600 font-semibold text-xs md:text-sm">
//                           PKR {sellValue.toLocaleString()}
//                         </TableCell>
//                         <TableCell
//                           className={
//                             marginValue > 0
//                               ? "text-green-700 font-semibold text-xs md:text-sm"
//                               : marginValue < 0
//                               ? "text-red-700 font-semibold text-xs md:text-sm"
//                               : "text-black text-xs md:text-sm"
//                           }
//                         >
//                           {margin}%
//                         </TableCell>
//                         <TableCell className="text-gray-600 text-xs hidden lg:table-cell">
//                           {product.userEmail}
//                         </TableCell>
//                         <TableCell>
//                           <div className="flex gap-1 md:gap-2">
//                             <Button
//                               size="sm"
//                               variant="outline"
//                               onClick={() => handleEdit(product)}
//                               className="border-gray-300 hover:bg-gray-100 hover:text-black p-1 h-8 w-8"
//                             >
//                               <Edit2 className="w-4 h-4" />
//                             </Button>
//                             <Button
//                               size="sm"
//                               variant="destructive"
//                               onClick={() => handleDelete(product.id!)}
//                               className="bg-red-50 hover:bg-red-100 border-0 text-red-600 p-1 h-8 w-8"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </Button>
//                           </div>
//                         </TableCell>
//                       </TableRow>
//                     );
//                   })}
//                 </TableBody>
//               </Table>
//             </div>
//           )}

//           {/* Stock Update Dialog */}
//           <Dialog open={stockOpen} onOpenChange={closeStockDialog}>
//             <DialogContent className="bg-white border-gray-300 text-black w-full md:max-w-md">
//               <DialogHeader>
//                 <DialogTitle className="text-xl text-black">
//                   {stockAction === 'add' ? 'Add Stock' : 'Set Stock'} - {selectedProduct?.name}
//                 </DialogTitle>
//               </DialogHeader>
//               <div className="space-y-4">
//                 <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
//                   <p className="text-sm text-gray-700">
//                     Current Stock: <span className="font-semibold">{selectedProduct?.quantity || 0}</span>
//                   </p>
//                 </div>

//                 <div>
//                   <label className="text-sm text-gray-700 mb-2 block">
//                     {stockAction === 'add' ? 'Quantity to Add' : 'Set Stock To'}
//                   </label>
//                   <Input
//                     type="number"
//                     placeholder="0"
//                     value={stockQuantity}
//                     onChange={(e) => setStockQuantity(e.target.value)}
//                     className="bg-white border-gray-300 text-black placeholder-gray-400"
//                     min="0"
//                   />
//                 </div>

//                 {stockAction === 'add' && (
//                   <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
//                     <p className="text-sm text-blue-700">
//                       New stock will be: <span className="font-semibold">
//                         {(selectedProduct?.quantity || 0) + Number(stockQuantity)}
//                       </span>
//                     </p>
//                   </div>
//                 )}

//                 <div className="flex gap-2">
//                   <Button
//                     onClick={handleStockUpdate}
//                     className="flex-1 bg-black hover:bg-gray-900 text-white border-0"
//                   >
//                     {stockAction === 'add' ? 'Add Stock' : 'Set Stock'}
//                   </Button>
//                   <Button
//                     onClick={() => openStockDialog(selectedProduct!, 'add')}
//                     variant="outline"
//                     className="flex-1 border-gray-300"
//                   >
//                     {stockAction === 'add' ? 'Set Stock' : 'Add Stock'}
//                   </Button>
//                 </div>
//               </div>
//             </DialogContent>
//           </Dialog>
//         </div>
//       </main>
//     </div>
//   );
// }

// all correct without barcode optional

// "use client";

// import { useEffect, useState } from "react";
// import { useAuthState } from "react-firebase-hooks/auth";
// import { auth } from "@/lib/firebase";
// import {
//   getProducts,
//   addProduct,
//   updateProduct,
//   deleteProduct,
//   updateStoreProfile,
//   Product,
// } from "@/lib/firebase-service";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
// import { Plus, Edit2, Trash2, Barcode, Package } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import Swal from "sweetalert2";

// export default function ProductsPage() {
//   const [user] = useAuthState(auth);
//   const { toast } = useToast();
//   const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [open, setOpen] = useState(false);
//   const [stockOpen, setStockOpen] = useState(false);
//   const [editingId, setEditingId] = useState<string | null>(null);
//   const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
//   const [formData, setFormData] = useState({
//     name: "",
//     barcode: "",
//     serialNumber: "",
//     sellPrice: "",
//     buyPrice: "",
//   });
//   const [stockQuantity, setStockQuantity] = useState("0");
//   const [stockAction, setStockAction] = useState<'add' | 'set'>('add');
//   const [totalBuyValue, setTotalBuyValue] = useState<number>(0);
//   const [totalSellValue, setTotalSellValue] = useState<number>(0);
//   const [isMobile, setIsMobile] = useState(false);

//   // Detect mobile device and handle keyboard
//   useEffect(() => {
//     const checkMobile = () => {
//       setIsMobile(window.innerWidth < 768);
//     };

//     checkMobile();
//     window.addEventListener('resize', checkMobile);

//     // Handle keyboard show/hide on mobile
//     const handleResize = () => {
//       if (window.innerHeight < 500) {
//         // Keyboard is open
//         document.body.style.overflow = 'hidden';
//       } else {
//         // Keyboard is closed
//         document.body.style.overflow = 'auto';
//       }
//     };

//     window.addEventListener('resize', handleResize);

//     return () => {
//       window.removeEventListener('resize', checkMobile);
//       window.removeEventListener('resize', handleResize);
//       document.body.style.overflow = 'auto';
//     };
//   }, []);

//   useEffect(() => {
//     const fetchProducts = async () => {
//       if (!user) return;
//       try {
//         const data = await getProducts(user.uid);
//         setProducts(data);
//         console.log("[v0] Products loaded:", data.length);

//         // Calculate totals with stock multiplication
//         const buyTotal = data.reduce((sum, product) => {
//           const buyPrice = product.buyPrice || 0;
//           const quantity = product.quantity || 0;
//           return sum + (buyPrice * quantity);
//         }, 0);

//         const sellTotal = data.reduce((sum, product) => {
//           const sellPrice = product.sellPrice || product.price || 0;
//           const quantity = product.quantity || 0;
//           return sum + (sellPrice * quantity);
//         }, 0);

//         setTotalBuyValue(buyTotal);
//         setTotalSellValue(sellTotal);

//         // Save to database
//         try {
//           await updateStoreProfile(user.uid, {
//             totalBuyValue: buyTotal,
//             totalSellValue: sellTotal
//           });
//           console.log('[v0] Total values saved to database');
//         } catch (err) {
//           console.error('[v0] Failed to update total values:', err);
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

//   // Recalculate and save totals whenever products change
//   const recalcAndSaveTotals = async (productsList: Product[]) => {
//     const buyTotal = productsList.reduce((sum, product) => {
//       const buyPrice = product.buyPrice || 0;
//       const quantity = product.quantity || 0;
//       return sum + (buyPrice * quantity);
//     }, 0);

//     const sellTotal = productsList.reduce((sum, product) => {
//       const sellPrice = product.sellPrice || product.price || 0;
//       const quantity = product.quantity || 0;
//       return sum + (sellPrice * quantity);
//     }, 0);

//     setTotalBuyValue(buyTotal);
//     setTotalSellValue(sellTotal);

//     if (!user) return;

//     try {
//       await updateStoreProfile(user.uid, {
//         totalBuyValue: buyTotal,
//         totalSellValue: sellTotal
//       });
//     } catch (err) {
//       console.error('[v0] Error saving total values:', err);
//     }
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!user) return;

//     if (
//       !formData.name ||
//       !formData.barcode ||
//       !formData.sellPrice ||
//       !formData.buyPrice
//     ) {
//       toast({
//         title: "Error",
//         description: "Please fill all required fields",
//         variant: "destructive",
//       });
//       return;
//     }

//     try {
//       const productData = {
//         name: formData.name,
//         barcode: formData.barcode,
//         serialNumber: formData.serialNumber,
//         sellPrice: Number(formData.sellPrice),
//         buyPrice: Number(formData.buyPrice),
//         quantity: 0,
//         userId: user.uid,
//       };

//       let updatedProducts: Product[];

//       if (editingId) {
//         await updateProduct(user.uid, editingId, productData);
//         updatedProducts = products.map((p) =>
//           p.id === editingId ? { ...p, ...productData } : p
//         );
//         setProducts(updatedProducts);
//         await Swal.fire({
//           title: "Success!",
//           text: "Product updated successfully",
//           icon: "success",
//           confirmButtonColor: "#000000",
//         });
//       } else {
//         const newProduct = await addProduct(
//           productData,
//           user.email || undefined
//         );
//         updatedProducts = [...products, newProduct as Product];
//         setProducts(updatedProducts);
//         await Swal.fire({
//           title: "Success!",
//           text: "Product added successfully",
//           icon: "success",
//           confirmButtonColor: "#000000",
//         });
//       }

//       // Recalculate and save totals
//       await recalcAndSaveTotals(updatedProducts);

//       setFormData({
//         name: "",
//         barcode: "",
//         serialNumber: "",
//         sellPrice: "",
//         buyPrice: "",
//       });
//       setEditingId(null);
//       setOpen(false);
//     } catch (error) {
//       console.error("[v0] Error saving product:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to save product",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   const handleEdit = (product: Product) => {
//     setFormData({
//       name: product.name,
//       barcode: product.barcode || "",
//       serialNumber: product.serialNumber || "",
//       sellPrice:
//         product.sellPrice?.toString() || product.price?.toString() || "",
//       buyPrice: product.buyPrice?.toString() || "",
//     });
//     setEditingId(product.id || null);
//     setOpen(true);
//   };

//   const handleDelete = async (productId: string) => {
//     if (!user) return;

//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "This product will be deleted permanently.",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#000000",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, delete it!",
//     });

//     if (!result.isConfirmed) return;

//     try {
//       await deleteProduct(user.uid, productId);
//       const updatedProducts = products.filter((p) => p.id !== productId);
//       setProducts(updatedProducts);

//       // Recalculate and save totals
//       await recalcAndSaveTotals(updatedProducts);

//       await Swal.fire({
//         title: "Deleted!",
//         text: "Product has been deleted.",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error deleting product:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to delete product",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   const handleStockUpdate = async () => {
//     if (!user || !selectedProduct || stockQuantity === "" || Number(stockQuantity) < 0) {
//       toast({
//         title: "Error",
//         description: "Please enter a valid quantity",
//         variant: "destructive"
//       });
//       return;
//     }

//     try {
//       const currentQty = selectedProduct.quantity || 0;
//       const qtyChange = Number(stockQuantity);

//       let newQuantity;
//       if (stockAction === 'add') {
//         newQuantity = currentQty + qtyChange;
//       } else {
//         // Set action - directly set the quantity
//         newQuantity = qtyChange;
//       }

//       if (newQuantity < 0) {
//         toast({
//           title: "Error",
//           description: "Stock cannot be negative",
//           variant: "destructive"
//         });
//         return;
//       }

//       // Prepare updated product object
//       const updatedProduct: Product = {
//         ...selectedProduct,
//         quantity: newQuantity,
//         buyPrice: selectedProduct.buyPrice || 0,
//         sellPrice: selectedProduct.sellPrice || selectedProduct.price || 0,
//       };

//       // Update product in Firebase
//       await updateProduct(user.uid, selectedProduct.id!, updatedProduct);

//       // Update local state
//       const updatedProducts = products.map(p =>
//         p.id === selectedProduct.id ? updatedProduct : p
//       );
//       setProducts(updatedProducts);

//       // Recalculate and save total inventory value
//       await recalcAndSaveTotals(updatedProducts);

//       toast({
//         title: "Success",
//         description: `Stock ${stockAction === 'add' ? 'added' : 'set'} successfully. New quantity: ${newQuantity}`
//       });

//       setStockOpen(false);
//       setStockQuantity("0");
//       setSelectedProduct(null);
//     } catch (error) {
//       console.error("[v0] Error updating stock:", error);
//       toast({
//         title: "Error",
//         description: "Failed to update stock",
//         variant: "destructive"
//       });
//     }
//   };

//   const openStockDialog = (product: Product, action: 'add' | 'set') => {
//     setSelectedProduct(product);
//     setStockAction(action);
//     setStockQuantity(action === 'add' ? '0' : (product.quantity || 0).toString());
//     setStockOpen(true);
//   };

//   const closeStockDialog = () => {
//     setStockOpen(false);
//     setSelectedProduct(null);
//     setStockQuantity("0");
//   };

//   return (
//     <div className="flex h-screen bg-white">
//       <Sidebar />
//       <main className="flex-1 md:ml-64 overflow-auto pt-16 md:pt-0 min-h-screen">
//         <div className="p-4 md:p-8 max-w-7xl mx-auto">
//           <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
//             <div>
//               <h1 className="text-2xl md:text-4xl font-bold text-black mb-2">
//                 Products Catalog
//               </h1>
//               <p className="text-gray-600 text-sm md:text-base">
//                 Add and manage your products
//               </p>
//             </div>
//             <Dialog open={open} onOpenChange={setOpen}>
//               <DialogTrigger asChild>
//                 <Button
//                   onClick={() => {
//                     setEditingId(null);
//                     setFormData({
//                       name: "",
//                       barcode: "",
//                       serialNumber: "",
//                       sellPrice: "",
//                       buyPrice: "",
//                     });
//                   }}
//                   className="bg-black hover:bg-gray-900 text-white border-0 w-full md:w-auto"
//                 >
//                   <Plus className="w-5 h-5 mr-2" />
//                   Add Product
//                 </Button>
//               </DialogTrigger>
//               {/* <DialogContent className={`bg-white border-gray-300 text-black w-full max-w-md ${isMobile ? 'max-h-[80vh] overflow-y-auto fixed bottom-0 rounded-t-2xl rounded-b-none' : ''}`}> */}
//               <DialogContent className={`bg-white border-gray-300 text-black w-full max-w-md ${isMobile ? 'max-h-[80vh] overflow-y-auto fixed top-66 rounded-lg' : ''}`}>
//                 <DialogHeader className={isMobile ? 'sticky top-0 bg-white pt-4 pb-2 border-b border-gray-200' : ''}>
//                   <DialogTitle className="text-xl text-black">
//                     {editingId ? "Edit Product" : "Add New Product"}
//                   </DialogTitle>
//                 </DialogHeader>
//                 <form onSubmit={handleSubmit} className={`space-y-4 ${isMobile ? 'pb-4' : ''}`}>
//                   <div>
//                     <label className="text-sm text-gray-700 mb-1 block">
//                       Product Name *
//                     </label>
//                     <Input
//                       placeholder="e.g., Super Biscuit"
//                       value={formData.name}
//                       onChange={(e) =>
//                         setFormData({ ...formData, name: e.target.value })
//                       }
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                       required
//                     />
//                   </div>
//                   <div>
//                     <label className="text-sm text-gray-700 mb-1 block">
//                       Barcode *
//                     </label>
//                     <Input
//                       placeholder="e.g., 123456789"
//                       value={formData.barcode}
//                       onChange={(e) =>
//                         setFormData({ ...formData, barcode: e.target.value })
//                       }
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                       required
//                     />
//                   </div>
//                   <div>
//                     <label className="text-sm text-gray-700 mb-1 block">
//                       Serial Number (Optional)
//                     </label>
//                     <Input
//                       placeholder="e.g., SKU123"
//                       value={formData.serialNumber}
//                       onChange={(e) =>
//                         setFormData({
//                           ...formData,
//                           serialNumber: e.target.value,
//                         })
//                       }
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                     />
//                   </div>
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                     <div>
//                       <label className="text-sm text-gray-700 mb-1 block">
//                         Buy Price (PKR) *
//                       </label>
//                       <Input
//                         type="number"
//                         placeholder="5000"
//                         value={formData.buyPrice}
//                         onChange={(e) =>
//                           setFormData({ ...formData, buyPrice: e.target.value })
//                         }
//                         className="bg-white border-gray-300 text-black placeholder-gray-400"
//                         required
//                         step="0.01"
//                         min="0"
//                       />
//                     </div>
//                     <div>
//                       <label className="text-sm text-gray-700 mb-1 block">
//                         Sell Price (PKR) *
//                       </label>
//                       <Input
//                         type="number"
//                         placeholder="7500"
//                         value={formData.sellPrice}
//                         onChange={(e) =>
//                           setFormData({
//                             ...formData,
//                             sellPrice: e.target.value,
//                           })
//                         }
//                         className="bg-white border-gray-300 text-black placeholder-gray-400"
//                         required
//                         step="0.01"
//                         min="0"
//                       />
//                     </div>
//                   </div>
//                   <Button
//                     type="submit"
//                     className={`w-full bg-black hover:bg-gray-900 text-white border-0 ${isMobile ? 'sticky bottom-0' : ''}`}
//                   >
//                     {editingId ? "Update Product" : "Create Product"}
//                   </Button>
//                 </form>
//               </DialogContent>
//             </Dialog>
//           </div>

//           {/* Total Value Summary Cards */}
//           {products.length > 0 && (
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
//               <Card className="bg-white border-gray-200">
//                 <CardContent className="p-4">
//                   <div className="flex justify-between items-center">
//                     <div>
//                       <p className="text-sm font-medium text-gray-600">Total Buy Value</p>
//                       <p className="text-2xl font-bold text-blue-600">PKR {totalBuyValue.toLocaleString()}</p>
//                       <p className="text-xs text-gray-500 mt-1">(Buy Price × Stock)</p>
//                     </div>
//                     <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
//                       <span className="text-blue-600 font-bold">B</span>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>

//               <Card className="bg-white border-gray-200">
//                 <CardContent className="p-4">
//                   <div className="flex justify-between items-center">
//                     <div>
//                       <p className="text-sm font-medium text-gray-600">Total Sell Value</p>
//                       <p className="text-2xl font-bold text-green-600">PKR {totalSellValue.toLocaleString()}</p>
//                       <p className="text-xs text-gray-500 mt-1">(Sell Price × Stock)</p>
//                     </div>
//                     <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
//                       <span className="text-green-600 font-bold">S</span>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             </div>
//           )}

//           {loading ? (
//             <div className="flex justify-center items-center h-64">
//               <div className="text-gray-600">Loading products...</div>
//             </div>
//           ) : products.length === 0 ? (
//             <Card className="bg-gray-50 border-gray-200">
//               <CardContent className="pt-12 text-center">
//                 <Barcode className="w-12 h-12 text-gray-400 mx-auto mb-4" />
//                 <p className="text-gray-600">
//                   No products yet. Add your first product to get started.
//                 </p>
//               </CardContent>
//             </Card>
//           ) : (
//             <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
//               <Table>
//                 <TableHeader className="bg-gray-100 border-b border-gray-200">
//                   <TableRow>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Product Name
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden sm:table-cell">
//                       Barcode
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden md:table-cell">
//                       Serial
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Stock
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Buy Price
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Sell Price
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Buy Value
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Sell Value
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Margin %
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden lg:table-cell">
//                       Added By
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Actions
//                     </TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {products.map((product) => {
//                     const sellPrice = product.sellPrice || product.price || 0;
//                     const buyPrice = product.buyPrice || 0;
//                     const stock = product.quantity || 0;
//                     const buyValue = buyPrice * stock;
//                     const sellValue = sellPrice * stock;
//                     const marginValue = buyPrice > 0 ? ((sellPrice - buyPrice) / buyPrice * 100) : 0;
//                     const margin = marginValue.toFixed(1);

//                     return (
//                       <TableRow
//                         key={product.id}
//                         className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
//                       >
//                         <TableCell className="text-black font-medium text-xs md:text-sm">
//                           {product.name}
//                         </TableCell>
//                         <TableCell className="text-gray-600 font-mono hidden sm:table-cell text-xs">
//                           {product.barcode}
//                         </TableCell>
//                         <TableCell className="text-gray-600 hidden md:table-cell text-xs">
//                           {product.serialNumber || "-"}
//                         </TableCell>
//                         <TableCell>
//                           <div className="flex items-center gap-2">
//                             <span className={`px-2 py-1 rounded text-xs font-semibold ${
//                               stock > 10 ? 'bg-green-100 text-green-700' :
//                               stock > 0 ? 'bg-yellow-100 text-yellow-700' :
//                               'bg-red-100 text-red-700'
//                             }`}>
//                               {stock}
//                             </span>
//                             <Button
//                               size="sm"
//                               variant="outline"
//                               onClick={() => openStockDialog(product, 'set')}
//                               className="border-gray-300 hover:bg-gray-100 hover:text-black p-1 h-6 w-6"
//                               title="Adjust Stock"
//                             >
//                               <Package className="w-3 h-3" />
//                             </Button>
//                           </div>
//                         </TableCell>
//                         <TableCell className="text-black text-xs md:text-sm">
//                           PKR {buyPrice.toLocaleString()}
//                         </TableCell>
//                         <TableCell className="text-black font-semibold text-xs md:text-sm">
//                           PKR {sellPrice.toLocaleString()}
//                         </TableCell>
//                         <TableCell className="text-blue-600 font-semibold text-xs md:text-sm">
//                           PKR {buyValue.toLocaleString()}
//                         </TableCell>
//                         <TableCell className="text-green-600 font-semibold text-xs md:text-sm">
//                           PKR {sellValue.toLocaleString()}
//                         </TableCell>
//                         <TableCell
//                           className={
//                             marginValue > 0
//                               ? "text-green-700 font-semibold text-xs md:text-sm"
//                               : marginValue < 0
//                               ? "text-red-700 font-semibold text-xs md:text-sm"
//                               : "text-black text-xs md:text-sm"
//                           }
//                         >
//                           {margin}%
//                         </TableCell>
//                         <TableCell className="text-gray-600 text-xs hidden lg:table-cell">
//                           {product.userEmail}
//                         </TableCell>
//                         <TableCell>
//                           <div className="flex gap-1 md:gap-2">
//                             <Button
//                               size="sm"
//                               variant="outline"
//                               onClick={() => handleEdit(product)}
//                               className="border-gray-300 hover:bg-gray-100 hover:text-black p-1 h-8 w-8"
//                             >
//                               <Edit2 className="w-4 h-4" />
//                             </Button>
//                             <Button
//                               size="sm"
//                               variant="destructive"
//                               onClick={() => handleDelete(product.id!)}
//                               className="bg-red-50 hover:bg-red-100 border-0 text-red-600 p-1 h-8 w-8"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </Button>
//                           </div>
//                         </TableCell>
//                       </TableRow>
//                     );
//                   })}
//                 </TableBody>
//               </Table>
//             </div>
//           )}

//           {/* Stock Update Dialog */}
//           <Dialog open={stockOpen} onOpenChange={closeStockDialog}>
//             <DialogContent className={`bg-white border-gray-300 text-black w-full max-w-md ${isMobile ? 'max-h-[80vh] overflow-y-auto fixed bottom-0 rounded-t-2xl rounded-b-none' : ''}`}>
//               <DialogHeader className={isMobile ? 'sticky top-0 bg-white pt-4 pb-2 border-b border-gray-200' : ''}>
//                 <DialogTitle className="text-xl text-black">
//                   {stockAction === 'add' ? 'Add Stock' : 'Set Stock'} - {selectedProduct?.name}
//                 </DialogTitle>
//               </DialogHeader>
//               <div className={`space-y-4 ${isMobile ? 'pb-4' : ''}`}>
//                 <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
//                   <p className="text-sm text-gray-700">
//                     Current Stock: <span className="font-semibold">{selectedProduct?.quantity || 0}</span>
//                   </p>
//                 </div>

//                 <div>
//                   <label className="text-sm text-gray-700 mb-2 block">
//                     {stockAction === 'add' ? 'Quantity to Add' : 'Set Stock To'}
//                   </label>
//                   <Input
//                     type="number"
//                     placeholder="0"
//                     value={stockQuantity}
//                     onChange={(e) => setStockQuantity(e.target.value)}
//                     className="bg-white border-gray-300 text-black placeholder-gray-400"
//                     min="0"
//                   />
//                 </div>

//                 {stockAction === 'add' && (
//                   <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
//                     <p className="text-sm text-blue-700">
//                       New stock will be: <span className="font-semibold">
//                         {(selectedProduct?.quantity || 0) + Number(stockQuantity)}
//                       </span>
//                     </p>
//                   </div>
//                 )}

//                 <div className="flex gap-2">
//                   <Button
//                     onClick={handleStockUpdate}
//                     className={`flex-1 bg-black hover:bg-gray-900 text-white border-0 ${isMobile ? 'sticky bottom-0' : ''}`}
//                   >
//                     {stockAction === 'add' ? 'Add Stock' : 'Set Stock'}
//                   </Button>
//                   <Button
//                     onClick={() => openStockDialog(selectedProduct!, 'add')}
//                     variant="outline"
//                     className="flex-1 border-gray-300"
//                   >
//                     {stockAction === 'add' ? 'Set Stock' : 'Add Stock'}
//                   </Button>
//                 </div>
//               </div>
//             </DialogContent>
//           </Dialog>
//         </div>
//       </main>
//     </div>
//   );
// }



//correct code without react toaster


// "use client";

// import { useEffect, useState } from "react";
// import { useAuthState } from "react-firebase-hooks/auth";
// import { auth } from "@/lib/firebase";
// import {
//   getProducts,
//   addProduct,
//   updateProduct,
//   deleteProduct,
//   updateStoreProfile,
//   Product,
// } from "@/lib/firebase-service";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
// import { Plus, Edit2, Trash2, Barcode, Package } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import Swal from "sweetalert2";

// export default function ProductsPage() {
//   const [user] = useAuthState(auth);
//   const { toast } = useToast();
//   const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [open, setOpen] = useState(false);
//   const [stockOpen, setStockOpen] = useState(false);
//   const [editingId, setEditingId] = useState<string | null>(null);
//   const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
//   const [formData, setFormData] = useState({
//     name: "",
//     barcode: "",
//     serialNumber: "",
//     sellPrice: "",
//     buyPrice: "",
//   });
//   const [stockQuantity, setStockQuantity] = useState("0");
//   const [stockAction, setStockAction] = useState<"add" | "set">("add");
//   const [totalBuyValue, setTotalBuyValue] = useState<number>(0);
//   const [totalSellValue, setTotalSellValue] = useState<number>(0);
//   const [isMobile, setIsMobile] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   // Detect mobile device and handle keyboard
//   useEffect(() => {
//     const checkMobile = () => {
//       setIsMobile(window.innerWidth < 768);
//     };

//     checkMobile();
//     window.addEventListener("resize", checkMobile);

//     // Handle keyboard show/hide on mobile
//     const handleResize = () => {
//       if (window.innerHeight < 500) {
//         // Keyboard is open
//         document.body.style.overflow = "hidden";
//       } else {
//         // Keyboard is closed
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
//         setProducts(data);
//         console.log("[v0] Products loaded:", data.length);

//         // Calculate totals with stock multiplication
//         const buyTotal = data.reduce((sum, product) => {
//           const buyPrice = product.buyPrice || 0;
//           const quantity = product.quantity || 0;
//           return sum + buyPrice * quantity;
//         }, 0);

//         const sellTotal = data.reduce((sum, product) => {
//           const sellPrice = product.sellPrice || product.price || 0;
//           const quantity = product.quantity || 0;
//           return sum + sellPrice * quantity;
//         }, 0);

//         setTotalBuyValue(buyTotal);
//         setTotalSellValue(sellTotal);

//         // Save to database
//         try {
//           await updateStoreProfile(user.uid, {
//             totalBuyValue: buyTotal,
//             totalSellValue: sellTotal,
//           });
//           console.log("[v0] Total values saved to database");
//         } catch (err) {
//           console.error("[v0] Failed to update total values:", err);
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

//   // Recalculate and save totals whenever products change
//   const recalcAndSaveTotals = async (productsList: Product[]) => {
//     const buyTotal = productsList.reduce((sum, product) => {
//       const buyPrice = product.buyPrice || 0;
//       const quantity = product.quantity || 0;
//       return sum + buyPrice * quantity;
//     }, 0);

//     const sellTotal = productsList.reduce((sum, product) => {
//       const sellPrice = product.sellPrice || product.price || 0;
//       const quantity = product.quantity || 0;
//       return sum + sellPrice * quantity;
//     }, 0);

//     setTotalBuyValue(buyTotal);
//     setTotalSellValue(sellTotal);

//     if (!user) return;

//     try {
//       await updateStoreProfile(user.uid, {
//         totalBuyValue: buyTotal,
//         totalSellValue: sellTotal,
//       });
//     } catch (err) {
//       console.error("[v0] Error saving total values:", err);
//     }
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!user || isSubmitting) return;

//     if (!formData.name || !formData.sellPrice || !formData.buyPrice) {
//       toast({
//         title: "Error",
//         description: "Please fill all required fields",
//         variant: "destructive",
//       });
//       return;
//     }

//     setIsSubmitting(true);

//     try {
//       const productData = {
//         name: formData.name,
//         barcode: formData.barcode || "",
//         serialNumber: formData.serialNumber,
//         sellPrice: Number(formData.sellPrice),
//         buyPrice: Number(formData.buyPrice),
//         quantity: 0,
//         userId: user.uid,
//       };

//       let updatedProducts: Product[];

//       if (editingId) {
//         await updateProduct(user.uid, editingId, productData);
//         updatedProducts = products.map((p) =>
//           p.id === editingId ? { ...p, ...productData } : p
//         );
//         setProducts(updatedProducts);

//         // Auto close SweetAlert after 2 seconds
//         Swal.fire({
//           title: "Success!",
//           text: "Product updated successfully",
//           icon: "success",
//           confirmButtonColor: "#000000",
//           timer: 2000,
//           showConfirmButton: false,
//         });
//       } else {
//         const newProduct = await addProduct(
//           productData,
//           user.email || undefined
//         );
//         updatedProducts = [...products, newProduct as Product];
//         setProducts(updatedProducts);

//         // Auto close SweetAlert after 2 seconds
//         Swal.fire({
//           title: "Success!",
//           text: "Product added successfully",
//           icon: "success",
//           confirmButtonColor: "#000000",
//           timer: 2000,
//           showConfirmButton: false,
//         });
//       }

//       // Recalculate and save totals
//       await recalcAndSaveTotals(updatedProducts);

//       setFormData({
//         name: "",
//         barcode: "",
//         serialNumber: "",
//         sellPrice: "",
//         buyPrice: "",
//       });
//       setEditingId(null);
//       setOpen(false);
//     } catch (error) {
//       console.error("[v0] Error saving product:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to save product",
//         icon: "error",
//         confirmButtonColor: "#000000",
//         timer: 3000,
//         showConfirmButton: false,
//       });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleEdit = (product: Product) => {
//     setFormData({
//       name: product.name,
//       barcode: product.barcode || "",
//       serialNumber: product.serialNumber || "",
//       sellPrice:
//         product.sellPrice?.toString() || product.price?.toString() || "",
//       buyPrice: product.buyPrice?.toString() || "",
//     });
//     setEditingId(product.id || null);
//     setOpen(true);
//   };

//   const handleDelete = async (productId: string) => {
//     if (!user) return;

//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "This product will be deleted permanently.",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#000000",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, delete it!",
//     });

//     if (!result.isConfirmed) return;

//     try {
//       await deleteProduct(user.uid, productId);
//       const updatedProducts = products.filter((p) => p.id !== productId);
//       setProducts(updatedProducts);

//       // Recalculate and save totals
//       await recalcAndSaveTotals(updatedProducts);

//       // Auto close SweetAlert after 2 seconds
//       Swal.fire({
//         title: "Deleted!",
//         text: "Product has been deleted.",
//         icon: "success",
//         confirmButtonColor: "#000000",
//         timer: 2000,
//         showConfirmButton: false,
//       });
//     } catch (error) {
//       console.error("[v0] Error deleting product:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to delete product",
//         icon: "error",
//         confirmButtonColor: "#000000",
//         timer: 3000,
//         showConfirmButton: false,
//       });
//     }
//   };

//   const handleStockUpdate = async () => {
//     if (
//       !user ||
//       !selectedProduct ||
//       stockQuantity === "" ||
//       Number(stockQuantity) < 0
//     ) {
//       toast({
//         title: "Error",
//         description: "Please enter a valid quantity",
//         variant: "destructive",
//       });
//       return;
//     }

//     try {
//       const currentQty = selectedProduct.quantity || 0;
//       const qtyChange = Number(stockQuantity);

//       let newQuantity;
//       if (stockAction === "add") {
//         newQuantity = currentQty + qtyChange;
//       } else {
//         // Set action - directly set the quantity
//         newQuantity = qtyChange;
//       }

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
//         buyPrice: selectedProduct.buyPrice || 0,
//         sellPrice: selectedProduct.sellPrice || selectedProduct.price || 0,
//       };

//       // Update product in Firebase
//       await updateProduct(user.uid, selectedProduct.id!, updatedProduct);

//       // Update local state
//       const updatedProducts = products.map((p) =>
//         p.id === selectedProduct.id ? updatedProduct : p
//       );
//       setProducts(updatedProducts);

//       // Recalculate and save total inventory value
//       await recalcAndSaveTotals(updatedProducts);

//       toast({
//         title: "Success",
//         description: `Stock ${
//           stockAction === "add" ? "added" : "set"
//         } successfully. New quantity: ${newQuantity}`,
//       });

//       setStockOpen(false);
//       setStockQuantity("0");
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

//   const openStockDialog = (product: Product, action: "add" | "set") => {
//     setSelectedProduct(product);
//     setStockAction(action);
//     setStockQuantity(
//       action === "add" ? "0" : (product.quantity || 0).toString()
//     );
//     setStockOpen(true);
//   };

//   const closeStockDialog = () => {
//     setStockOpen(false);
//     setSelectedProduct(null);
//     setStockQuantity("0");
//   };

//   return (
//     <div className="flex h-screen bg-white">
//       <Sidebar />
//       <main className="flex-1 md:ml-64 overflow-auto pt-16 md:pt-0 min-h-screen">
//         <div className="p-4 md:p-8 max-w-7xl mx-auto">
//           <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
//             <div>
//               <h1 className="text-2xl md:text-4xl font-bold text-black mb-2">
//                 Products Catalog
//               </h1>
//               <p className="text-gray-600 text-sm md:text-base">
//                 Add and manage your products
//               </p>
//             </div>
//             <Dialog open={open} onOpenChange={setOpen}>
//               <DialogTrigger asChild>
//                 <Button
//                   onClick={() => {
//                     setEditingId(null);
//                     setFormData({
//                       name: "",
//                       barcode: "",
//                       serialNumber: "",
//                       sellPrice: "",
//                       buyPrice: "",
//                     });
//                   }}
//                   className="bg-black hover:bg-gray-900 text-white border-0 w-full md:w-auto"
//                 >
//                   <Plus className="w-5 h-5 mr-2" />
//                   Add Product
//                 </Button>
//               </DialogTrigger>
//               {/* <DialogContent className={`bg-white border-gray-300 text-black w-full max-w-md ${isMobile ? 'max-h-[80vh] overflow-y-auto fixed top-4 rounded-lg' : ''}`}> */}
//               <DialogContent
//                 className={`bg-white border-gray-300 text-black w-full max-w-md ${
//                   isMobile
//                     ? "max-h-[80vh] overflow-y-auto fixed top-4 left-1/2 -translate-x-1/2 translate-y-0 rounded-lg"
//                     : ""
//                 }`}
//               >
//                 <DialogHeader
//                   className={
//                     isMobile
//                       ? "sticky top-0 bg-white pt-4 pb-2 border-b border-gray-200"
//                       : ""
//                   }
//                 >
//                   <DialogTitle className="text-xl text-black">
//                     {editingId ? "Edit Product" : "Add New Product"}
//                   </DialogTitle>
//                 </DialogHeader>
//                 <form
//                   onSubmit={handleSubmit}
//                   className={`space-y-4 ${isMobile ? "pb-4" : ""}`}
//                 >
//                   <div>
//                     <label className="text-sm text-gray-700 mb-1 block">
//                       Product Name *
//                     </label>
//                     <Input
//                       placeholder="e.g., Super Biscuit"
//                       value={formData.name}
//                       onChange={(e) =>
//                         setFormData({ ...formData, name: e.target.value })
//                       }
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                       required
//                     />
//                   </div>
//                   {/* <div>
//                     <label className="text-sm text-gray-700 mb-1 block">
//                       Barcode (Optional)
//                     </label>
//                     <Input
//                       placeholder="e.g., 123456789"
//                       value={formData.barcode}
//                       onChange={(e) =>
//                         setFormData({ ...formData, barcode: e.target.value })
//                       }
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                     />
//                   </div> */}
//                   <div>
//                     <label className="text-sm text-gray-700 mb-1 block">
//                       Serial Number (Optional)
//                     </label>
//                     <Input
//                       placeholder="e.g., SKU123"
//                       value={formData.serialNumber}
//                       onChange={(e) =>
//                         setFormData({
//                           ...formData,
//                           serialNumber: e.target.value,
//                         })
//                       }
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                     />
//                   </div>
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                     <div>
//                       <label className="text-sm text-gray-700 mb-1 block">
//                         Buy Price (PKR) *
//                       </label>
//                       <Input
//                         type="number"
//                         placeholder="5000"
//                         value={formData.buyPrice}
//                         onChange={(e) =>
//                           setFormData({ ...formData, buyPrice: e.target.value })
//                         }
//                         className="bg-white border-gray-300 text-black placeholder-gray-400"
//                         required
//                         step="0.01"
//                         min="0"
//                       />
//                     </div>
//                     <div>
//                       <label className="text-sm text-gray-700 mb-1 block">
//                         Sell Price (PKR) *
//                       </label>
//                       <Input
//                         type="number"
//                         placeholder="7500"
//                         value={formData.sellPrice}
//                         onChange={(e) =>
//                           setFormData({
//                             ...formData,
//                             sellPrice: e.target.value,
//                           })
//                         }
//                         className="bg-white border-gray-300 text-black placeholder-gray-400"
//                         required
//                         step="0.01"
//                         min="0"
//                       />
//                     </div>
//                   </div>
//                   <Button
//                     type="submit"
//                     disabled={isSubmitting}
//                     className={`w-full bg-black hover:bg-gray-900 text-white border-0 ${
//                       isMobile ? "sticky bottom-0" : ""
//                     } ${isSubmitting ? "opacity-50 cursor-not-allowed" : ""}`}
//                   >
//                     {isSubmitting
//                       ? "Saving..."
//                       : editingId
//                       ? "Update Product"
//                       : "Create Product"}
//                   </Button>
//                 </form>
//               </DialogContent>
//             </Dialog>
//           </div>

//           {/* Total Value Summary Cards */}
//           {products.length > 0 && (
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
//               <Card className="bg-white border-gray-200">
//                 <CardContent className="p-4">
//                   <div className="flex justify-between items-center">
//                     <div>
//                       <p className="text-sm font-medium text-gray-600">
//                         Total Buy Value
//                       </p>
//                       <p className="text-2xl font-bold text-blue-600">
//                         PKR {totalBuyValue.toLocaleString()}
//                       </p>
//                       <p className="text-xs text-gray-500 mt-1">
//                         (Buy Price × Stock)
//                       </p>
//                     </div>
//                     <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
//                       <span className="text-blue-600 font-bold">B</span>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>

//               <Card className="bg-white border-gray-200">
//                 <CardContent className="p-4">
//                   <div className="flex justify-between items-center">
//                     <div>
//                       <p className="text-sm font-medium text-gray-600">
//                         Total Sell Value
//                       </p>
//                       <p className="text-2xl font-bold text-green-600">
//                         PKR {totalSellValue.toLocaleString()}
//                       </p>
//                       <p className="text-xs text-gray-500 mt-1">
//                         (Sell Price × Stock)
//                       </p>
//                     </div>
//                     <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
//                       <span className="text-green-600 font-bold">S</span>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             </div>
//           )}

//           {loading ? (
//             <div className="flex justify-center items-center h-64">
//               <div className="text-gray-600">Loading products...</div>
//             </div>
//           ) : products.length === 0 ? (
//             <Card className="bg-gray-50 border-gray-200">
//               <CardContent className="pt-12 text-center">
//                 <Barcode className="w-12 h-12 text-gray-400 mx-auto mb-4" />
//                 <p className="text-gray-600">
//                   No products yet. Add your first product to get started.
//                 </p>
//               </CardContent>
//             </Card>
//           ) : (
//             <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
//               <Table>
//                 <TableHeader className="bg-gray-100 border-b border-gray-200">
//                   <TableRow>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Product Name
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden sm:table-cell">
//                       Barcode
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden md:table-cell">
//                       Serial
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Stock
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Buy Price
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Sell Price
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Buy Value
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Sell Value
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Margin %
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden lg:table-cell">
//                       Added By
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Actions
//                     </TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {products.map((product) => {
//                     const sellPrice = product.sellPrice || product.price || 0;
//                     const buyPrice = product.buyPrice || 0;
//                     const stock = product.quantity || 0;
//                     const buyValue = buyPrice * stock;
//                     const sellValue = sellPrice * stock;
//                     const marginValue =
//                       buyPrice > 0
//                         ? ((sellPrice - buyPrice) / buyPrice) * 100
//                         : 0;
//                     const margin = marginValue.toFixed(1);

//                     return (
//                       <TableRow
//                         key={product.id}
//                         className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
//                       >
//                         <TableCell className="text-black font-medium text-xs md:text-sm">
//                           {product.name}
//                         </TableCell>
//                         <TableCell className="text-gray-600 font-mono hidden sm:table-cell text-xs">
//                           {product.barcode || "-"}
//                         </TableCell>
//                         <TableCell className="text-gray-600 hidden md:table-cell text-xs">
//                           {product.serialNumber || "-"}
//                         </TableCell>
//                         <TableCell>
//                           <div className="flex items-center gap-2">
//                             <span
//                               className={`px-2 py-1 rounded text-xs font-semibold ${
//                                 stock > 10
//                                   ? "bg-green-100 text-green-700"
//                                   : stock > 0
//                                   ? "bg-yellow-100 text-yellow-700"
//                                   : "bg-red-100 text-red-700"
//                               }`}
//                             >
//                               {stock}
//                             </span>
//                             <Button
//                               size="sm"
//                               variant="outline"
//                               onClick={() => openStockDialog(product, "set")}
//                               className="border-gray-300 hover:bg-gray-100 hover:text-black p-1 h-6 w-6"
//                               title="Adjust Stock"
//                             >
//                               <Package className="w-3 h-3" />
//                             </Button>
//                           </div>
//                         </TableCell>
//                         <TableCell className="text-black text-xs md:text-sm">
//                           PKR {buyPrice.toLocaleString()}
//                         </TableCell>
//                         <TableCell className="text-black font-semibold text-xs md:text-sm">
//                           PKR {sellPrice.toLocaleString()}
//                         </TableCell>
//                         <TableCell className="text-blue-600 font-semibold text-xs md:text-sm">
//                           PKR {buyValue.toLocaleString()}
//                         </TableCell>
//                         <TableCell className="text-green-600 font-semibold text-xs md:text-sm">
//                           PKR {sellValue.toLocaleString()}
//                         </TableCell>
//                         <TableCell
//                           className={
//                             marginValue > 0
//                               ? "text-green-700 font-semibold text-xs md:text-sm"
//                               : marginValue < 0
//                               ? "text-red-700 font-semibold text-xs md:text-sm"
//                               : "text-black text-xs md:text-sm"
//                           }
//                         >
//                           {margin}%
//                         </TableCell>
//                         <TableCell className="text-gray-600 text-xs hidden lg:table-cell">
//                           {product.userEmail}
//                         </TableCell>
//                         <TableCell>
//                           <div className="flex gap-1 md:gap-2">
//                             <Button
//                               size="sm"
//                               variant="outline"
//                               onClick={() => handleEdit(product)}
//                               className="border-gray-300 hover:bg-gray-100 hover:text-black p-1 h-8 w-8"
//                             >
//                               <Edit2 className="w-4 h-4" />
//                             </Button>
//                             <Button
//                               size="sm"
//                               variant="destructive"
//                               onClick={() => handleDelete(product.id!)}
//                               className="bg-red-50 hover:bg-red-100 border-0 text-red-600 p-1 h-8 w-8"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </Button>
//                           </div>
//                         </TableCell>
//                       </TableRow>
//                     );
//                   })}
//                 </TableBody>
//               </Table>
//             </div>
//           )}

//           {/* Stock Update Dialog */}
//           <Dialog open={stockOpen} onOpenChange={closeStockDialog}>
//             <DialogContent
//               className={`bg-white border-gray-300 text-black w-full max-w-md
//     ${
//       isMobile
//         ? "max-h-[80vh] overflow-y-auto fixed top-4 left-1/2 -translate-x-1/2 translate-y-0 rounded-lg"
//         : ""
//     }`}
//             >
//               <DialogHeader
//                 className={
//                   isMobile
//                     ? "sticky top-0 bg-white pt-4 pb-2 border-b border-gray-200"
//                     : ""
//                 }
//               >
//                 <DialogTitle className="text-xl text-black">
//                   {stockAction === "add" ? "Add Stock" : "Set Stock"} -{" "}
//                   {selectedProduct?.name}
//                 </DialogTitle>
//               </DialogHeader>
//               <div className={`space-y-4 ${isMobile ? "pb-4" : ""}`}>
//                 <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
//                   <p className="text-sm text-gray-700">
//                     Current Stock:{" "}
//                     <span className="font-semibold">
//                       {selectedProduct?.quantity || 0}
//                     </span>
//                   </p>
//                 </div>

//                 <div>
//                   <label className="text-sm text-gray-700 mb-2 block">
//                     {stockAction === "add" ? "Quantity to Add" : "Set Stock To"}
//                   </label>
//                   <Input
//                     type="number"
//                     placeholder="0"
//                     value={stockQuantity}
//                     onChange={(e) => setStockQuantity(e.target.value)}
//                     className="bg-white border-gray-300 text-black placeholder-gray-400"
//                     min="0"
//                   />
//                 </div>

//                 {stockAction === "add" && (
//                   <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
//                     <p className="text-sm text-blue-700">
//                       New stock will be:{" "}
//                       <span className="font-semibold">
//                         {(selectedProduct?.quantity || 0) +
//                           Number(stockQuantity)}
//                       </span>
//                     </p>
//                   </div>
//                 )}

//                 <div className="flex gap-2">
//                   <Button
//                     onClick={handleStockUpdate}
//                     className={`flex-1 bg-black hover:bg-gray-900 text-white border-0 ${
//                       isMobile ? "sticky bottom-0" : ""
//                     }`}
//                   >
//                     {stockAction === "add" ? "Add Stock" : "Set Stock"}
//                   </Button>
//                   <Button
//                     onClick={() =>
//                       openStockDialog(
//                         selectedProduct!,
//                         stockAction === "add" ? "set" : "add"
//                       )
//                     }
//                     variant="outline"
//                     className="flex-1 border-gray-300"
//                   >
//                     {stockAction === "add" ? "Set Stock" : "Add Stock"}
//                   </Button>
//                 </div>
//               </div>
//             </DialogContent>
//           </Dialog>
//         </div>
//       </main>
//     </div>
//   );
// }










// "use client";

// import { useEffect, useState } from "react";
// import { useAuthState } from "react-firebase-hooks/auth";
// import { auth } from "@/lib/firebase";
// import {
//   getProducts,
//   addProduct,
//   updateProduct,
//   deleteProduct,
//   updateStoreProfile,
//   Product,
// } from "@/lib/firebase-service";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
// import { Plus, Edit2, Trash2, Barcode, Package } from "lucide-react";
// import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import Swal from "sweetalert2";

// export default function ProductsPage() {
//   const [user] = useAuthState(auth);
//   const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [open, setOpen] = useState(false);
//   const [stockOpen, setStockOpen] = useState(false);
//   const [editingId, setEditingId] = useState<string | null>(null);
//   const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
//   const [formData, setFormData] = useState({
//     name: "",
//     barcode: "",
//     serialNumber: "",
//     sellPrice: "",
//     buyPrice: "",
//   });
//   const [stockQuantity, setStockQuantity] = useState("0");
//   const [stockAction, setStockAction] = useState<"add" | "set">("add");
//   const [totalBuyValue, setTotalBuyValue] = useState<number>(0);
//   const [totalSellValue, setTotalSellValue] = useState<number>(0);
//   const [isMobile, setIsMobile] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   // Detect mobile device and handle keyboard
//   useEffect(() => {
//     const checkMobile = () => {
//       setIsMobile(window.innerWidth < 768);
//     };

//     checkMobile();
//     window.addEventListener("resize", checkMobile);

//     // Handle keyboard show/hide on mobile
//     const handleResize = () => {
//       if (window.innerHeight < 500) {
//         // Keyboard is open
//         document.body.style.overflow = "hidden";
//       } else {
//         // Keyboard is closed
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
//         setProducts(data);
//         console.log("[v0] Products loaded:", data.length);

//         // Calculate totals with stock multiplication
//         const buyTotal = data.reduce((sum, product) => {
//           const buyPrice = product.buyPrice || 0;
//           const quantity = product.quantity || 0;
//           return sum + buyPrice * quantity;
//         }, 0);

//         const sellTotal = data.reduce((sum, product) => {
//           const sellPrice = product.sellPrice || product.price || 0;
//           const quantity = product.quantity || 0;
//           return sum + sellPrice * quantity;
//         }, 0);

//         setTotalBuyValue(buyTotal);
//         setTotalSellValue(sellTotal);

//         // Save to database
//         try {
//           await updateStoreProfile(user.uid, {
//             totalBuyValue: buyTotal,
//             totalSellValue: sellTotal,
//           });
//           console.log("[v0] Total values saved to database");
//         } catch (err) {
//           console.error("[v0] Failed to update total values:", err);
//         }
//       } catch (error) {
//         console.error("[v0] Error fetching products:", error);
//         toast.error("Failed to load products");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, [user]);

//   // Recalculate and save totals whenever products change
//   const recalcAndSaveTotals = async (productsList: Product[]) => {
//     const buyTotal = productsList.reduce((sum, product) => {
//       const buyPrice = product.buyPrice || 0;
//       const quantity = product.quantity || 0;
//       return sum + buyPrice * quantity;
//     }, 0);

//     const sellTotal = productsList.reduce((sum, product) => {
//       const sellPrice = product.sellPrice || product.price || 0;
//       const quantity = product.quantity || 0;
//       return sum + sellPrice * quantity;
//     }, 0);

//     setTotalBuyValue(buyTotal);
//     setTotalSellValue(sellTotal);

//     if (!user) return;

//     try {
//       await updateStoreProfile(user.uid, {
//         totalBuyValue: buyTotal,
//         totalSellValue: sellTotal,
//       });
//     } catch (err) {
//       console.error("[v0] Error saving total values:", err);
//     }
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!user || isSubmitting) return;

//     if (!formData.name || !formData.sellPrice || !formData.buyPrice) {
//       toast.error("Please fill all required fields");
//       return;
//     }

//     setIsSubmitting(true);

//     try {
//       const productData = {
//         name: formData.name,
//         barcode: formData.barcode || "",
//         serialNumber: formData.serialNumber,
//         sellPrice: Number(formData.sellPrice),
//         buyPrice: Number(formData.buyPrice),
//         quantity: 0,
//         userId: user.uid,
//       };

//       let updatedProducts: Product[];

//       if (editingId) {
//         await updateProduct(user.uid, editingId, productData);
//         updatedProducts = products.map((p) =>
//           p.id === editingId ? { ...p, ...productData } : p
//         );
//         setProducts(updatedProducts);

//         // Auto close SweetAlert after 2 seconds
//         Swal.fire({
//           title: "Success!",
//           text: "Product updated successfully",
//           icon: "success",
//           confirmButtonColor: "#000000",
//           timer: 2000,
//           showConfirmButton: false,
//         });
//       } else {
//         const newProduct = await addProduct(
//           productData,
//           user.email || undefined
//         );
//         updatedProducts = [...products, newProduct as Product];
//         setProducts(updatedProducts);

//         // Auto close SweetAlert after 2 seconds
//         Swal.fire({
//           title: "Success!",
//           text: "Product added successfully",
//           icon: "success",
//           confirmButtonColor: "#000000",
//           timer: 2000,
//           showConfirmButton: false,
//         });
//       }

//       // Recalculate and save totals
//       await recalcAndSaveTotals(updatedProducts);

//       setFormData({
//         name: "",
//         barcode: "",
//         serialNumber: "",
//         sellPrice: "",
//         buyPrice: "",
//       });
//       setEditingId(null);
//       setOpen(false);
//     } catch (error) {
//       console.error("[v0] Error saving product:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to save product",
//         icon: "error",
//         confirmButtonColor: "#000000",
//         timer: 3000,
//         showConfirmButton: false,
//       });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleEdit = (product: Product) => {
//     setFormData({
//       name: product.name,
//       barcode: product.barcode || "",
//       serialNumber: product.serialNumber || "",
//       sellPrice:
//         product.sellPrice?.toString() || product.price?.toString() || "",
//       buyPrice: product.buyPrice?.toString() || "",
//     });
//     setEditingId(product.id || null);
//     setOpen(true);
//   };

//   const handleDelete = async (productId: string) => {
//     if (!user) return;

//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "This product will be deleted permanently.",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#000000",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, delete it!",
//     });

//     if (!result.isConfirmed) return;

//     try {
//       await deleteProduct(user.uid, productId);
//       const updatedProducts = products.filter((p) => p.id !== productId);
//       setProducts(updatedProducts);

//       // Recalculate and save totals
//       await recalcAndSaveTotals(updatedProducts);

//       // Auto close SweetAlert after 2 seconds
//       Swal.fire({
//         title: "Deleted!",
//         text: "Product has been deleted.",
//         icon: "success",
//         confirmButtonColor: "#000000",
//         timer: 2000,
//         showConfirmButton: false,
//       });
//     } catch (error) {
//       console.error("[v0] Error deleting product:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to delete product",
//         icon: "error",
//         confirmButtonColor: "#000000",
//         timer: 3000,
//         showConfirmButton: false,
//       });
//     }
//   };

//   const handleStockUpdate = async () => {
//     if (
//       !user ||
//       !selectedProduct ||
//       stockQuantity === "" ||
//       Number(stockQuantity) < 0
//     ) {
//       toast.error("Please enter a valid quantity");
//       return;
//     }

//     try {
//       const currentQty = selectedProduct.quantity || 0;
//       const qtyChange = Number(stockQuantity);

//       let newQuantity;
//       if (stockAction === "add") {
//         newQuantity = currentQty + qtyChange;
//       } else {
//         // Set action - directly set the quantity
//         newQuantity = qtyChange;
//       }

//       if (newQuantity < 0) {
//         toast.error("Stock cannot be negative");
//         return;
//       }

//       // Prepare updated product object
//       const updatedProduct: Product = {
//         ...selectedProduct,
//         quantity: newQuantity,
//         buyPrice: selectedProduct.buyPrice || 0,
//         sellPrice: selectedProduct.sellPrice || selectedProduct.price || 0,
//       };

//       // Update product in Firebase
//       await updateProduct(user.uid, selectedProduct.id!, updatedProduct);

//       // Update local state
//       const updatedProducts = products.map((p) =>
//         p.id === selectedProduct.id ? updatedProduct : p
//       );
//       setProducts(updatedProducts);

//       // Recalculate and save total inventory value
//       await recalcAndSaveTotals(updatedProducts);

//       toast.success(`Stock ${stockAction === "add" ? "added" : "set"} successfully. New quantity: ${newQuantity}`);

//       setStockOpen(false);
//       setStockQuantity("0");
//       setSelectedProduct(null);
//     } catch (error) {
//       console.error("[v0] Error updating stock:", error);
//       toast.error("Failed to update stock");
//     }
//   };

//   const openStockDialog = (product: Product, action: "add" | "set") => {
//     setSelectedProduct(product);
//     setStockAction(action);
//     setStockQuantity(
//       action === "add" ? "0" : (product.quantity || 0).toString()
//     );
//     setStockOpen(true);
//   };

//   const closeStockDialog = () => {
//     setStockOpen(false);
//     setSelectedProduct(null);
//     setStockQuantity("0");
//   };

//   return (
//     <div className="flex h-screen bg-white">
//       <Sidebar />
//       <main className="flex-1 md:ml-64 overflow-auto pt-16 md:pt-0 min-h-screen">
//         <div className="p-4 md:p-8 max-w-7xl mx-auto">
//           <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
//             <div>
//               <h1 className="text-2xl md:text-4xl font-bold text-black mb-2">
//                 Products Catalog
//               </h1>
//               <p className="text-gray-600 text-sm md:text-base">
//                 Add and manage your products
//               </p>
//             </div>
//             <Dialog open={open} onOpenChange={setOpen}>
//               <DialogTrigger asChild>
//                 <Button
//                   onClick={() => {
//                     setEditingId(null);
//                     setFormData({
//                       name: "",
//                       barcode: "",
//                       serialNumber: "",
//                       sellPrice: "",
//                       buyPrice: "",
//                     });
//                   }}
//                   className="bg-black hover:bg-gray-900 text-white border-0 w-full md:w-auto"
//                 >
//                   <Plus className="w-5 h-5 mr-2" />
//                   Add Product
//                 </Button>
//               </DialogTrigger>
//               <DialogContent
//                 className={`bg-white border-gray-300 text-black w-full max-w-md ${
//                   isMobile
//                     ? "max-h-[80vh] overflow-y-auto fixed top-4 left-1/2 -translate-x-1/2 translate-y-0 rounded-lg"
//                     : ""
//                 }`}
//               >
//                 <DialogHeader
//                   className={
//                     isMobile
//                       ? "sticky top-0 bg-white pt-4 pb-2 border-b border-gray-200"
//                       : ""
//                   }
//                 >
//                   <DialogTitle className="text-xl text-black">
//                     {editingId ? "Edit Product" : "Add New Product"}
//                   </DialogTitle>
//                 </DialogHeader>
//                 <form
//                   onSubmit={handleSubmit}
//                   className={`space-y-4 ${isMobile ? "pb-4" : ""}`}
//                 >
//                   <div>
//                     <label className="text-sm text-gray-700 mb-1 block">
//                       Product Name *
//                     </label>
//                     <Input
//                       placeholder="e.g., Super Biscuit"
//                       value={formData.name}
//                       onChange={(e) =>
//                         setFormData({ ...formData, name: e.target.value })
//                       }
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                       required
//                     />
//                   </div>
//                   <div>
//                     <label className="text-sm text-gray-700 mb-1 block">
//                       Serial Number (Optional)
//                     </label>
//                     <Input
//                       placeholder="e.g., SKU123"
//                       value={formData.serialNumber}
//                       onChange={(e) =>
//                         setFormData({
//                           ...formData,
//                           serialNumber: e.target.value,
//                         })
//                       }
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                     />
//                   </div>
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                     <div>
//                       <label className="text-sm text-gray-700 mb-1 block">
//                         Buy Price (PKR) *
//                       </label>
//                       <Input
//                         type="number"
//                         placeholder="5000"
//                         value={formData.buyPrice}
//                         onChange={(e) =>
//                           setFormData({ ...formData, buyPrice: e.target.value })
//                         }
//                         className="bg-white border-gray-300 text-black placeholder-gray-400"
//                         required
//                         step="0.01"
//                         min="0"
//                       />
//                     </div>
//                     <div>
//                       <label className="text-sm text-gray-700 mb-1 block">
//                         Sell Price (PKR) *
//                       </label>
//                       <Input
//                         type="number"
//                         placeholder="7500"
//                         value={formData.sellPrice}
//                         onChange={(e) =>
//                           setFormData({
//                             ...formData,
//                             sellPrice: e.target.value,
//                           })
//                         }
//                         className="bg-white border-gray-300 text-black placeholder-gray-400"
//                         required
//                         step="0.01"
//                         min="0"
//                       />
//                     </div>
//                   </div>
//                   <Button
//                     type="submit"
//                     disabled={isSubmitting}
//                     className={`w-full bg-black hover:bg-gray-900 text-white border-0 ${
//                       isMobile ? "sticky bottom-0" : ""
//                     } ${isSubmitting ? "opacity-50 cursor-not-allowed" : ""}`}
//                   >
//                     {isSubmitting
//                       ? "Saving..."
//                       : editingId
//                       ? "Update Product"
//                       : "Create Product"}
//                   </Button>
//                 </form>
//               </DialogContent>
//             </Dialog>
//           </div>

//           {/* Total Value Summary Cards */}
//           {products.length > 0 && (
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
//               <Card className="bg-white border-gray-200">
//                 <CardContent className="p-4">
//                   <div className="flex justify-between items-center">
//                     <div>
//                       <p className="text-sm font-medium text-gray-600">
//                         Total Buy Value
//                       </p>
//                       <p className="text-2xl font-bold text-blue-600">
//                         PKR {totalBuyValue.toLocaleString()}
//                       </p>
//                       <p className="text-xs text-gray-500 mt-1">
//                         (Buy Price × Stock)
//                       </p>
//                     </div>
//                     <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
//                       <span className="text-blue-600 font-bold">B</span>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>

//               <Card className="bg-white border-gray-200">
//                 <CardContent className="p-4">
//                   <div className="flex justify-between items-center">
//                     <div>
//                       <p className="text-sm font-medium text-gray-600">
//                         Total Sell Value
//                       </p>
//                       <p className="text-2xl font-bold text-green-600">
//                         PKR {totalSellValue.toLocaleString()}
//                       </p>
//                       <p className="text-xs text-gray-500 mt-1">
//                         (Sell Price × Stock)
//                       </p>
//                     </div>
//                     <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
//                       <span className="text-green-600 font-bold">S</span>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             </div>
//           )}

//           {loading ? (
//             <div className="flex justify-center items-center h-64">
//               <div className="text-gray-600">Loading products...</div>
//             </div>
//           ) : products.length === 0 ? (
//             <Card className="bg-gray-50 border-gray-200">
//               <CardContent className="pt-12 text-center">
//                 <Barcode className="w-12 h-12 text-gray-400 mx-auto mb-4" />
//                 <p className="text-gray-600">
//                   No products yet. Add your first product to get started.
//                 </p>
//               </CardContent>
//             </Card>
//           ) : (
//             <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
//               <Table>
//                 <TableHeader className="bg-gray-100 border-b border-gray-200">
//                   <TableRow>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Product Name
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden sm:table-cell">
//                       Barcode
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden md:table-cell">
//                       Serial
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Stock
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Buy Price
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Sell Price
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Buy Value
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Sell Value
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Margin %
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden lg:table-cell">
//                       Added By
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Actions
//                     </TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {products.map((product) => {
//                     const sellPrice = product.sellPrice || product.price || 0;
//                     const buyPrice = product.buyPrice || 0;
//                     const stock = product.quantity || 0;
//                     const buyValue = buyPrice * stock;
//                     const sellValue = sellPrice * stock;
//                     const marginValue =
//                       buyPrice > 0
//                         ? ((sellPrice - buyPrice) / buyPrice) * 100
//                         : 0;
//                     const margin = marginValue.toFixed(1);

//                     return (
//                       <TableRow
//                         key={product.id}
//                         className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
//                       >
//                         <TableCell className="text-black font-medium text-xs md:text-sm">
//                           {product.name}
//                         </TableCell>
//                         <TableCell className="text-gray-600 font-mono hidden sm:table-cell text-xs">
//                           {product.barcode || "-"}
//                         </TableCell>
//                         <TableCell className="text-gray-600 hidden md:table-cell text-xs">
//                           {product.serialNumber || "-"}
//                         </TableCell>
//                         <TableCell>
//                           <div className="flex items-center gap-2">
//                             <span
//                               className={`px-2 py-1 rounded text-xs font-semibold ${
//                                 stock > 10
//                                   ? "bg-green-100 text-green-700"
//                                   : stock > 0
//                                   ? "bg-yellow-100 text-yellow-700"
//                                   : "bg-red-100 text-red-700"
//                               }`}
//                             >
//                               {stock}
//                             </span>
//                             <Button
//                               size="sm"
//                               variant="outline"
//                               onClick={() => openStockDialog(product, "set")}
//                               className="border-gray-300 hover:bg-gray-100 hover:text-black p-1 h-6 w-6"
//                               title="Adjust Stock"
//                             >
//                               <Package className="w-3 h-3" />
//                             </Button>
//                           </div>
//                         </TableCell>
//                         <TableCell className="text-black text-xs md:text-sm">
//                           PKR {buyPrice.toLocaleString()}
//                         </TableCell>
//                         <TableCell className="text-black font-semibold text-xs md:text-sm">
//                           PKR {sellPrice.toLocaleString()}
//                         </TableCell>
//                         <TableCell className="text-blue-600 font-semibold text-xs md:text-sm">
//                           PKR {buyValue.toLocaleString()}
//                         </TableCell>
//                         <TableCell className="text-green-600 font-semibold text-xs md:text-sm">
//                           PKR {sellValue.toLocaleString()}
//                         </TableCell>
//                         <TableCell
//                           className={
//                             marginValue > 0
//                               ? "text-green-700 font-semibold text-xs md:text-sm"
//                               : marginValue < 0
//                               ? "text-red-700 font-semibold text-xs md:text-sm"
//                               : "text-black text-xs md:text-sm"
//                           }
//                         >
//                           {margin}%
//                         </TableCell>
//                         <TableCell className="text-gray-600 text-xs hidden lg:table-cell">
//                           {product.userEmail}
//                         </TableCell>
//                         <TableCell>
//                           <div className="flex gap-1 md:gap-2">
//                             <Button
//                               size="sm"
//                               variant="outline"
//                               onClick={() => handleEdit(product)}
//                               className="border-gray-300 hover:bg-gray-100 hover:text-black p-1 h-8 w-8"
//                             >
//                               <Edit2 className="w-4 h-4" />
//                             </Button>
//                             <Button
//                               size="sm"
//                               variant="destructive"
//                               onClick={() => handleDelete(product.id!)}
//                               className="bg-red-50 hover:bg-red-100 border-0 text-red-600 p-1 h-8 w-8"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </Button>
//                           </div>
//                         </TableCell>
//                       </TableRow>
//                     );
//                   })}
//                 </TableBody>
//               </Table>
//             </div>
//           )}

//           {/* Stock Update Dialog */}
//           <Dialog open={stockOpen} onOpenChange={closeStockDialog}>
//             <DialogContent
//               className={`bg-white border-gray-300 text-black w-full max-w-md
//     ${
//       isMobile
//         ? "max-h-[80vh] overflow-y-auto fixed top-4 left-1/2 -translate-x-1/2 translate-y-0 rounded-lg"
//         : ""
//     }`}
//             >
//               <DialogHeader
//                 className={
//                   isMobile
//                     ? "sticky top-0 bg-white pt-4 pb-2 border-b border-gray-200"
//                     : ""
//                 }
//               >
//                 <DialogTitle className="text-xl text-black">
//                   {stockAction === "add" ? "Add Stock" : "Set Stock"} -{" "}
//                   {selectedProduct?.name}
//                 </DialogTitle>
//               </DialogHeader>
//               <div className={`space-y-4 ${isMobile ? "pb-4" : ""}`}>
//                 <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
//                   <p className="text-sm text-gray-700">
//                     Current Stock:{" "}
//                     <span className="font-semibold">
//                       {selectedProduct?.quantity || 0}
//                     </span>
//                   </p>
//                 </div>

//                 <div>
//                   <label className="text-sm text-gray-700 mb-2 block">
//                     {stockAction === "add" ? "Quantity to Add" : "Set Stock To"}
//                   </label>
//                   <Input
//                     type="number"
//                     placeholder="0"
//                     value={stockQuantity}
//                     onChange={(e) => setStockQuantity(e.target.value)}
//                     className="bg-white border-gray-300 text-black placeholder-gray-400"
//                     min="0"
//                   />
//                 </div>

//                 {stockAction === "add" && (
//                   <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
//                     <p className="text-sm text-blue-700">
//                       New stock will be:{" "}
//                       <span className="font-semibold">
//                         {(selectedProduct?.quantity || 0) +
//                           Number(stockQuantity)}
//                       </span>
//                     </p>
//                   </div>
//                 )}

//                 <div className="flex gap-2">
//                   <Button
//                     onClick={handleStockUpdate}
//                     className={`flex-1 bg-black hover:bg-gray-900 text-white border-0 ${
//                       isMobile ? "sticky bottom-0" : ""
//                     }`}
//                   >
//                     {stockAction === "add" ? "Add Stock" : "Set Stock"}
//                   </Button>
//                   <Button
//                     onClick={() =>
//                       openStockDialog(
//                         selectedProduct!,
//                         stockAction === "add" ? "set" : "add"
//                       )
//                     }
//                     variant="outline"
//                     className="flex-1 border-gray-300"
//                   >
//                     {stockAction === "add" ? "Set Stock" : "Add Stock"}
//                   </Button>
//                 </div>
//               </div>
//             </DialogContent>
//           </Dialog>

//           {/* React Toastify Container */}
//           <ToastContainer
//             position="top-right"
//             autoClose={3000}
//             hideProgressBar={false}
//             newestOnTop={false}
//             closeOnClick
//             rtl={false}
//             pauseOnFocusLoss
//             draggable
//             pauseOnHover
//             theme="light"
//           />
//         </div>
//       </main>
//     </div>
//   );
// }

































"use client";

import { useEffect, useState, useMemo } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "@/lib/firebase";
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  updateStoreProfile,
  Product,
} from "@/lib/firebase-service";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sidebar } from "@/components/sidebar";
import { 
  Plus, 
  Edit2, 
  Trash2, 
  Barcode, 
  Package, 
  Download,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Filter,
  FileSpreadsheet,
  FileText,
  Users,
  TrendingUp,
  Package2,
  DollarSign,
  Calendar
} from "lucide-react";
import Swal from "sweetalert2";
import * as XLSX from 'xlsx';

// Types for sorting
type SortField = 'name' | 'buyPrice' | 'sellPrice' | 'quantity' | 'buyValue' | 'sellValue' | 'margin';
type SortDirection = 'asc' | 'desc';

// Export history type
interface ExportHistory {
  timestamp: Date;
  exportType: string;
  totalProducts: number;
  totalStock: number;
  totalBuyValue: number;
  totalSellValue: number;
}

// Export options type
interface ExportOptions {
  includeHeaders: boolean;
  includeSummary: boolean;
  includeTimestamp: boolean;
  format: 'xlsx' | 'csv';
}

export default function ProductsPage() {
  const [user] = useAuthState(auth);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [stockOpen, setStockOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    barcode: "",
    serialNumber: "",
    sellPrice: "",
    buyPrice: "",
  });
  const [stockQuantity, setStockQuantity] = useState("0");
  const [stockAction, setStockAction] = useState<"add" | "set">("add");
  const [totalBuyValue, setTotalBuyValue] = useState<number>(0);
  const [totalSellValue, setTotalSellValue] = useState<number>(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // New state variables
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [exportHistory, setExportHistory] = useState<ExportHistory[]>([]);
  const [isExporting, setIsExporting] = useState(false);
  const [exportOptions, setExportOptions] = useState<ExportOptions>({
    includeHeaders: true,
    includeSummary: true,
    includeTimestamp: true,
    format: 'xlsx'
  });
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [selectedExportType, setSelectedExportType] = useState<'all' | 'name' | 'price' | 'stock' | 'user'>('all');

  // Detect mobile device and handle keyboard
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    // Handle keyboard show/hide on mobile
    const handleResize = () => {
      if (window.innerHeight < 500) {
        // Keyboard is open
        document.body.style.overflow = "hidden";
      } else {
        // Keyboard is closed
        document.body.style.overflow = "auto";
      }
    };

    window.addEventListener("resize", handleResize);

    // Load export history from localStorage
    const savedHistory = localStorage.getItem('productExportHistory');
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory);
        setExportHistory(parsed.map((item: any) => ({
          ...item,
          timestamp: new Date(item.timestamp)
        })));
      } catch (err) {
        console.error("Failed to parse export history:", err);
      }
    }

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
        setProducts(data);
        console.log("[v0] Products loaded:", data.length);

        // Calculate totals with stock multiplication
        const buyTotal = data.reduce((sum, product) => {
          const buyPrice = product.buyPrice || 0;
          const quantity = product.quantity || 0;
          return sum + buyPrice * quantity;
        }, 0);

        const sellTotal = data.reduce((sum, product) => {
          const sellPrice = product.sellPrice || product.price || 0;
          const quantity = product.quantity || 0;
          return sum + sellPrice * quantity;
        }, 0);

        setTotalBuyValue(buyTotal);
        setTotalSellValue(sellTotal);

        // Save to database
        try {
          await updateStoreProfile(user.uid, {
            totalBuyValue: buyTotal,
            totalSellValue: sellTotal,
          });
          console.log("[v0] Total values saved to database");
        } catch (err) {
          console.error("[v0] Failed to update total values:", err);
        }
      } catch (error) {
        console.error("[v0] Error fetching products:", error);
        showAlert("Error", "Failed to load products", "error");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [user]);

  // Sort products based on selected field and direction
  const sortedProducts = useMemo(() => {
    return [...products].sort((a, b) => {
      let aValue: any;
      let bValue: any;

      switch (sortField) {
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'buyPrice':
          aValue = a.buyPrice || 0;
          bValue = b.buyPrice || 0;
          break;
        case 'sellPrice':
          aValue = a.sellPrice || a.price || 0;
          bValue = b.sellPrice || b.price || 0;
          break;
        case 'quantity':
          aValue = a.quantity || 0;
          bValue = b.quantity || 0;
          break;
        case 'buyValue':
          aValue = (a.buyPrice || 0) * (a.quantity || 0);
          bValue = (b.buyPrice || 0) * (b.quantity || 0);
          break;
        case 'sellValue':
          aValue = (a.sellPrice || a.price || 0) * (a.quantity || 0);
          bValue = (b.sellPrice || b.price || 0) * (b.quantity || 0);
          break;
        case 'margin':
          const aBuy = a.buyPrice || 0;
          const aSell = a.sellPrice || a.price || 0;
          const bBuy = b.buyPrice || 0;
          const bSell = b.sellPrice || b.price || 0;
          aValue = aBuy > 0 ? ((aSell - aBuy) / aBuy) * 100 : 0;
          bValue = bBuy > 0 ? ((bSell - bBuy) / bBuy) * 100 : 0;
          break;
        default:
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
      }

      if (sortDirection === 'asc') {
        return aValue > bValue ? 1 : aValue < bValue ? -1 : 0;
      } else {
        return aValue < bValue ? 1 : aValue > bValue ? -1 : 0;
      }
    });
  }, [products, sortField, sortDirection]);

  // Handle sort
  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  // Get sort icon
  const getSortIcon = (field: SortField) => {
    if (sortField !== field) return <ArrowUpDown className="w-4 h-4" />;
    return sortDirection === 'asc' ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />;
  };

  // Recalculate and save totals whenever products change
  const recalcAndSaveTotals = async (productsList: Product[]) => {
    const buyTotal = productsList.reduce((sum, product) => {
      const buyPrice = product.buyPrice || 0;
      const quantity = product.quantity || 0;
      return sum + buyPrice * quantity;
    }, 0);

    const sellTotal = productsList.reduce((sum, product) => {
      const sellPrice = product.sellPrice || product.price || 0;
      const quantity = product.quantity || 0;
      return sum + sellPrice * quantity;
    }, 0);

    setTotalBuyValue(buyTotal);
    setTotalSellValue(sellTotal);

    if (!user) return;

    try {
      await updateStoreProfile(user.uid, {
        totalBuyValue: buyTotal,
        totalSellValue: sellTotal,
      });
    } catch (err) {
      console.error("[v0] Error saving total values:", err);
    }
  };

  // Show alert function (replaces toast)
  const showAlert = (title: string, text: string, icon: 'success' | 'error' | 'warning' | 'info' = 'info') => {
    Swal.fire({
      title,
      text,
      icon,
      confirmButtonColor: "#000000",
      timer: icon === 'error' ? 4000 : 3000,
      showConfirmButton: false,
      toast: true,
      position: 'top-end',
      timerProgressBar: true,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || isSubmitting) return;

    if (!formData.name || !formData.sellPrice || !formData.buyPrice) {
      showAlert("Error", "Please fill all required fields", "error");
      return;
    }

    setIsSubmitting(true);

    try {
      const productData = {
        name: formData.name,
        barcode: formData.barcode || "",
        serialNumber: formData.serialNumber,
        sellPrice: Number(formData.sellPrice),
        buyPrice: Number(formData.buyPrice),
        quantity: 0,
        userId: user.uid,
      };

      let updatedProducts: Product[];

      if (editingId) {
        await updateProduct(user.uid, editingId, productData);
        updatedProducts = products.map((p) =>
          p.id === editingId ? { ...p, ...productData } : p
        );
        setProducts(updatedProducts);

        showAlert("Success", "Product updated successfully", "success");
      } else {
        const newProduct = await addProduct(
          productData,
          user.email || undefined
        );
        updatedProducts = [...products, newProduct as Product];
        setProducts(updatedProducts);

        showAlert("Success", "Product added successfully", "success");
      }

      // Recalculate and save totals
      await recalcAndSaveTotals(updatedProducts);

      setFormData({
        name: "",
        barcode: "",
        serialNumber: "",
        sellPrice: "",
        buyPrice: "",
      });
      setEditingId(null);
      setOpen(false);
    } catch (error) {
      console.error("[v0] Error saving product:", error);
      showAlert("Error", "Failed to save product", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (product: Product) => {
    setFormData({
      name: product.name,
      barcode: product.barcode || "",
      serialNumber: product.serialNumber || "",
      sellPrice:
        product.sellPrice?.toString() || product.price?.toString() || "",
      buyPrice: product.buyPrice?.toString() || "",
    });
    setEditingId(product.id || null);
    setOpen(true);
  };

  const handleDelete = async (productId: string) => {
    if (!user) return;

    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This product will be deleted permanently.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#000000",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (!result.isConfirmed) return;

    try {
      await deleteProduct(user.uid, productId);
      const updatedProducts = products.filter((p) => p.id !== productId);
      setProducts(updatedProducts);

      // Recalculate and save totals
      await recalcAndSaveTotals(updatedProducts);

      showAlert("Deleted", "Product has been deleted", "success");
    } catch (error) {
      console.error("[v0] Error deleting product:", error);
      showAlert("Error", "Failed to delete product", "error");
    }
  };

  const handleStockUpdate = async () => {
    if (
      !user ||
      !selectedProduct ||
      stockQuantity === "" ||
      Number(stockQuantity) < 0
    ) {
      showAlert("Error", "Please enter a valid quantity", "error");
      return;
    }

    try {
      const currentQty = selectedProduct.quantity || 0;
      const qtyChange = Number(stockQuantity);

      let newQuantity;
      if (stockAction === "add") {
        newQuantity = currentQty + qtyChange;
      } else {
        // Set action - directly set the quantity
        newQuantity = qtyChange;
      }

      if (newQuantity < 0) {
        showAlert("Error", "Stock cannot be negative", "error");
        return;
      }

      // Prepare updated product object
      const updatedProduct: Product = {
        ...selectedProduct,
        quantity: newQuantity,
        buyPrice: selectedProduct.buyPrice || 0,
        sellPrice: selectedProduct.sellPrice || selectedProduct.price || 0,
      };

      // Update product in Firebase
      await updateProduct(user.uid, selectedProduct.id!, updatedProduct);

      // Update local state
      const updatedProducts = products.map((p) =>
        p.id === selectedProduct.id ? updatedProduct : p
      );
      setProducts(updatedProducts);

      // Recalculate and save total inventory value
      await recalcAndSaveTotals(updatedProducts);

      showAlert(
        "Success", 
        `Stock ${stockAction === "add" ? "added" : "set"} successfully. New quantity: ${newQuantity}`,
        "success"
      );

      setStockOpen(false);
      setStockQuantity("0");
      setSelectedProduct(null);
    } catch (error) {
      console.error("[v0] Error updating stock:", error);
      showAlert("Error", "Failed to update stock", "error");
    }
  };

  const openStockDialog = (product: Product, action: "add" | "set") => {
    setSelectedProduct(product);
    setStockAction(action);
    setStockQuantity(
      action === "add" ? "0" : (product.quantity || 0).toString()
    );
    setStockOpen(true);
  };

  const closeStockDialog = () => {
    setStockOpen(false);
    setSelectedProduct(null);
    setStockQuantity("0");
  };

  // Helper function to get sorted data based on export type
  const getSortedDataForExport = (exportType: string) => {
    const data = [...products];
    
    switch (exportType) {
      case 'name':
        return data.sort((a, b) => a.name.localeCompare(b.name));
      
      case 'price':
        return data.sort((a, b) => {
          const aPrice = a.sellPrice || a.price || 0;
          const bPrice = b.sellPrice || b.price || 0;
          return bPrice - aPrice; // Highest price first
        });
      
      case 'stock':
        return data.sort((a, b) => (b.quantity || 0) - (a.quantity || 0)); // Highest stock first
      
      case 'user':
        // Group by user email and sort
        return data.sort((a, b) => {
          const aUser = a.userEmail || 'Unknown';
          const bUser = b.userEmail || 'Unknown';
          return aUser.localeCompare(bUser);
        });
      
      default:
        return data; // 'all' - no sorting
    }
  };

  // Generate filename based on export type
  const generateFilename = (exportType: string) => {
    const timestamp = new Date().toISOString().split('T')[0];
    const time = new Date().toTimeString().split(' ')[0].replace(/:/g, '-');
    
    const typeMap: Record<string, string> = {
      'all': 'all_products',
      'name': 'products_sorted_by_name',
      'price': 'products_sorted_by_price',
      'stock': 'products_sorted_by_stock',
      'user': 'products_sorted_by_user'
    };
    
    return `${typeMap[exportType]}_${timestamp}_${time}`;
  };

  // Get export type display name
  const getExportTypeName = (exportType: string) => {
    const typeMap: Record<string, string> = {
      'all': 'All Products',
      'name': 'Name-wise',
      'price': 'Price-wise',
      'stock': 'Stock-wise',
      'user': 'User-wise'
    };
    
    return typeMap[exportType] || exportType;
  };

  // Export to Excel function with different sorting options
  const exportToExcel = async (exportType: string = 'all') => {
    if (products.length === 0) {
      showAlert("Warning", "No products to export", "warning");
      return;
    }

    setIsExporting(true);
    
    try {
      // Get sorted data based on export type
      const sortedData = getSortedDataForExport(exportType);
      
      // Prepare data for export
      const exportData = sortedData.map(product => {
        const sellPrice = product.sellPrice || product.price || 0;
        const buyPrice = product.buyPrice || 0;
        const stock = product.quantity || 0;
        const buyValue = buyPrice * stock;
        const sellValue = sellPrice * stock;
        const margin = buyPrice > 0 ? ((sellPrice - buyPrice) / buyPrice) * 100 : 0;

        return {
          'Product Name': product.name,
          'Barcode': product.barcode || '',
          'Serial Number': product.serialNumber || '',
          'Buy Price (PKR)': buyPrice,
          'Sell Price (PKR)': sellPrice,
          'Current Stock': stock,
          'Buy Value (PKR)': buyValue,
          'Sell Value (PKR)': sellValue,
          'Margin %': `${margin.toFixed(1)}%`,
          'Added By': product.userEmail || 'Unknown',
          'Last Updated': product.updatedAt ? new Date(product.updatedAt).toLocaleString() : 'N/A'
        };
      });

      // Create worksheet
      const ws = XLSX.utils.json_to_sheet(exportData);

      // Add summary information if enabled
      if (exportOptions.includeSummary) {
        const summaryData = [
          ['PRODUCTS EXPORT SUMMARY'],
          ['Export Type:', getExportTypeName(exportType)],
          ['Export Date:', new Date().toLocaleString()],
          ['Total Products:', products.length],
          ['Total Stock Value (Buy):', `PKR ${totalBuyValue.toLocaleString()}`],
          ['Total Stock Value (Sell):', `PKR ${totalSellValue.toLocaleString()}`],
          ['Total Items in Stock:', products.reduce((sum, p) => sum + (p.quantity || 0), 0)],
          ['Average Buy Price:', `PKR ${(products.reduce((sum, p) => sum + (p.buyPrice || 0), 0) / products.length).toFixed(2)}`],
          ['Average Sell Price:', `PKR ${(products.reduce((sum, p) => sum + (p.sellPrice || p.price || 0), 0) / products.length).toFixed(2)}`],
          [''],
          ['Note: This export is sorted by ' + exportType]
        ];

        XLSX.utils.sheet_add_aoa(ws, summaryData, { origin: -1 });
      }

      // Auto-size columns
      const wscols = [
        { wch: 25 }, // Product Name
        { wch: 15 }, // Barcode
        { wch: 15 }, // Serial Number
        { wch: 12 }, // Buy Price
        { wch: 12 }, // Sell Price
        { wch: 12 }, // Stock
        { wch: 15 }, // Buy Value
        { wch: 15 }, // Sell Value
        { wch: 10 }, // Margin
        { wch: 20 }, // Added By
        { wch: 20 }, // Last Updated
      ];
      ws['!cols'] = wscols;

      // Create workbook
      const wb = XLSX.utils.book_new();
      const sheetName = getExportTypeName(exportType).substring(0, 31); // Excel sheet name limit
      XLSX.utils.book_append_sheet(wb, ws, sheetName);

      // Generate filename
      const filename = `${generateFilename(exportType)}.${exportOptions.format}`;

      // Save file
      if (exportOptions.format === 'xlsx') {
        XLSX.writeFile(wb, filename);
      } else {
        // For CSV
        const csv = XLSX.utils.sheet_to_csv(ws);
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = filename;
        link.click();
      }

      // Add to export history
      const newExportRecord: ExportHistory = {
        timestamp: new Date(),
        exportType: getExportTypeName(exportType),
        totalProducts: products.length,
        totalStock: products.reduce((sum, p) => sum + (p.quantity || 0), 0),
        totalBuyValue,
        totalSellValue
      };

      const updatedHistory = [newExportRecord, ...exportHistory].slice(0, 20); // Keep last 20 exports
      setExportHistory(updatedHistory);
      localStorage.setItem('productExportHistory', JSON.stringify(updatedHistory));

      showAlert(
        "Success", 
        `Exported ${products.length} products (${getExportTypeName(exportType)}) to ${filename}`,
        "success"
      );
      
      setShowExportDialog(false);
    } catch (error) {
      console.error("Error exporting to Excel:", error);
      showAlert("Error", "Failed to export products", "error");
    } finally {
      setIsExporting(false);
    }
  };

  // Quick export functions
  const quickExport = (type: 'all' | 'name' | 'price' | 'stock' | 'user') => {
    setSelectedExportType(type);
    exportToExcel(type);
  };

  // Export with custom options
  const handleCustomExport = () => {
    if (!selectedExportType) {
      showAlert("Warning", "Please select an export type", "warning");
      return;
    }
    exportToExcel(selectedExportType);
  };

  // Sort dropdown component
  const SortDropdown = () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="ml-2 border-gray-300">
          <Filter className="w-4 h-4 mr-2" />
          Sort: {sortField.charAt(0).toUpperCase() + sortField.slice(1)} {sortDirection === 'asc' ? '↑' : '↓'}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => handleSort('name')}>
          <span className="flex items-center gap-2">
            Name {sortField === 'name' && (sortDirection === 'asc' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />)}
          </span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleSort('buyPrice')}>
          <span className="flex items-center gap-2">
            Buy Price {sortField === 'buyPrice' && (sortDirection === 'asc' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />)}
          </span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleSort('sellPrice')}>
          <span className="flex items-center gap-2">
            Sell Price {sortField === 'sellPrice' && (sortDirection === 'asc' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />)}
          </span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleSort('quantity')}>
          <span className="flex items-center gap-2">
            Stock {sortField === 'quantity' && (sortDirection === 'asc' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />)}
          </span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleSort('buyValue')}>
          <span className="flex items-center gap-2">
            Buy Value {sortField === 'buyValue' && (sortDirection === 'asc' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />)}
          </span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleSort('sellValue')}>
          <span className="flex items-center gap-2">
            Sell Value {sortField === 'sellValue' && (sortDirection === 'asc' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />)}
          </span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleSort('margin')}>
          <span className="flex items-center gap-2">
            Margin % {sortField === 'margin' && (sortDirection === 'asc' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />)}
          </span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <div className="flex h-screen bg-white">
      <Sidebar />
      <main className="flex-1 md:ml-64 overflow-auto pt-16 md:pt-0 min-h-screen">
        <div className="p-4 md:p-8 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h1 className="text-2xl md:text-4xl font-bold text-black mb-2">
                Products Catalog
              </h1>
              <p className="text-gray-600 text-sm md:text-base">
                Add and manage your products
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
              <div className="flex gap-2 mb-2 sm:mb-0">
                <SortDropdown />
                <Dialog open={open} onOpenChange={setOpen}>
                  <DialogTrigger asChild>
                    <Button
                      onClick={() => {
                        setEditingId(null);
                        setFormData({
                          name: "",
                          barcode: "",
                          serialNumber: "",
                          sellPrice: "",
                          buyPrice: "",
                        });
                      }}
                      className="bg-black hover:bg-gray-900 text-white border-0"
                    >
                      <Plus className="w-5 h-5 mr-2" />
                      Add Product
                    </Button>
                  </DialogTrigger>
                </Dialog>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="border-gray-300 bg-white hover:bg-gray-50">
                    <Download className="w-5 h-5 mr-2" />
                    Export
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel className="font-semibold">
                    Quick Export
                  </DropdownMenuLabel>
                  <DropdownMenuItem onClick={() => quickExport('all')}>
                    <FileSpreadsheet className="w-4 h-4 mr-2" />
                    All Products
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => quickExport('name')}>
                    <FileText className="w-4 h-4 mr-2" />
                    Name-wise
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => quickExport('price')}>
                    <DollarSign className="w-4 h-4 mr-2" />
                    Price-wise
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => quickExport('stock')}>
                    <Package2 className="w-4 h-4 mr-2" />
                    Stock-wise
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => quickExport('user')}>
                    <Users className="w-4 h-4 mr-2" />
                    User-wise
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => setShowExportDialog(true)}>
                    <FileSpreadsheet className="w-4 h-4 mr-2" />
                    Custom Export...
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Dialog for Add/Edit Product */}
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent
              className={`bg-white border-gray-300 text-black w-full max-w-md ${
                isMobile
                  ? "max-h-[80vh] overflow-y-auto fixed top-4 left-1/2 -translate-x-1/2 translate-y-0 rounded-lg"
                  : ""
              }`}
            >
              <DialogHeader
                className={
                  isMobile
                    ? "sticky top-0 bg-white pt-4 pb-2 border-b border-gray-200"
                    : ""
                }
              >
                <DialogTitle className="text-xl text-black">
                  {editingId ? "Edit Product" : "Add New Product"}
                </DialogTitle>
              </DialogHeader>
              <form
                onSubmit={handleSubmit}
                className={`space-y-4 ${isMobile ? "pb-4" : ""}`}
              >
                <div>
                  <label className="text-sm text-gray-700 mb-1 block">
                    Product Name *
                  </label>
                  <Input
                    placeholder="e.g., Super Biscuit"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="bg-white border-gray-300 text-black placeholder-gray-400"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-700 mb-1 block">
                    Serial Number (Optional)
                  </label>
                  <Input
                    placeholder="e.g., SKU123"
                    value={formData.serialNumber}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        serialNumber: e.target.value,
                      })
                    }
                    className="bg-white border-gray-300 text-black placeholder-gray-400"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-700 mb-1 block">
                      Buy Price (PKR) *
                    </label>
                    <Input
                      type="number"
                      placeholder="5000"
                      value={formData.buyPrice}
                      onChange={(e) =>
                        setFormData({ ...formData, buyPrice: e.target.value })
                      }
                      className="bg-white border-gray-300 text-black placeholder-gray-400"
                      required
                      step="0.01"
                      min="0"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-700 mb-1 block">
                      Sell Price (PKR) *
                    </label>
                    <Input
                      type="number"
                      placeholder="7500"
                      value={formData.sellPrice}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          sellPrice: e.target.value,
                        })
                      }
                      className="bg-white border-gray-300 text-black placeholder-gray-400"
                      required
                      step="0.01"
                      min="0"
                    />
                  </div>
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full bg-black hover:bg-gray-900 text-white border-0 ${
                    isMobile ? "sticky bottom-0" : ""
                  } ${isSubmitting ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  {isSubmitting
                    ? "Saving..."
                    : editingId
                    ? "Update Product"
                    : "Create Product"}
                </Button>
              </form>
            </DialogContent>
          </Dialog>

          {/* Export Dialog */}
          <Dialog open={showExportDialog} onOpenChange={setShowExportDialog}>
            <DialogContent className="bg-white border-gray-300 text-black max-w-md">
              <DialogHeader>
                <DialogTitle className="text-xl text-black flex items-center gap-2">
                  <FileSpreadsheet className="w-5 h-5" />
                  Export Products
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-6">
                {/* Export Type Selection */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-gray-700">
                    Export Type
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      type="button"
                      variant={selectedExportType === 'all' ? "default" : "outline"}
                      onClick={() => setSelectedExportType('all')}
                      className="justify-start h-auto py-3"
                    >
                      <FileSpreadsheet className="w-4 h-4 mr-2" />
                      <div className="text-left">
                        <div className="font-medium">All Products</div>
                        <div className="text-xs text-gray-500">Complete list</div>
                      </div>
                    </Button>
                    <Button
                      type="button"
                      variant={selectedExportType === 'name' ? "default" : "outline"}
                      onClick={() => setSelectedExportType('name')}
                      className="justify-start h-auto py-3"
                    >
                      <FileText className="w-4 h-4 mr-2" />
                      <div className="text-left">
                        <div className="font-medium">Name-wise</div>
                        <div className="text-xs text-gray-500">Alphabetical order</div>
                      </div>
                    </Button>
                    <Button
                      type="button"
                      variant={selectedExportType === 'price' ? "default" : "outline"}
                      onClick={() => setSelectedExportType('price')}
                      className="justify-start h-auto py-3"
                    >
                      <DollarSign className="w-4 h-4 mr-2" />
                      <div className="text-left">
                        <div className="font-medium">Price-wise</div>
                        <div className="text-xs text-gray-500">Highest price first</div>
                      </div>
                    </Button>
                    <Button
                      type="button"
                      variant={selectedExportType === 'stock' ? "default" : "outline"}
                      onClick={() => setSelectedExportType('stock')}
                      className="justify-start h-auto py-3"
                    >
                      <Package2 className="w-4 h-4 mr-2" />
                      <div className="text-left">
                        <div className="font-medium">Stock-wise</div>
                        <div className="text-xs text-gray-500">Highest stock first</div>
                      </div>
                    </Button>
                    <Button
                      type="button"
                      variant={selectedExportType === 'user' ? "default" : "outline"}
                      onClick={() => setSelectedExportType('user')}
                      className="justify-start h-auto py-3 col-span-2"
                    >
                      <Users className="w-4 h-4 mr-2" />
                      <div className="text-left">
                        <div className="font-medium">User-wise</div>
                        <div className="text-xs text-gray-500">Grouped by added user</div>
                      </div>
                    </Button>
                  </div>
                </div>

                {/* Export Options */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-gray-700">
                    Export Options
                  </label>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-sm text-gray-600">Format</label>
                      <Select
                        value={exportOptions.format}
                        onValueChange={(value: 'xlsx' | 'csv') =>
                          setExportOptions({ ...exportOptions, format: value })
                        }
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="xlsx">Excel (.xlsx)</SelectItem>
                          <SelectItem value="csv">CSV (.csv)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm text-gray-600">Include Headers</label>
                      <input
                        type="checkbox"
                        checked={exportOptions.includeHeaders}
                        onChange={(e) =>
                          setExportOptions({ ...exportOptions, includeHeaders: e.target.checked })
                        }
                        className="rounded border-gray-300"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm text-gray-600">Include Summary</label>
                      <input
                        type="checkbox"
                        checked={exportOptions.includeSummary}
                        onChange={(e) =>
                          setExportOptions({ ...exportOptions, includeSummary: e.target.checked })
                        }
                        className="rounded border-gray-300"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm text-gray-600">Include Timestamp</label>
                      <input
                        type="checkbox"
                        checked={exportOptions.includeTimestamp}
                        onChange={(e) =>
                          setExportOptions({ ...exportOptions, includeTimestamp: e.target.checked })
                        }
                        className="rounded border-gray-300"
                      />
                    </div>
                  </div>
                </div>

                {/* Export Stats */}
                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="text-sm font-medium text-gray-700 mb-2">
                    Export Summary
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="text-gray-600">Products:</div>
                    <div className="font-medium">{products.length}</div>
                    <div className="text-gray-600">Total Stock:</div>
                    <div className="font-medium">
                      {products.reduce((sum, p) => sum + (p.quantity || 0), 0)}
                    </div>
                    <div className="text-gray-600">Total Value:</div>
                    <div className="font-medium">
                      PKR {totalSellValue.toLocaleString()}
                    </div>
                    <div className="text-gray-600">Export Type:</div>
                    <div className="font-medium">
                      {getExportTypeName(selectedExportType)}
                    </div>
                  </div>
                </div>

                {/* Export Button */}
                <Button
                  onClick={handleCustomExport}
                  disabled={isExporting}
                  className="w-full bg-black hover:bg-gray-900 text-white"
                >
                  {isExporting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Exporting...
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4 mr-2" />
                      Export {products.length} Products
                    </>
                  )}
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          {/* Total Value Summary Cards */}
          {products.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <Card className="bg-white border-gray-200">
                <CardContent className="p-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm font-medium text-gray-600">
                        Total Buy Value
                      </p>
                      <p className="text-2xl font-bold text-blue-600">
                        PKR {totalBuyValue.toLocaleString()}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        (Buy Price × Stock)
                      </p>
                    </div>
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 font-bold">B</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200">
                <CardContent className="p-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm font-medium text-gray-600">
                        Total Sell Value
                      </p>
                      <p className="text-2xl font-bold text-green-600">
                        PKR {totalSellValue.toLocaleString()}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        (Sell Price × Stock)
                      </p>
                    </div>
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-green-600 font-bold">S</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Recent Exports Section */}
          {exportHistory.length > 0 && (
            <Card className="mb-6 bg-white border-gray-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Recent Exports
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {exportHistory.slice(0, 3).map((exportItem, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-100">
                      <div>
                        <p className="text-sm font-medium">
                          {exportItem.exportType}
                        </p>
                        <p className="text-xs text-gray-500">
                          {exportItem.timestamp.toLocaleDateString()} • {exportItem.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold">
                          {exportItem.totalProducts} products
                        </p>
                        <p className="text-xs text-gray-500">
                          PKR {exportItem.totalSellValue.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="text-gray-600">Loading products...</div>
            </div>
          ) : products.length === 0 ? (
            <Card className="bg-gray-50 border-gray-200">
              <CardContent className="pt-12 text-center">
                <Barcode className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">
                  No products yet. Add your first product to get started.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
              <Table>
                <TableHeader className="bg-gray-100 border-b border-gray-200">
                  <TableRow>
                    <TableHead className="text-black font-semibold text-xs md:text-sm">
                      <button 
                        onClick={() => handleSort('name')}
                        className="flex items-center gap-1 hover:text-gray-700"
                      >
                        Product Name
                        {getSortIcon('name')}
                      </button>
                    </TableHead>
                    <TableHead className="text-black font-semibold text-xs md:text-sm hidden sm:table-cell">
                      Barcode
                    </TableHead>
                    <TableHead className="text-black font-semibold text-xs md:text-sm hidden md:table-cell">
                      Serial
                    </TableHead>
                    <TableHead className="text-black font-semibold text-xs md:text-sm">
                      <button 
                        onClick={() => handleSort('quantity')}
                        className="flex items-center gap-1 hover:text-gray-700"
                      >
                        Stock
                        {getSortIcon('quantity')}
                      </button>
                    </TableHead>
                    <TableHead className="text-black font-semibold text-xs md:text-sm">
                      <button 
                        onClick={() => handleSort('buyPrice')}
                        className="flex items-center gap-1 hover:text-gray-700"
                      >
                        Buy Price
                        {getSortIcon('buyPrice')}
                      </button>
                    </TableHead>
                    <TableHead className="text-black font-semibold text-xs md:text-sm">
                      <button 
                        onClick={() => handleSort('sellPrice')}
                        className="flex items-center gap-1 hover:text-gray-700"
                      >
                        Sell Price
                        {getSortIcon('sellPrice')}
                      </button>
                    </TableHead>
                    <TableHead className="text-black font-semibold text-xs md:text-sm">
                      <button 
                        onClick={() => handleSort('buyValue')}
                        className="flex items-center gap-1 hover:text-gray-700"
                      >
                        Buy Value
                        {getSortIcon('buyValue')}
                      </button>
                    </TableHead>
                    <TableHead className="text-black font-semibold text-xs md:text-sm">
                      <button 
                        onClick={() => handleSort('sellValue')}
                        className="flex items-center gap-1 hover:text-gray-700"
                      >
                        Sell Value
                        {getSortIcon('sellValue')}
                      </button>
                    </TableHead>
                    <TableHead className="text-black font-semibold text-xs md:text-sm">
                      <button 
                        onClick={() => handleSort('margin')}
                        className="flex items-center gap-1 hover:text-gray-700"
                      >
                        Margin %
                        {getSortIcon('margin')}
                      </button>
                    </TableHead>
                    <TableHead className="text-black font-semibold text-xs md:text-sm hidden lg:table-cell">
                      Added By
                    </TableHead>
                    <TableHead className="text-black font-semibold text-xs md:text-sm">
                      Actions
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sortedProducts.map((product) => {
                    const sellPrice = product.sellPrice || product.price || 0;
                    const buyPrice = product.buyPrice || 0;
                    const stock = product.quantity || 0;
                    const buyValue = buyPrice * stock;
                    const sellValue = sellPrice * stock;
                    const marginValue =
                      buyPrice > 0
                        ? ((sellPrice - buyPrice) / buyPrice) * 100
                        : 0;
                    const margin = marginValue.toFixed(1);

                    return (
                      <TableRow
                        key={product.id}
                        className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                      >
                        <TableCell className="text-black font-medium text-xs md:text-sm">
                          {product.name}
                        </TableCell>
                        <TableCell className="text-gray-600 font-mono hidden sm:table-cell text-xs">
                          {product.barcode || "-"}
                        </TableCell>
                        <TableCell className="text-gray-600 hidden md:table-cell text-xs">
                          {product.serialNumber || "-"}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span
                              className={`px-2 py-1 rounded text-xs font-semibold ${
                                stock > 10
                                  ? "bg-green-100 text-green-700"
                                  : stock > 0
                                  ? "bg-yellow-100 text-yellow-700"
                                  : "bg-red-100 text-red-700"
                              }`}
                            >
                              {stock}
                            </span>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => openStockDialog(product, "set")}
                              className="border-gray-300 hover:bg-gray-100 hover:text-black p-1 h-6 w-6"
                              title="Adjust Stock"
                            >
                              <Package className="w-3 h-3" />
                            </Button>
                          </div>
                        </TableCell>
                        <TableCell className="text-black text-xs md:text-sm">
                          PKR {buyPrice.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-black font-semibold text-xs md:text-sm">
                          PKR {sellPrice.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-blue-600 font-semibold text-xs md:text-sm">
                          PKR {buyValue.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-green-600 font-semibold text-xs md:text-sm">
                          PKR {sellValue.toLocaleString()}
                        </TableCell>
                        <TableCell
                          className={
                            marginValue > 0
                              ? "text-green-700 font-semibold text-xs md:text-sm"
                              : marginValue < 0
                              ? "text-red-700 font-semibold text-xs md:text-sm"
                              : "text-black text-xs md:text-sm"
                          }
                        >
                          {margin}%
                        </TableCell>
                        <TableCell className="text-gray-600 text-xs hidden lg:table-cell">
                          {product.userEmail || "Unknown"}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1 md:gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleEdit(product)}
                              className="border-gray-300 hover:bg-gray-100 hover:text-black p-1 h-8 w-8"
                            >
                              <Edit2 className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleDelete(product.id!)}
                              className="bg-red-50 hover:bg-red-100 border-0 text-red-600 p-1 h-8 w-8"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}

          {/* Stock Update Dialog */}
          <Dialog open={stockOpen} onOpenChange={closeStockDialog}>
            <DialogContent
              className={`bg-white border-gray-300 text-black w-full max-w-md
    ${
      isMobile
        ? "max-h-[80vh] overflow-y-auto fixed top-4 left-1/2 -translate-x-1/2 translate-y-0 rounded-lg"
        : ""
    }`}
            >
              <DialogHeader
                className={
                  isMobile
                    ? "sticky top-0 bg-white pt-4 pb-2 border-b border-gray-200"
                    : ""
                }
              >
                <DialogTitle className="text-xl text-black">
                  {stockAction === "add" ? "Add Stock" : "Set Stock"} -{" "}
                  {selectedProduct?.name}
                </DialogTitle>
              </DialogHeader>
              <div className={`space-y-4 ${isMobile ? "pb-4" : ""}`}>
                <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <p className="text-sm text-gray-700">
                    Current Stock:{" "}
                    <span className="font-semibold">
                      {selectedProduct?.quantity || 0}
                    </span>
                  </p>
                </div>

                <div>
                  <label className="text-sm text-gray-700 mb-2 block">
                    {stockAction === "add" ? "Quantity to Add" : "Set Stock To"}
                  </label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={stockQuantity}
                    onChange={(e) => setStockQuantity(e.target.value)}
                    className="bg-white border-gray-300 text-black placeholder-gray-400"
                    min="0"
                  />
                </div>

                {stockAction === "add" && (
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-sm text-blue-700">
                      New stock will be:{" "}
                      <span className="font-semibold">
                        {(selectedProduct?.quantity || 0) +
                          Number(stockQuantity)}
                      </span>
                    </p>
                  </div>
                )}

                <div className="flex gap-2">
                  <Button
                    onClick={handleStockUpdate}
                    className={`flex-1 bg-black hover:bg-gray-900 text-white border-0 ${
                      isMobile ? "sticky bottom-0" : ""
                    }`}
                  >
                    {stockAction === "add" ? "Add Stock" : "Set Stock"}
                  </Button>
                  <Button
                    onClick={() =>
                      openStockDialog(
                        selectedProduct!,
                        stockAction === "add" ? "set" : "add"
                      )
                    }
                    variant="outline"
                    className="flex-1 border-gray-300"
                  >
                    {stockAction === "add" ? "Set Stock" : "Add Stock"}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </main>
    </div>
  );
}