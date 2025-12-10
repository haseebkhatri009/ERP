// "use client";

// import { useEffect, useState } from "react";
// import { useAuthState } from "react-firebase-hooks/auth";
// import { auth } from "@/lib/firebase";
// import {
//   getProducts,
//   getInvoices,
//   createInvoice,
//   deleteInvoice,
//   getStoreProfile,
//   getCustomers,
//   Product,
//   Invoice,
//   InvoiceItem,
//   StoreProfile,
//   Customer,
//   updateProduct,
//   updateInvoice,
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
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Sidebar } from "@/components/sidebar";
// import {
//   Plus,
//   Trash2,
//   Printer,
//   Edit,
//   Save,
//   DollarSign,
//   CheckCircle,
//   Download,
//   Search,
//   ArrowUpDown,
//   X,
// } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import Swal from "sweetalert2";

// export default function InvoicesPage() {
//   const [user] = useAuthState(auth);
//   const { toast } = useToast();
//   const [products, setProducts] = useState<Product[]>([]);
//   const [invoices, setInvoices] = useState<Invoice[]>([]);
//   const [customers, setCustomers] = useState<Customer[]>([]);
//   const [storeProfile, setStoreProfile] = useState<StoreProfile | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [open, setOpen] = useState(false);
//   const [editOpen, setEditOpen] = useState(false);
//   const [printOpen, setPrintOpen] = useState(false);
//   const [paymentOpen, setPaymentOpen] = useState(false);
//   const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
//   const [editingInvoice, setEditingInvoice] = useState<Invoice | null>(null);
//   const [items, setItems] = useState<InvoiceItem[]>([]);
//   const [editItems, setEditItems] = useState<InvoiceItem[]>([]);
//   const [selectedProductId, setSelectedProductId] = useState("");
//   const [editSelectedProductId, setEditSelectedProductId] = useState("");
//   const [selectedQuantity, setSelectedQuantity] = useState("");
//   const [editSelectedQuantity, setEditSelectedQuantity] = useState("");
//   const [discountPercent, setDiscountPercent] = useState(0);
//   const [editDiscountPercent, setEditDiscountPercent] = useState(0);
//   const [selectedCustomerId, setSelectedCustomerId] = useState("");
//   const [editSelectedCustomerId, setEditSelectedCustomerId] = useState("");
//   const [paymentAmount, setPaymentAmount] = useState("");
//   const [paymentMethod, setPaymentMethod] = useState<"cash" | "card" | "bank">(
//     "cash"
//   );
//   const [searchTerm, setSearchTerm] = useState("");
//   const [sortField, setSortField] = useState<"date" | "total" | "status">(
//     "date"
//   );
//   const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

//   // Mobile detection like stock page
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     const checkMobile = () => {
//       setIsMobile(window.innerWidth < 768);
//     };

//     checkMobile();
//     window.addEventListener("resize", checkMobile);

//     return () => {
//       window.removeEventListener("resize", checkMobile);
//     };
//   }, []);

//   const fetchData = async () => {
//     if (!user) return;
//     try {
//       const [productsData, invoicesData, customersData, profileData] =
//         await Promise.all([
//           getProducts(user.uid),
//           getInvoices(user.uid),
//           getCustomers(user.uid),
//           getStoreProfile(user.uid),
//         ]);
//       setProducts(productsData);
//       setInvoices(invoicesData);
//       setCustomers(customersData);
//       setStoreProfile(profileData);
//     } catch (error) {
//       console.error("[v0] Error loading invoice data:", error);
//       toast({
//         title: "Error",
//         description: "Failed to load data",
//         variant: "destructive",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, [user, toast]);

//   // Reset form when dialog opens/closes
//   useEffect(() => {
//     if (!open) {
//       setItems([]);
//       setSelectedProductId("");
//       setSelectedQuantity("");
//       setDiscountPercent(0);
//       setSelectedCustomerId("");
//     }
//   }, [open]);

//   // Sort invoices
//   const sortedInvoices = [...invoices].sort((a, b) => {
//     let aValue: any, bValue: any;

//     switch (sortField) {
//       case "date":
//         aValue = a.createdAt ? new Date(a.createdAt).getTime() : 0;
//         bValue = b.createdAt ? new Date(b.createdAt).getTime() : 0;
//         break;
//       case "total":
//         aValue = a.totalAmount;
//         bValue = b.totalAmount;
//         break;
//       case "status":
//         aValue = a.status;
//         bValue = b.status;
//         break;
//       default:
//         aValue = a.createdAt ? new Date(a.createdAt).getTime() : 0;
//         bValue = b.createdAt ? new Date(b.createdAt).getTime() : 0;
//     }

//     if (sortDirection === "asc") {
//       return aValue > bValue ? 1 : -1;
//     } else {
//       return aValue < bValue ? 1 : -1;
//     }
//   });

//   // Filter invoices based on search term
//   const filteredInvoices = sortedInvoices.filter(
//     (invoice) =>
//       invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       (invoice.customerName &&
//         invoice.customerName
//           .toLowerCase()
//           .includes(searchTerm.toLowerCase())) ||
//       invoice.status.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   // Handle sort
//   const handleSort = (field: "date" | "total" | "status") => {
//     if (sortField === field) {
//       setSortDirection(sortDirection === "asc" ? "desc" : "asc");
//     } else {
//       setSortField(field);
//       setSortDirection("desc");
//     }
//   };

//   // Excel Export Function
//   const exportToExcel = () => {
//     if (invoices.length === 0) {
//       toast({
//         title: "Error",
//         description: "No invoices to export",
//         variant: "destructive",
//       });
//       return;
//     }

//     try {
//       const headers = [
//         "Invoice #",
//         "Customer",
//         "Items",
//         "Total",
//         "Paid",
//         "Remaining",
//         "Discount",
//         "Status",
//         "Date & Time",
//       ];
//       const csvData = invoices.map((invoice) => {
//         const subtotal = invoice.items.reduce(
//           (sum, item) => sum + item.total,
//           0
//         );
//         const paidAmount = invoice.paidAmount || 0;
//         const remainingAmount =
//           invoice.remainingAmount || invoice.totalAmount - paidAmount;
//         const discountPercent = invoice.discountPercent || 0;

//         return [
//           invoice.invoiceNumber,
//           invoice.customerName || "Walk-in",
//           invoice.items.length,
//           `PKR ${invoice.totalAmount.toLocaleString()}`,
//           `PKR ${paidAmount.toLocaleString()}`,
//           `PKR ${remainingAmount.toLocaleString()}`,
//           `${discountPercent}%`,
//           invoice.status,
//           invoice.createdAt
//             ? new Date(invoice.createdAt).toLocaleString()
//             : "N/A",
//         ];
//       });

//       const csvContent = [headers, ...csvData]
//         .map((row) => row.map((field) => `"${field}"`).join(","))
//         .join("\n");

//       const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
//       const link = document.createElement("a");
//       const url = URL.createObjectURL(blob);

//       link.setAttribute("href", url);
//       link.setAttribute(
//         "download",
//         `invoices_${new Date().toISOString().split("T")[0]}.csv`
//       );
//       link.style.visibility = "hidden";

//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);

//       toast({
//         title: "Success",
//         description: "Invoices exported successfully",
//       });
//     } catch (error) {
//       console.error("[v0] Error exporting to Excel:", error);
//       toast({
//         title: "Error",
//         description: "Failed to export invoices",
//         variant: "destructive",
//       });
//     }
//   };

//   // Advanced Excel Export with more details
//   const exportDetailedExcel = async () => {
//     if (invoices.length === 0) {
//       toast({
//         title: "Error",
//         description: "No invoices to export",
//         variant: "destructive",
//       });
//       return;
//     }

//     const result = await Swal.fire({
//       title: "Export Options",
//       text: "Choose export format",
//       icon: "question",
//       showCancelButton: true,
//       confirmButtonText: "Detailed Export",
//       cancelButtonText: "Simple Export",
//       confirmButtonColor: "#000000",
//       cancelButtonColor: "#6b7280",
//     });

//     if (result.isConfirmed) {
//       exportDetailedFormat();
//     } else {
//       exportToExcel();
//     }
//   };

//   const exportDetailedFormat = () => {
//     try {
//       const headers = [
//         "Invoice #",
//         "Customer",
//         "Product Name",
//         "Quantity",
//         "Unit Price",
//         "Line Total",
//         "Subtotal",
//         "Discount %",
//         "Discount Amount",
//         "Total Amount",
//         "Paid Amount",
//         "Remaining Amount",
//         "Status",
//         "Date & Time",
//         "Payment Method",
//       ];

//       const csvData: string[][] = [];

//       invoices.forEach((invoice) => {
//         const subtotal = invoice.items.reduce(
//           (sum, item) => sum + item.total,
//           0
//         );
//         const paidAmount = invoice.paidAmount || 0;
//         const remainingAmount =
//           invoice.remainingAmount || invoice.totalAmount - paidAmount;
//         const discountPercent = invoice.discountPercent || 0;
//         const discountAmount = (subtotal * discountPercent) / 100;

//         if (invoice.items.length > 0) {
//           invoice.items.forEach((item, index) => {
//             csvData.push([
//               invoice.invoiceNumber,
//               invoice.customerName || "Walk-in",
//               item.productName,
//               item.quantity.toString(),
//               `PKR ${item.price.toLocaleString()}`,
//               `PKR ${item.total.toLocaleString()}`,
//               index === 0 ? `PKR ${subtotal.toLocaleString()}` : "",
//               index === 0 ? `${discountPercent}%` : "",
//               index === 0 ? `PKR ${discountAmount.toLocaleString()}` : "",
//               index === 0 ? `PKR ${invoice.totalAmount.toLocaleString()}` : "",
//               index === 0 ? `PKR ${paidAmount.toLocaleString()}` : "",
//               index === 0 ? `PKR ${remainingAmount.toLocaleString()}` : "",
//               index === 0 ? invoice.status : "",
//               index === 0
//                 ? invoice.createdAt
//                   ? new Date(invoice.createdAt).toLocaleString()
//                   : "N/A"
//                 : "",
//               index === 0 ? invoice.payments?.[0]?.method || "N/A" : "",
//             ]);
//           });
//         } else {
//           csvData.push([
//             invoice.invoiceNumber,
//             invoice.customerName || "Walk-in",
//             "No Items",
//             "0",
//             "PKR 0",
//             "PKR 0",
//             "PKR 0",
//             "0%",
//             "PKR 0",
//             `PKR ${invoice.totalAmount.toLocaleString()}`,
//             `PKR ${paidAmount.toLocaleString()}`,
//             `PKR ${remainingAmount.toLocaleString()}`,
//             invoice.status,
//             invoice.createdAt
//               ? new Date(invoice.createdAt).toLocaleString()
//               : "N/A",
//             invoice.payments?.[0]?.method || "N/A",
//           ]);
//         }
//       });

//       const csvContent = [headers, ...csvData]
//         .map((row) => row.map((field) => `"${field}"`).join(","))
//         .join("\n");

//       const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
//       const link = document.createElement("a");
//       const url = URL.createObjectURL(blob);

//       link.setAttribute("href", url);
//       link.setAttribute(
//         "download",
//         `detailed_invoices_${new Date().toISOString().split("T")[0]}.csv`
//       );
//       link.style.visibility = "hidden";

//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);

//       toast({
//         title: "Success",
//         description: "Detailed invoices exported successfully",
//       });
//     } catch (error) {
//       console.error("[v0] Error exporting detailed Excel:", error);
//       toast({
//         title: "Error",
//         description: "Failed to export detailed invoices",
//         variant: "destructive",
//       });
//     }
//   };

//   const handleAddItem = () => {
//     if (!selectedProductId) {
//       toast({
//         title: "Error",
//         description: "Please select a product",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!selectedQuantity || Number(selectedQuantity) < 1) {
//       toast({
//         title: "Error",
//         description: "Please enter a valid quantity",
//         variant: "destructive",
//       });
//       return;
//     }

//     const product = products.find((p) => p.id === selectedProductId);
//     if (!product) {
//       toast({
//         title: "Error",
//         description: "Product not found",
//         variant: "destructive",
//       });
//       return;
//     }

//     const quantity = Number(selectedQuantity);

//     if (product.quantity < quantity) {
//       toast({
//         title: "Error",
//         description: `Insufficient stock. Available: ${product.quantity}`,
//         variant: "destructive",
//       });
//       return;
//     }

//     const sellPrice = product.sellPrice || product.price || 0;
//     const newItem: InvoiceItem = {
//       productId: product.id!,
//       productName: product.name,
//       quantity: quantity,
//       price: sellPrice,
//       total: sellPrice * quantity,
//     };

//     setItems([...items, newItem]);
//     setSelectedProductId("");
//     setSelectedQuantity("");
//   };

//   const handleEditAddItem = () => {
//     if (!editSelectedProductId) {
//       toast({
//         title: "Error",
//         description: "Please select a product",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!editSelectedQuantity || Number(editSelectedQuantity) < 1) {
//       toast({
//         title: "Error",
//         description: "Please enter a valid quantity",
//         variant: "destructive",
//       });
//       return;
//     }

//     const product = products.find((p) => p.id === editSelectedProductId);
//     if (!product) {
//       toast({
//         title: "Error",
//         description: "Product not found",
//         variant: "destructive",
//       });
//       return;
//     }

//     const quantity = Number(editSelectedQuantity);

//     const existingItemIndex = editItems.findIndex(
//       (item) => item.productId === editSelectedProductId
//     );

//     if (existingItemIndex >= 0) {
//       const updatedItems = [...editItems];
//       const newQuantity = updatedItems[existingItemIndex].quantity + quantity;

//       if (product.quantity < newQuantity) {
//         toast({
//           title: "Error",
//           description: `Insufficient stock. Available: ${product.quantity}`,
//           variant: "destructive",
//         });
//         return;
//       }

//       updatedItems[existingItemIndex].quantity = newQuantity;
//       updatedItems[existingItemIndex].total =
//         updatedItems[existingItemIndex].price * newQuantity;
//       setEditItems(updatedItems);
//     } else {
//       if (product.quantity < quantity) {
//         toast({
//           title: "Error",
//           description: `Insufficient stock. Available: ${product.quantity}`,
//           variant: "destructive",
//         });
//         return;
//       }

//       const sellPrice = product.sellPrice || product.price || 0;
//       const newItem: InvoiceItem = {
//         productId: product.id!,
//         productName: product.name,
//         quantity: quantity,
//         price: sellPrice,
//         total: sellPrice * quantity,
//       };

//       setEditItems([...editItems, newItem]);
//     }

//     setEditSelectedProductId("");
//     setEditSelectedQuantity("");
//   };

//   const handleRemoveItem = (index: number) => {
//     setItems(items.filter((_, i) => i !== index));
//   };

//   const handleEditRemoveItem = (index: number) => {
//     setEditItems(editItems.filter((_, i) => i !== index));
//   };

//   const handleEditItemQuantity = (index: number, newQuantity: number) => {
//     if (newQuantity < 1) return;

//     const updatedItems = [...editItems];
//     const product = products.find(
//       (p) => p.id === updatedItems[index].productId
//     );

//     if (product && product.quantity < newQuantity) {
//       toast({
//         title: "Error",
//         description: `Insufficient stock. Available: ${product.quantity}`,
//         variant: "destructive",
//       });
//       return;
//     }

//     updatedItems[index].quantity = newQuantity;
//     updatedItems[index].total = updatedItems[index].price * newQuantity;
//     setEditItems(updatedItems);
//   };

//   const subtotal = items.reduce((sum, item) => sum + item.total, 0);
//   const discountAmount = (subtotal * discountPercent) / 100;
//   const totalAmount = subtotal - discountAmount;

//   const editSubtotal = editItems.reduce((sum, item) => sum + item.total, 0);
//   const editDiscountAmount = (editSubtotal * editDiscountPercent) / 100;
//   const editTotalAmount = editSubtotal - editDiscountAmount;

//   // Stock restore function for invoice deletion
//   const restoreProductStock = async (invoiceItems: InvoiceItem[]) => {
//     if (!user) return;

//     try {
//       console.log(
//         "[v0] Restoring stock for deleted invoice items:",
//         invoiceItems
//       );

//       for (const item of invoiceItems) {
//         const product = products.find((p) => p.id === item.productId);
//         if (product) {
//           const currentQuantity = product.quantity || 0;
//           const newQuantity = currentQuantity + item.quantity;

//           console.log(
//             `[v0] Restoring stock for ${product.name}: ${currentQuantity} -> ${newQuantity}`
//           );

//           // Update product stock in Firebase
//           await updateProduct(user.uid, item.productId, {
//             ...product,
//             quantity: newQuantity,
//           });
//         }
//       }

//       console.log("[v0] Stock restored successfully");
//     } catch (error) {
//       console.error("[v0] Error restoring product stock:", error);
//       throw error;
//     }
//   };

//   const handleSaveDraft = async () => {
//     if (items.length === 0) {
//       toast({
//         title: "Error",
//         description: "Add at least one item",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!user) return;

//     try {
//       const invoiceNumber = `INV-${Date.now()}`;
//       const customerId =
//         selectedCustomerId === "walk-in" ? "" : selectedCustomerId;
//       const selectedCustomer = customerId
//         ? customers.find((c) => c.id === customerId)
//         : null;

//       // Create invoice - Firebase service will handle stock automatically
//       await createInvoice(
//         {
//           invoiceNumber,
//           items,
//           totalAmount,
//           discountPercent,
//           status: "draft",
//           userId: user.uid,
//           customerId: customerId,
//           customerName: selectedCustomer?.name || "",
//           paidAmount: 0,
//           remainingAmount: totalAmount,
//           payments: [],
//         },
//         user.email || undefined
//       );

//       // Refresh data to get updated stock
//       await fetchData();

//       // Reset form
//       setItems([]);
//       setDiscountPercent(0);
//       setSelectedCustomerId("");
//       setSelectedProductId("");
//       setSelectedQuantity("");
//       setOpen(false);

//       await Swal.fire({
//         title: "Success!",
//         text: "Invoice saved as draft successfully",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error creating draft invoice:", error);
//       Swal.fire({
//         title: "Error!",
//         text:
//           error instanceof Error
//             ? error.message
//             : "Failed to save draft invoice",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   const handleCreateInvoice = async () => {
//     if (items.length === 0) {
//       toast({
//         title: "Error",
//         description: "Add at least one item",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!user) return;

//     try {
//       const invoiceNumber = `INV-${Date.now()}`;
//       const customerId =
//         selectedCustomerId === "walk-in" ? "" : selectedCustomerId;
//       const selectedCustomer = customerId
//         ? customers.find((c) => c.id === customerId)
//         : null;

//       // Create invoice - Firebase service will handle stock automatically
//       await createInvoice(
//         {
//           invoiceNumber,
//           items,
//           totalAmount,
//           discountPercent,
//           status: "paid",
//           userId: user.uid,
//           customerId: customerId,
//           customerName: selectedCustomer?.name || "",
//           paidAmount: totalAmount,
//           remainingAmount: 0,
//           payments: [
//             {
//               amount: totalAmount,
//               method: "cash",
//               date: new Date().toISOString(),
//               note: "Full payment received",
//             },
//           ],
//         },
//         user.email || undefined
//       );

//       // Refresh data to get updated stock
//       await fetchData();

//       // Reset form
//       setItems([]);
//       setDiscountPercent(0);
//       setSelectedCustomerId("");
//       setSelectedProductId("");
//       setSelectedQuantity("");
//       setOpen(false);

//       await Swal.fire({
//         title: "Success!",
//         text: "Invoice created successfully with full payment",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error creating invoice:", error);
//       Swal.fire({
//         title: "Error!",
//         text:
//           error instanceof Error ? error.message : "Failed to create invoice",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   // Mark as Paid function
//   const handleMarkAsPaid = async (invoice: Invoice) => {
//     if (!user) return;

//     const result = await Swal.fire({
//       title: "Mark as Paid?",
//       text: "This will update the invoice status to paid and record full payment.",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#000000",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, mark as paid!",
//     });

//     if (!result.isConfirmed) return;

//     try {
//       const updatedInvoiceData = {
//         ...invoice,
//         status: "paid",
//         paidAmount: invoice.totalAmount,
//         remainingAmount: 0,
//         payments: [
//           ...(invoice.payments || []),
//           {
//             amount: invoice.totalAmount - (invoice.paidAmount || 0),
//             method: "cash",
//             date: new Date().toISOString(),
//             note: "Full payment received",
//           },
//         ],
//       };

//       const cleanInvoiceData = Object.fromEntries(
//         Object.entries(updatedInvoiceData).filter(
//           ([_, value]) => value !== undefined
//         )
//       );

//       await updateInvoice(user.uid, invoice.id!, cleanInvoiceData);

//       const updatedInvoices = await getInvoices(user.uid);
//       setInvoices(updatedInvoices);

//       await Swal.fire({
//         title: "Success!",
//         text: "Invoice marked as paid successfully",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error marking invoice as paid:", error);
//       Swal.fire({
//         title: "Error!",
//         text:
//           error instanceof Error
//             ? error.message
//             : "Failed to mark invoice as paid",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   const handleEditSubmit = async () => {
//     if (editItems.length === 0) {
//       toast({
//         title: "Error",
//         description: "Add at least one item",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!user || !editingInvoice) return;

//     try {
//       const customerId =
//         editSelectedCustomerId === "walk-in" ? "" : editSelectedCustomerId;
//       const selectedCustomer = customerId
//         ? customers.find((c) => c.id === customerId)
//         : null;

//       const updatedInvoiceData = {
//         ...editingInvoice,
//         items: editItems,
//         totalAmount: editTotalAmount,
//         discountPercent: editDiscountPercent,
//         customerId: customerId || "",
//         customerName: selectedCustomer?.name || "",
//         remainingAmount: editTotalAmount - (editingInvoice.paidAmount || 0),
//       };

//       const cleanInvoiceData = Object.fromEntries(
//         Object.entries(updatedInvoiceData).filter(
//           ([_, value]) => value !== undefined
//         )
//       );

//       await updateInvoice(user.uid, editingInvoice.id!, cleanInvoiceData);

//       const updatedInvoices = await getInvoices(user.uid);
//       setInvoices(updatedInvoices);

//       setEditOpen(false);
//       setEditingInvoice(null);
//       setEditItems([]);
//       setEditDiscountPercent(0);
//       setEditSelectedCustomerId("");
//       setEditSelectedProductId("");
//       setEditSelectedQuantity("");

//       await Swal.fire({
//         title: "Success!",
//         text: "Invoice updated successfully",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error updating invoice:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to update invoice",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   const handlePayment = async () => {
//     if (!selectedInvoice || !paymentAmount || Number(paymentAmount) <= 0) {
//       toast({
//         title: "Error",
//         description: "Please enter a valid payment amount",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!user) return;

//     const paymentValue = Number(paymentAmount);
//     const currentPaid = selectedInvoice.paidAmount || 0;
//     const remainingAmount =
//       selectedInvoice.remainingAmount ||
//       selectedInvoice.totalAmount - currentPaid;

//     if (paymentValue > remainingAmount) {
//       toast({
//         title: "Error",
//         description: `Payment amount cannot exceed remaining amount. Remaining: PKR ${remainingAmount.toLocaleString()}`,
//         variant: "destructive",
//       });
//       return;
//     }

//     try {
//       const newPaidAmount = currentPaid + paymentValue;
//       const newRemainingAmount = selectedInvoice.totalAmount - newPaidAmount;

//       const newPayment = {
//         amount: paymentValue,
//         method: paymentMethod,
//         date: new Date().toISOString(),
//         note: `Payment via ${paymentMethod}`,
//       };

//       const updatedPayments = [...(selectedInvoice.payments || []), newPayment];

//       let newStatus = selectedInvoice.status;
//       if (newRemainingAmount <= 0) {
//         newStatus = "paid";
//       } else if (newPaidAmount > 0) {
//         newStatus = "partial";
//       }

//       const updatedInvoiceData = {
//         ...selectedInvoice,
//         paidAmount: newPaidAmount,
//         remainingAmount: newRemainingAmount,
//         status: newStatus,
//         payments: updatedPayments,
//       };

//       const cleanInvoiceData = Object.fromEntries(
//         Object.entries(updatedInvoiceData).filter(
//           ([_, value]) => value !== undefined
//         )
//       );

//       await updateInvoice(user.uid, selectedInvoice.id!, cleanInvoiceData);

//       const updatedInvoices = await getInvoices(user.uid);
//       setInvoices(updatedInvoices);
//       setPaymentOpen(false);
//       setPaymentAmount("");
//       setPaymentMethod("cash");

//       await Swal.fire({
//         title: "Success!",
//         text: `Payment of PKR ${paymentValue.toLocaleString()} recorded successfully`,
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error recording payment:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to record payment",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   const handleEdit = (invoice: Invoice) => {
//     setEditingInvoice(invoice);
//     setEditItems([...invoice.items]);
//     setEditDiscountPercent(invoice.discountPercent || 0);
//     setEditSelectedCustomerId(invoice.customerId || "walk-in");
//     setEditOpen(true);
//   };

//   // FIXED: Stock restoration on delete
//   const handleDelete = async (invoiceId: string) => {
//     if (!user) return;

//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "This will delete the invoice and restore product stock.",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#000000",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, delete it!",
//     });

//     if (!result.isConfirmed) return;

//     try {
//       const invoiceToDelete = invoices.find((inv) => inv.id === invoiceId);
//       if (invoiceToDelete) {
//         // Restore product stock when invoice is deleted
//         await restoreProductStock(invoiceToDelete.items);
//       }

//       await deleteInvoice(user.uid, invoiceId);

//       // Refresh data to get updated stock
//       await fetchData();

//       await Swal.fire({
//         title: "Deleted!",
//         text: "Invoice has been deleted and stock restored.",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error deleting invoice:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to delete invoice",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   const openPaymentDialog = (invoice: Invoice) => {
//     setSelectedInvoice(invoice);
//     setPaymentAmount("");
//     setPaymentMethod("cash");
//     setPaymentOpen(true);
//   };
//   const getMobileModalClass = () => {
//     return isMobile
//       ? "fixed top-60 left-1/2 -translate-x-1/2 max-h-[80vh] overflow-y-auto rounded-xl"
//       : "";
//   };

//   return (
//     <div className="flex min-h-screen bg-gray-50">
//       <Sidebar />
//       <main className="flex-1 lg:ml-64 md:ml-64 md:pt-0 overflow-auto pt-16 lg:pt-0">
//         <div className="p-4 lg:p-6 max-w-7xl mx-auto w-full">
//           {/* Header Section */}
//           <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
//             <div className="w-full lg:w-auto">
//               <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
//                 Invoice Management
//               </h1>
//               <p className="text-gray-600 text-sm lg:text-base">
//                 Create and manage customer invoices
//               </p>
//             </div>
//             <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
//               <Button
//                 onClick={exportDetailedExcel}
//                 variant="outline"
//                 className="bg-white hover:bg-gray-50 text-gray-700 border-gray-300 w-full sm:w-auto justify-center"
//                 size="sm"
//               >
//                 <Download className="w-4 h-4 mr-2" />
//                 Export Excel
//               </Button>
//               <Dialog open={open} onOpenChange={setOpen}>
//                 <DialogTrigger asChild>
//                   <Button
//                     className="bg-gray-900 hover:bg-gray-800 text-white w-full sm:w-auto justify-center"
//                     size="sm"
//                   >
//                     <Plus className="w-4 h-4 mr-2" />
//                     New Invoice
//                   </Button>
//                 </DialogTrigger>
//                 <DialogContent
//                   className={`bg-white border-gray-300 text-black w-full md:max-w-2xl ${getMobileModalClass()}`}
//                 >
//                   <DialogHeader className="border-b border-gray-200 pb-4">
//                     <DialogTitle className="text-xl text-black">
//                       Create New Invoice
//                     </DialogTitle>
//                   </DialogHeader>
//                   <div className="space-y-4 mt-4">
//                     <div className="space-y-2">
//                       <label className="text-sm text-gray-700 mb-2 block">
//                         Select Customer (Optional)
//                       </label>
//                       <Select
//                         value={selectedCustomerId}
//                         onValueChange={setSelectedCustomerId}
//                       >
//                         <SelectTrigger className="bg-white border-gray-300 text-black">
//                           <SelectValue placeholder="Choose a customer" />
//                         </SelectTrigger>
//                         <SelectContent className="bg-white border-gray-300">
//                           <SelectItem value="walk-in" className="text-black">
//                             Walk-in Customer
//                           </SelectItem>
//                           {customers.length === 0 ? (
//                             <SelectItem value="no-customers" disabled>
//                               No customers available
//                             </SelectItem>
//                           ) : (
//                             customers.map((customer) => (
//                               <SelectItem
//                                 key={customer.id}
//                                 value={customer.id!}
//                                 className="text-black"
//                               >
//                                 {customer.name}{" "}
//                                 {customer.phone ? `(${customer.phone})` : ""}
//                               </SelectItem>
//                             ))
//                           )}
//                         </SelectContent>
//                       </Select>
//                     </div>

//                     <div className="space-y-2">
//                       <label className="text-sm text-gray-700 mb-2 block">
//                         Select Product
//                       </label>
//                       <Select
//                         value={selectedProductId}
//                         onValueChange={setSelectedProductId}
//                       >
//                         <SelectTrigger className="bg-white border-gray-300 text-black">
//                           <SelectValue placeholder="Choose a product" />
//                         </SelectTrigger>
//                         <SelectContent className="bg-white border-gray-300">
//                           {products.length === 0 ? (
//                             <SelectItem value="no-products" disabled>
//                               No products available
//                             </SelectItem>
//                           ) : (
//                             products
//                               .filter((p) => p.quantity > 0)
//                               .map((product) => (
//                                 <SelectItem
//                                   key={product.id}
//                                   value={product.id!}
//                                   className="text-black"
//                                 >
//                                   {product.name} (Stock: {product.quantity})
//                                 </SelectItem>
//                               ))
//                           )}
//                         </SelectContent>
//                       </Select>
//                     </div>

//                     <div className="flex flex-col sm:flex-row gap-2">
//                       <Input
//                         type="number"
//                         placeholder="Enter quantity"
//                         value={selectedQuantity}
//                         onChange={(e) => setSelectedQuantity(e.target.value)}
//                         className="bg-white border-gray-300 text-black flex-1"
//                         min="1"
//                       />
//                       <Button
//                         onClick={handleAddItem}
//                         className="bg-black hover:bg-gray-800 text-white sm:w-auto justify-center"
//                       >
//                         Add Item
//                       </Button>
//                     </div>

//                     {items.length > 0 && (
//                       <>
//                         <div className="border border-gray-200 rounded-lg overflow-hidden">
//                           <div className="overflow-x-auto">
//                             <Table>
//                               <TableHeader className="bg-gray-100">
//                                 <TableRow>
//                                   <TableHead className="text-black font-medium text-xs">
//                                     Product
//                                   </TableHead>
//                                   <TableHead className="text-black font-medium text-xs w-20">
//                                     Qty
//                                   </TableHead>
//                                   <TableHead className="text-black font-medium text-xs hidden xs:table-cell">
//                                     Price
//                                   </TableHead>
//                                   <TableHead className="text-black font-medium text-xs">
//                                     Total
//                                   </TableHead>
//                                   <TableHead className="text-black font-medium text-xs w-16">
//                                     Action
//                                   </TableHead>
//                                 </TableRow>
//                               </TableHeader>
//                               <TableBody>
//                                 {items.map((item, idx) => (
//                                   <TableRow
//                                     key={idx}
//                                     className="border-t border-gray-100"
//                                   >
//                                     <TableCell className="text-black text-sm py-2">
//                                       <div
//                                         className="max-w-[120px] truncate"
//                                         title={item.productName}
//                                       >
//                                         {item.productName}
//                                       </div>
//                                     </TableCell>
//                                     <TableCell className="text-black text-sm py-2">
//                                       {item.quantity}
//                                     </TableCell>
//                                     <TableCell className="text-black text-sm py-2 hidden xs:table-cell">
//                                       PKR {item.price.toLocaleString()}
//                                     </TableCell>
//                                     <TableCell className="text-black font-semibold text-sm py-2">
//                                       PKR {item.total.toLocaleString()}
//                                     </TableCell>
//                                     <TableCell className="py-2">
//                                       <Button
//                                         size="sm"
//                                         variant="destructive"
//                                         onClick={() => handleRemoveItem(idx)}
//                                         className="bg-red-100 hover:bg-red-200 border-0 text-red-700 h-7 w-7 p-0"
//                                       >
//                                         ×
//                                       </Button>
//                                     </TableCell>
//                                   </TableRow>
//                                 ))}
//                               </TableBody>
//                             </Table>
//                           </div>
//                         </div>

//                         <div className="space-y-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
//                           <div className="flex justify-between text-black text-sm">
//                             <span>Subtotal:</span>
//                             <span className="font-semibold">
//                               PKR {subtotal.toLocaleString()}
//                             </span>
//                           </div>
//                           <div>
//                             <label className="text-sm text-gray-700 mb-2 block">
//                               Discount (%)
//                             </label>
//                             <Input
//                               type="number"
//                               value={discountPercent}
//                               onChange={(e) =>
//                                 setDiscountPercent(
//                                   Math.max(0, Number(e.target.value))
//                                 )
//                               }
//                               className="bg-white border-gray-300 text-black"
//                               min="0"
//                               max="100"
//                             />
//                             <p className="text-xs text-gray-600 mt-1">
//                               Discount: - PKR {discountAmount.toLocaleString()}
//                             </p>
//                           </div>
//                           <div className="flex justify-between text-lg font-bold text-black pt-3 border-t border-gray-300">
//                             <span>Total:</span>
//                             <span>PKR {totalAmount.toLocaleString()}</span>
//                           </div>
//                         </div>

//                         <div className="flex flex-col sm:flex-row gap-2">
//                           <Button
//                             onClick={handleSaveDraft}
//                             className="flex-1 bg-gray-600 hover:bg-gray-700 text-white"
//                             size="sm"
//                           >
//                             Save as Draft
//                           </Button>
//                           <Button
//                             onClick={handleCreateInvoice}
//                             className="flex-1 bg-black hover:bg-gray-800 text-white"
//                             size="sm"
//                           >
//                             <Save className="w-4 h-4 mr-2" />
//                             Create Invoice
//                           </Button>
//                         </div>
//                       </>
//                     )}

//                     {items.length === 0 && (
//                       <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-lg">
//                         <p className="text-gray-500 text-sm">
//                           Add items to create invoice
//                         </p>
//                       </div>
//                     )}
//                   </div>
//                 </DialogContent>
//               </Dialog>
//             </div>
//           </div>

//           {/* Search and Sort Section */}
//           <div className="flex flex-col lg:flex-row gap-4 mb-6">
//             <div className="flex-1">
//               <div className="relative max-w-md">
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
//                 <Input
//                   placeholder="Search invoices by number, customer or status..."
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   className="pl-10 bg-white border-gray-300 text-gray-900 placeholder-gray-500"
//                 />
//               </div>
//             </div>
//             <div className="flex gap-2">
//               <Select
//                 value={sortField}
//                 onValueChange={(value: "date" | "total" | "status") =>
//                   handleSort(value)
//                 }
//               >
//                 <SelectTrigger className="bg-white border-gray-300 text-gray-900 w-40">
//                   <SelectValue placeholder="Sort by" />
//                 </SelectTrigger>
//                 <SelectContent className="bg-white border-gray-300">
//                   <SelectItem value="date" className="text-gray-900">
//                     Date
//                   </SelectItem>
//                   <SelectItem value="total" className="text-gray-900">
//                     Total Amount
//                   </SelectItem>
//                   <SelectItem value="status" className="text-gray-900">
//                     Status
//                   </SelectItem>
//                 </SelectContent>
//               </Select>
//               <Button
//                 variant="outline"
//                 onClick={() =>
//                   setSortDirection(sortDirection === "asc" ? "desc" : "asc")
//                 }
//                 className="bg-white border-gray-300 text-gray-900"
//               >
//                 <ArrowUpDown className="w-4 h-4" />
//                 {sortDirection === "asc" ? "Asc" : "Desc"}
//               </Button>
//             </div>
//           </div>

//           {/* Invoices Table */}
//           {loading ? (
//             <Card className="bg-white border-gray-200">
//               <CardContent className="flex justify-center items-center py-12">
//                 <div className="text-gray-600">Loading invoices...</div>
//               </CardContent>
//             </Card>
//           ) : filteredInvoices.length === 0 ? (
//             <Card className="bg-white border-gray-200">
//               <CardContent className="text-center py-12">
//                 <p className="text-gray-500 mb-4">
//                   {searchTerm
//                     ? "No invoices found matching your search"
//                     : "No invoices yet"}
//                 </p>
//                 <p className="text-gray-400 text-sm">
//                   {searchTerm
//                     ? "Try adjusting your search terms"
//                     : "Create your first invoice to get started"}
//                 </p>
//               </CardContent>
//             </Card>
//           ) : (
//             <Card className="bg-white border-gray-200 overflow-hidden">
//               <div className="overflow-x-auto">
//                 <Table>
//                   <TableHeader className="bg-gray-50 border-b border-gray-200">
//                     <TableRow>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 w-[120px]">
//                         Invoice #
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden sm:table-cell">
//                         Customer
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden xs:table-cell w-16">
//                         Items
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 w-24">
//                         Total
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden md:table-cell w-24">
//                         Paid
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden lg:table-cell w-28">
//                         Remaining
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden xl:table-cell w-20">
//                         Discount
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden md:table-cell w-24">
//                         Status
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden xl:table-cell w-40">
//                         Date
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 w-32">
//                         Actions
//                       </TableHead>
//                     </TableRow>
//                   </TableHeader>
//                   <TableBody>
//                     {filteredInvoices.map((invoice) => {
//                       const subtotal = invoice.items.reduce(
//                         (sum, item) => sum + item.total,
//                         0
//                       );
//                       const paidAmount = invoice.paidAmount || 0;
//                       const remainingAmount =
//                         invoice.remainingAmount ||
//                         invoice.totalAmount - paidAmount;

//                       return (
//                         <TableRow
//                           key={invoice.id}
//                           className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
//                         >
//                           <TableCell className="py-3">
//                             <div className="text-gray-900 font-medium text-sm">
//                               {invoice.invoiceNumber}
//                             </div>
//                           </TableCell>
//                           <TableCell className="py-3 hidden sm:table-cell">
//                             <div
//                               className="text-gray-700 text-sm max-w-[120px] truncate"
//                               title={invoice.customerName || "Walk-in"}
//                             >
//                               {invoice.customerName || "Walk-in"}
//                             </div>
//                           </TableCell>
//                           <TableCell className="py-3 hidden xs:table-cell">
//                             <span className="text-gray-700 text-sm bg-gray-100 px-2 py-1 rounded-full">
//                               {invoice.items.length}
//                             </span>
//                           </TableCell>
//                           <TableCell className="py-3">
//                             <span className="text-gray-900 font-semibold text-sm">
//                               PKR {invoice.totalAmount.toLocaleString()}
//                             </span>
//                           </TableCell>
//                           <TableCell className="py-3 hidden md:table-cell">
//                             <span className="text-green-600 font-semibold text-sm">
//                               PKR {paidAmount.toLocaleString()}
//                             </span>
//                           </TableCell>
//                           <TableCell className="py-3 hidden lg:table-cell">
//                             <span className="text-red-600 font-semibold text-sm">
//                               PKR {remainingAmount.toLocaleString()}
//                             </span>
//                           </TableCell>
//                           <TableCell className="py-3 hidden xl:table-cell">
//                             <span className="text-gray-700 text-sm">
//                               {invoice.discountPercent || 0}%
//                             </span>
//                           </TableCell>
//                           <TableCell className="py-3 hidden md:table-cell">
//                             <span
//                               className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
//                                 invoice.status === "paid"
//                                   ? "bg-green-100 text-green-800"
//                                   : invoice.status === "partial"
//                                   ? "bg-blue-100 text-blue-800"
//                                   : invoice.status === "sent"
//                                   ? "bg-yellow-100 text-yellow-800"
//                                   : "bg-gray-100 text-gray-800"
//                               }`}
//                             >
//                               {invoice.status}
//                             </span>
//                           </TableCell>
//                           <TableCell className="py-3 hidden xl:table-cell">
//                             <span className="text-gray-600 text-xs">
//                               {invoice.createdAt
//                                 ? new Date(
//                                     invoice.createdAt
//                                   ).toLocaleDateString()
//                                 : "N/A"}
//                             </span>
//                           </TableCell>
//                           <TableCell className="py-3">
//                             <div className="flex items-center gap-1">
//                               <Button
//                                 size="sm"
//                                 variant="ghost"
//                                 onClick={() => handleEdit(invoice)}
//                                 className="h-8 w-8 p-0 text-gray-600 hover:text-gray-900 hover:bg-gray-100"
//                                 title="Edit"
//                               >
//                                 <Edit className="w-4 h-4" />
//                               </Button>

//                               {invoice.status !== "paid" && (
//                                 <>
//                                   <Button
//                                     size="sm"
//                                     variant="ghost"
//                                     onClick={() => openPaymentDialog(invoice)}
//                                     className="h-8 w-8 p-0 text-gray-600 hover:text-green-600 hover:bg-green-50"
//                                     title="Add Payment"
//                                   >
//                                     <DollarSign className="w-4 h-4" />
//                                   </Button>
//                                   {invoice.remainingAmount > 0 && (
//                                     <Button
//                                       size="sm"
//                                       variant="ghost"
//                                       onClick={() => handleMarkAsPaid(invoice)}
//                                       className="h-8 w-8 p-0 text-gray-600 hover:text-green-600 hover:bg-green-50"
//                                       title="Mark as Paid"
//                                     >
//                                       <CheckCircle className="w-4 h-4" />
//                                     </Button>
//                                   )}
//                                 </>
//                               )}

//                               <Button
//                                 size="sm"
//                                 variant="ghost"
//                                 onClick={() => {
//                                   setSelectedInvoice(invoice);
//                                   setPrintOpen(true);
//                                 }}
//                                 className="h-8 w-8 p-0 text-gray-600 hover:text-blue-600 hover:bg-blue-50"
//                                 title="Print"
//                               >
//                                 <Printer className="w-4 h-4" />
//                               </Button>
//                               <Button
//                                 size="sm"
//                                 variant="ghost"
//                                 onClick={() => handleDelete(invoice.id!)}
//                                 className="h-8 w-8 p-0 text-gray-600 hover:text-red-600 hover:bg-red-50"
//                                 title="Delete"
//                               >
//                                 <Trash2 className="w-4 h-4" />
//                               </Button>
//                             </div>
//                           </TableCell>
//                         </TableRow>
//                       );
//                     })}
//                   </TableBody>
//                 </Table>
//               </div>
//             </Card>
//           )}

//           {/* Edit Invoice Dialog */}
//           <Dialog open={editOpen} onOpenChange={setEditOpen}>
//             {/* <DialogContent className={`bg-white border-gray-300 text-black w-full md:max-w-2xl  ${getMobileModalClass()}`}> */}

//             <DialogContent
//               className={`
//     bg-white border-gray-300 text-black w-full md:max-w-2xl
//     md:max-h-[80vh]       /* PC: Height limit */
//     md:overflow-y-auto    /* PC: Content scroll instead of cutting */
//     ${getMobileModalClass()}
//   `}
//             >
//               {/* <DialogContent
//               className={`bg-white border-gray-300 text-black w-full md:max-w-2xl
//   ${
//     isMobile
//       ? "fixed top-28 left-1/2 -translate-x-1/2 max-h-[85vh] overflow-y-auto rounded-xl shadow-lg"
//       : ""
//   }`}
//             > */}

//               <DialogHeader className="border-b border-gray-200 pb-4">
//                 <DialogTitle className="text-xl text-black">
//                   Edit Invoice
//                 </DialogTitle>
//               </DialogHeader>
//               <div className="space-y-4 mt-4">
//                 <div className="space-y-2">
//                   <label className="text-sm text-gray-700 mb-2 block">
//                     Select Customer (Optional)
//                   </label>
//                   <Select
//                     value={editSelectedCustomerId}
//                     onValueChange={setEditSelectedCustomerId}
//                   >
//                     <SelectTrigger className="bg-white border-gray-300 text-black">
//                       <SelectValue placeholder="Choose a customer" />
//                     </SelectTrigger>
//                     <SelectContent className="bg-white border-gray-300">
//                       <SelectItem value="walk-in" className="text-black">
//                         Walk-in Customer
//                       </SelectItem>
//                       {customers.length === 0 ? (
//                         <SelectItem value="no-customers" disabled>
//                           No customers available
//                         </SelectItem>
//                       ) : (
//                         customers.map((customer) => (
//                           <SelectItem
//                             key={customer.id}
//                             value={customer.id!}
//                             className="text-black"
//                           >
//                             {customer.name}{" "}
//                             {customer.phone ? `(${customer.phone})` : ""}
//                           </SelectItem>
//                         ))
//                       )}
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 <div className="space-y-2">
//                   <label className="text-sm text-gray-700 mb-2 block">
//                     Select Product
//                   </label>
//                   <Select
//                     value={editSelectedProductId}
//                     onValueChange={setEditSelectedProductId}
//                   >
//                     <SelectTrigger className="bg-white border-gray-300 text-black">
//                       <SelectValue placeholder="Choose a product" />
//                     </SelectTrigger>
//                     <SelectContent className="bg-white border-gray-300">
//                       {products.length === 0 ? (
//                         <SelectItem value="no-products" disabled>
//                           No products available
//                         </SelectItem>
//                       ) : (
//                         products
//                           .filter((p) => p.quantity > 0)
//                           .map((product) => (
//                             <SelectItem
//                               key={product.id}
//                               value={product.id!}
//                               className="text-black"
//                             >
//                               {product.name} (Stock: {product.quantity})
//                             </SelectItem>
//                           ))
//                       )}
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 <div className="flex flex-col sm:flex-row gap-2">
//                   <Input
//                     type="number"
//                     placeholder="Enter quantity"
//                     value={editSelectedQuantity}
//                     onChange={(e) => setEditSelectedQuantity(e.target.value)}
//                     className="bg-white border-gray-300 text-black flex-1"
//                     min="1"
//                   />
//                   <Button
//                     onClick={handleEditAddItem}
//                     className="bg-black hover:bg-gray-800 text-white sm:w-auto justify-center"
//                   >
//                     Add Item
//                   </Button>
//                 </div>

//                 {editItems.length > 0 && (
//                   <>
//                     <div className="border border-gray-200 rounded-lg overflow-hidden">
//                       <div className="overflow-x-auto">
//                         <Table>
//                           <TableHeader className="bg-gray-100">
//                             <TableRow>
//                               <TableHead className="text-black font-medium text-xs">
//                                 Product
//                               </TableHead>
//                               <TableHead className="text-black font-medium text-xs w-24">
//                                 Qty
//                               </TableHead>
//                               <TableHead className="text-black font-medium text-xs hidden xs:table-cell">
//                                 Price
//                               </TableHead>
//                               <TableHead className="text-black font-medium text-xs">
//                                 Total
//                               </TableHead>
//                               <TableHead className="text-black font-medium text-xs w-16">
//                                 Action
//                               </TableHead>
//                             </TableRow>
//                           </TableHeader>
//                           <TableBody>
//                             {editItems.map((item, idx) => (
//                               <TableRow
//                                 key={idx}
//                                 className="border-t border-gray-100"
//                               >
//                                 <TableCell className="text-black text-sm py-2">
//                                   <div
//                                     className="max-w-[120px] truncate"
//                                     title={item.productName}
//                                   >
//                                     {item.productName}
//                                   </div>
//                                 </TableCell>
//                                 <TableCell className="text-black text-sm py-2">
//                                   <Input
//                                     type="number"
//                                     value={item.quantity}
//                                     onChange={(e) =>
//                                       handleEditItemQuantity(
//                                         idx,
//                                         Math.max(1, Number(e.target.value))
//                                       )
//                                     }
//                                     className="w-20 bg-white border-gray-300 text-black text-xs h-7"
//                                     min={1}
//                                   />
//                                 </TableCell>
//                                 <TableCell className="text-black text-sm py-2 hidden xs:table-cell">
//                                   PKR {item.price.toLocaleString()}
//                                 </TableCell>
//                                 <TableCell className="text-black font-semibold text-sm py-2">
//                                   PKR {item.total.toLocaleString()}
//                                 </TableCell>
//                                 <TableCell className="py-2">
//                                   <Button
//                                     size="sm"
//                                     variant="destructive"
//                                     onClick={() => handleEditRemoveItem(idx)}
//                                     className="bg-red-100 hover:bg-red-200 border-0 text-red-700 h-7 w-7 p-0"
//                                   >
//                                     ×
//                                   </Button>
//                                 </TableCell>
//                               </TableRow>
//                             ))}
//                           </TableBody>
//                         </Table>
//                       </div>
//                     </div>

//                     <div className="space-y-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
//                       <div className="flex justify-between text-black text-sm">
//                         <span>Subtotal:</span>
//                         <span className="font-semibold">
//                           PKR {editSubtotal.toLocaleString()}
//                         </span>
//                       </div>
//                       <div>
//                         <label className="text-sm text-gray-700 mb-2 block">
//                           Discount (%)
//                         </label>
//                         <Input
//                           type="number"
//                           value={editDiscountPercent}
//                           onChange={(e) =>
//                             setEditDiscountPercent(
//                               Math.max(0, Number(e.target.value))
//                             )
//                           }
//                           className="bg-white border-gray-300 text-black"
//                           min="0"
//                           max="100"
//                         />
//                         <p className="text-xs text-gray-600 mt-1">
//                           Discount: - PKR {editDiscountAmount.toLocaleString()}
//                         </p>
//                       </div>
//                       <div className="flex justify-between text-lg font-bold text-black pt-3 border-t border-gray-300">
//                         <span>Total:</span>
//                         <span>PKR {editTotalAmount.toLocaleString()}</span>
//                       </div>
//                     </div>
//                   </>
//                 )}

//                 <Button
//                   onClick={handleEditSubmit}
//                   className="w-full bg-black hover:bg-gray-800 text-white"
//                   disabled={editItems.length === 0}
//                 >
//                   Update Invoice
//                 </Button>
//               </div>
//             </DialogContent>
//           </Dialog>

//           {/* Payment Dialog */}
//           <Dialog open={paymentOpen} onOpenChange={setPaymentOpen}>
//             <DialogContent
//               className={`bg-white border-gray-300 text-black w-full md:max-w-md ${getMobileModalClass()}`}
//             >
//               <DialogHeader className="border-b border-gray-200 pb-4">
//                 <DialogTitle className="text-xl text-black">
//                   Record Payment
//                 </DialogTitle>
//               </DialogHeader>
//               {selectedInvoice && (
//                 <div className="space-y-4 mt-4">
//                   <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-2">
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Invoice:</span>{" "}
//                       {selectedInvoice.invoiceNumber}
//                     </p>
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Customer:</span>{" "}
//                       {selectedInvoice.customerName || "Walk-in"}
//                     </p>
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Total Amount:</span> PKR{" "}
//                       {selectedInvoice.totalAmount.toLocaleString()}
//                     </p>
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Paid Amount:</span> PKR{" "}
//                       {(selectedInvoice.paidAmount || 0).toLocaleString()}
//                     </p>
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Remaining:</span> PKR{" "}
//                       {(
//                         selectedInvoice.remainingAmount ||
//                         selectedInvoice.totalAmount -
//                           (selectedInvoice.paidAmount || 0)
//                       ).toLocaleString()}
//                     </p>
//                   </div>

//                   <div>
//                     <label className="text-sm text-gray-700 mb-2 block">
//                       Payment Amount (PKR)
//                     </label>
//                     <Input
//                       type="number"
//                       placeholder="0"
//                       value={paymentAmount}
//                       onChange={(e) => setPaymentAmount(e.target.value)}
//                       className="bg-white border-gray-300 text-black"
//                       min="0"
//                       max={
//                         selectedInvoice.remainingAmount ||
//                         selectedInvoice.totalAmount -
//                           (selectedInvoice.paidAmount || 0)
//                       }
//                     />
//                     <p className="text-xs text-gray-500 mt-1">
//                       Maximum allowed: PKR{" "}
//                       {(
//                         selectedInvoice.remainingAmount ||
//                         selectedInvoice.totalAmount -
//                           (selectedInvoice.paidAmount || 0)
//                       ).toLocaleString()}
//                     </p>
//                   </div>

//                   <div>
//                     <label className="text-sm text-gray-700 mb-2 block">
//                       Payment Method
//                     </label>
//                     <Select
//                       value={paymentMethod}
//                       onValueChange={(value: "cash" | "card" | "bank") =>
//                         setPaymentMethod(value)
//                       }
//                     >
//                       <SelectTrigger className="bg-white border-gray-300 text-black">
//                         <SelectValue placeholder="Select payment method" />
//                       </SelectTrigger>
//                       <SelectContent className="bg-white border-gray-300">
//                         <SelectItem value="cash" className="text-black">
//                           Cash
//                         </SelectItem>
//                         <SelectItem value="card" className="text-black">
//                           Card
//                         </SelectItem>
//                         <SelectItem value="bank" className="text-black">
//                           Bank Transfer
//                         </SelectItem>
//                       </SelectContent>
//                     </Select>
//                   </div>

//                   <Button
//                     onClick={handlePayment}
//                     className="w-full bg-black hover:bg-gray-800 text-white"
//                   >
//                     Record Payment
//                   </Button>
//                 </div>
//               )}
//             </DialogContent>
//           </Dialog>

//           <Dialog open={printOpen} onOpenChange={setPrintOpen}>
//             <DialogContent
//               // 1. SCREEN RESPONSIVENESS FIX: max-w-4xl is too wide for PC screens, changed to max-w-3xl for better fit.
//               // Adjusted the mobile positioning slightly for better centering.
//               // **IMPORTANT:** Removed print-specific overrides from this main class.
//               className={`bg-white border-gray-300 text-black w-full max-w-3xl p-0 h-150 ${
//                 isMobile
//                   ? "fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-h-[90vh] overflow-y-auto rounded-xl shadow-lg w-[95vw]"
//                   : "" // Print-specific classes removed from DialogContent for better screen rendering.
//               }`}
//             >
//               <DialogHeader className="sr-only">
//                 <DialogTitle>Print Invoice</DialogTitle>
//               </DialogHeader>
//               {selectedInvoice && (
//                 // 2. SCROLL FIX: The main content wrapper. print:p-0 is kept to remove print margins.
//                 <div className="p-4 lg:p-8 bg-white text-black print:p-0 min-w-0 overflow-x-auto">
//                   <div className="w-full">
//                     {/* Invoice Header Section (Hidden in Print) */}
//                     <div className="mb-6 lg:mb-8 pb-4 lg:pb-6 border-b-2 border-gray-300">
//                       <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
//                         <div>
//                           {/* HIDE: INVOICE title and subtitle */}
//                           <h1 className="text-2xl lg:text-3xl font-bold text-black print:hidden">
//                             INVOICE
//                           </h1>
//                           <p className="text-gray-600 mt-2 text-sm lg:text-base print:hidden">
//                             Professional Invoice Billing
//                           </p>
//                         </div>
//                         {/* HIDE: Top right Store Stamp/Details */}
//                         <div className="text-left lg:text-right print:hidden">
//                           <div className="border-2 border-blue-600 rounded-lg p-3 text-center">
//                             <p className="text-base lg:text-lg font-bold text-blue-600">
//                               {storeProfile?.storeName || "Store Name"}
//                             </p>
//                             <p className="text-sm text-blue-600">
//                               {storeProfile?.phone || "0300-0000000"}
//                             </p>
//                           </div>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Invoice Details Section */}
//                     <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-6 lg:mb-8">
//                       <div>
//                         {/* KEEP: Invoice Details (Header and all items below) */}
//                         <h3 className="font-bold text-base lg:text-lg  text-black ml-2">
//                           {storeProfile?.storeName || "Store Name"}
//                         </h3>
//                         <p className="text-sm ml-2 mb-2 ">
//                           {storeProfile?.phone || "0300-0000000"}
//                         </p>
//                         <h3 className="font-bold text-base lg:text-lg mb-2 ml-2 text-black print:hidden">
//                           Invoice Details
//                         </h3>
//                         <p className="text-xs lg:text-sm text-gray-700 ml-2">
//                           <span className="font-semibold">Invoice #:</span>{" "}
//                           {selectedInvoice.invoiceNumber}
//                         </p>
//                         <p className="text-xs lg:text-sm text-gray-700 ml-2">
//                           <span className="font-semibold">Date:</span>{" "}
//                           {selectedInvoice.createdAt
//                             ? new Date(
//                                 selectedInvoice.createdAt
//                               ).toLocaleDateString()
//                             : "N/A"}
//                         </p>
//                         <p className="text-xs lg:text-sm text-gray-700 ml-2">
//                           <span className="font-semibold">Time:</span>{" "}
//                           {selectedInvoice.createdAt
//                             ? new Date(
//                                 selectedInvoice.createdAt
//                               ).toLocaleTimeString()
//                             : "N/A"}
//                         </p>
//                         <p className="text-xs lg:text-sm text-gray-700 ml-2">
//                           <span className="font-semibold">Customer:</span>{" "}
//                           {selectedInvoice.customerName || "Walk-in Customer"}
//                         </p>
//                         <p className="text-xs lg:text-sm text-gray-700 ml-2">
//                           <span className="font-semibold">Status:</span>{" "}
//                           {selectedInvoice.status.toUpperCase()}
//                         </p>
//                       </div>
//                       {/* HIDE: Right side Store/Generation Info */}
//                       <div className="text-left lg:text-right print:hidden">
//                         <h3 className="font-bold text-base lg:text-lg mb-2 text-black ml-2">
//                           {storeProfile?.storeName || "Store Name"}
//                         </h3>
//                         <p className="text-xs lg:text-sm text-gray-600 ml-2 ">
//                           Premium Business Suite
//                         </p>
//                         <p className="text-xs lg:text-sm text-gray-600 mt-2 ml-2">
//                           Generated on {new Date().toLocaleDateString()}
//                           {selectedInvoice.createdAt
//                             ? new Date(
//                                 selectedInvoice.createdAt
//                               ).toLocaleTimeString()
//                             : "N/A"}
//                         </p>
//                       </div>
//                     </div>

//                     {/* Items Table Section (KEEP in Print) */}
//                     <div className="overflow-x-auto">
//                       <table className="w-full mb-6 lg:mb-8 border-collapse text-sm lg:text-base min-w-full">
//                         <thead>
//                           <tr className="bg-black text-white">
//                             <th className="text-left p-2 lg:p-3 font-bold text-sm w-auto">
//                               Product Name
//                             </th>
//                             <th className="text-center p-2 lg:p-3 font-bold text-sm w-[15%]">
//                               Quantity
//                             </th>
//                             <th className="text-right p-2 lg:p-3 font-bold text-sm hidden sm:table-cell w-[20%]">
//                               Unit Price
//                             </th>
//                             <th className="text-right p-2 lg:p-3 font-bold text-sm w-[20%]">
//                               Total
//                             </th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {selectedInvoice.items.map((item, idx) => (
//                             <tr
//                               key={idx}
//                               className="border-b border-gray-300 hover:bg-gray-50"
//                             >
//                               <td className="p-2 lg:p-3 text-black text-sm">
//                                 {item.productName}
//                               </td>
//                               <td className="p-2 lg:p-3 text-center text-black font-semibold text-sm">
//                                 {item.quantity}
//                               </td>
//                               <td className="p-2 lg:p-3 text-right text-black hidden sm:table-cell text-sm">
//                                 PKR {item.price.toLocaleString()}
//                               </td>
//                               <td className="p-2 lg:p-3 text-right text-black font-bold text-sm">
//                                 PKR {item.total.toLocaleString()}
//                               </td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>

//                     {/* Totals Summary Section (KEEP in Print) */}
//                     <div className="flex justify-center mb-6 lg:mb-8">
//                       <div className="w-full sm:max-w-sm lg:w-96">
//                         <div className="flex justify-between py-2 border-t-2 border-gray-300 ml-2">
//                           <span className="font-semibold text-gray-700 text-sm">
//                             Subtotal:
//                           </span>
//                           <span className="text-black text-sm mr-2">
//                             PKR{" "}
//                             {selectedInvoice.items
//                               .reduce((sum, item) => sum + item.total, 0)
//                               .toLocaleString()}
//                           </span>
//                         </div>
//                         {(selectedInvoice.discountPercent || 0) > 0 && (
//                           <div className="flex justify-between py-2 text-red-600 text-sm ml-2">
//                             <span className="font-semibold">
//                               Discount ({selectedInvoice.discountPercent}%):
//                             </span>
//                             <span className="mr-2">
//                               - PKR{" "}
//                               {(
//                                 (selectedInvoice.items.reduce(
//                                   (sum, item) => sum + item.total,
//                                   0
//                                 ) *
//                                   selectedInvoice.discountPercent!) /
//                                 100
//                               ).toLocaleString()}
//                             </span>
//                           </div>
//                         )}
//                         <div className="flex justify-between py-3 text-base lg:text-lg font-bold bg-gray-100 px-3 rounded border-b-2 border-gray-300">
//                           <span className="text-black">Total Amount:</span>
//                           <span className="text-black">
//                             PKR {selectedInvoice.totalAmount.toLocaleString()}
//                           </span>
//                         </div>

//                         {(selectedInvoice.paidAmount || 0) > 0 && (
//                           <>
//                             <div className="flex justify-between py-2 text-green-600 border-t border-gray-300 text-sm ml-2">
//                               <span className="font-semibold">
//                                 Paid Amount:
//                               </span>
//                               <span className="mr-2">
//                                 PKR{" "}
//                                 {(
//                                   selectedInvoice.paidAmount || 0
//                                 ).toLocaleString()}
//                               </span>
//                             </div>
//                             <div className="flex justify-between py-2 text-red-600 text-sm ml-2">
//                               <span className="font-semibold">
//                                 Remaining Amount:
//                               </span>
//                               <span className="mr-2">
//                                 PKR{" "}
//                                 {(
//                                   selectedInvoice.remainingAmount ||
//                                   selectedInvoice.totalAmount -
//                                     (selectedInvoice.paidAmount || 0)
//                                 ).toLocaleString()}
//                               </span>
//                             </div>
//                           </>
//                         )}
//                       </div>
//                     </div>

//                     {/* Middle Store Detail Footer / Stamp (HIDE in Print) */}
//                     <div className="flex justify-center my-6 lg:my-8 print:hidden">
//                       <div className="border-2 border-blue-600 px-4 lg:px-6 py-3 lg:py-4 text-center">
//                         <p className="text-base lg:text-lg font-bold text-blue-600">
//                           {storeProfile?.storeName || "STORE NAME"}
//                         </p>
//                         <p className="text-sm text-blue-600 mt-1">
//                           {storeProfile?.phone || "0300-1234567"}
//                         </p>
//                       </div>
//                     </div>

//                     {/* Final Thank You Message (KEEP in Print) */}
//                     <div className="border-t-2 border-gray-300 pt-4 lg:pt-6 text-center text-xs lg:text-sm text-gray-600">
//                       <p className="mb-2">Thank you for your business!</p>
//                       <p>
//                         This is a computer-generated invoice - No signature
//                         required
//                       </p>
//                     </div>

//                     {/* Print/Close Buttons (Hidden ONLY during printing) */}
//                     <div className="flex flex-col lg:flex-row gap-3 mt-6 lg:mt-8 no-print print:hidden">
//                       <Button
//                         onClick={() => window.print()}
//                         className="flex-1 bg-black hover:bg-gray-800 text-white print:hidden"
//                       >
//                         Print Invoice
//                       </Button>
//                       <Button
//                         onClick={() => setPrintOpen(false)}
//                         variant="outline"
//                         className="flex-1 border-gray-300 print:hidden"
//                       >
//                         Close
//                       </Button>
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </DialogContent>
//           </Dialog>
//         </div>
//       </main>
//     </div>
//   );
// }

//correct but invoice alignment issue

// "use client";

// import { useEffect, useState } from "react";
// import { useAuthState } from "react-firebase-hooks/auth";
// import { auth } from "@/lib/firebase";
// import {
//   getProducts,
//   getInvoices,
//   createInvoice,
//   deleteInvoice,
//   getStoreProfile,
//   getCustomers,
//   Product,
//   Invoice,
//   InvoiceItem,
//   StoreProfile,
//   Customer,
//   updateProduct,
//   updateInvoice,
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
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Sidebar } from "@/components/sidebar";
// import {
//   Plus,
//   Trash2,
//   Printer,
//   Edit,
//   Save,
//   DollarSign,
//   CheckCircle,
//   Download,
//   Search,
//   ArrowUpDown,
//   X,
//   Eye,
//   ChevronDown,
//   ChevronUp,
// } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import Swal from "sweetalert2";

// export default function InvoicesPage() {
//   const [user] = useAuthState(auth);
//   const { toast } = useToast();
//   const [products, setProducts] = useState<Product[]>([]);
//   const [invoices, setInvoices] = useState<Invoice[]>([]);
//   const [customers, setCustomers] = useState<Customer[]>([]);
//   const [storeProfile, setStoreProfile] = useState<StoreProfile | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [open, setOpen] = useState(false);
//   const [editOpen, setEditOpen] = useState(false);
//   const [printOpen, setPrintOpen] = useState(false);
//   const [paymentOpen, setPaymentOpen] = useState(false);
//   const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
//   const [editingInvoice, setEditingInvoice] = useState<Invoice | null>(null);
//   const [items, setItems] = useState<InvoiceItem[]>([]);
//   const [editItems, setEditItems] = useState<InvoiceItem[]>([]);
//   const [selectedProductId, setSelectedProductId] = useState("");
//   const [editSelectedProductId, setEditSelectedProductId] = useState("");
//   const [selectedQuantity, setSelectedQuantity] = useState("");
//   const [editSelectedQuantity, setEditSelectedQuantity] = useState("");
//   const [discountPercent, setDiscountPercent] = useState(0);
//   const [editDiscountPercent, setEditDiscountPercent] = useState(0);
//   const [selectedCustomerId, setSelectedCustomerId] = useState("");
//   const [editSelectedCustomerId, setEditSelectedCustomerId] = useState("");
//   const [paymentAmount, setPaymentAmount] = useState("");
//   const [paymentMethod, setPaymentMethod] = useState<"cash" | "card" | "bank">(
//     "cash"
//   );
//   const [searchTerm, setSearchTerm] = useState("");
//   const [sortField, setSortField] = useState<"date" | "total" | "status">(
//     "date"
//   );
//   const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
//   const [expandedInvoiceId, setExpandedInvoiceId] = useState<string | null>(
//     null
//   );

//   // Mobile detection like stock page
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     const checkMobile = () => {
//       setIsMobile(window.innerWidth < 768);
//     };

//     checkMobile();
//     window.addEventListener("resize", checkMobile);

//     return () => {
//       window.removeEventListener("resize", checkMobile);
//     };
//   }, []);

//   const fetchData = async () => {
//     if (!user) return;
//     try {
//       const [productsData, invoicesData, customersData, profileData] =
//         await Promise.all([
//           getProducts(user.uid),
//           getInvoices(user.uid),
//           getCustomers(user.uid),
//           getStoreProfile(user.uid),
//         ]);
//       setProducts(productsData);
//       setInvoices(invoicesData);
//       setCustomers(customersData);
//       setStoreProfile(profileData);
//     } catch (error) {
//       console.error("[v0] Error loading invoice data:", error);
//       toast({
//         title: "Error",
//         description: "Failed to load data",
//         variant: "destructive",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, [user, toast]);

//   // Reset form when dialog opens/closes
//   useEffect(() => {
//     if (!open) {
//       setItems([]);
//       setSelectedProductId("");
//       setSelectedQuantity("");
//       setDiscountPercent(0);
//       setSelectedCustomerId("");
//     }
//   }, [open]);

//   // Sort invoices
//   const sortedInvoices = [...invoices].sort((a, b) => {
//     let aValue: any, bValue: any;

//     switch (sortField) {
//       case "date":
//         aValue = a.createdAt ? new Date(a.createdAt).getTime() : 0;
//         bValue = b.createdAt ? new Date(b.createdAt).getTime() : 0;
//         break;
//       case "total":
//         aValue = a.totalAmount;
//         bValue = b.totalAmount;
//         break;
//       case "status":
//         aValue = a.status;
//         bValue = b.status;
//         break;
//       default:
//         aValue = a.createdAt ? new Date(a.createdAt).getTime() : 0;
//         bValue = b.createdAt ? new Date(b.createdAt).getTime() : 0;
//     }

//     if (sortDirection === "asc") {
//       return aValue > bValue ? 1 : -1;
//     } else {
//       return aValue < bValue ? 1 : -1;
//     }
//   });

//   // Filter invoices based on search term
//   const filteredInvoices = sortedInvoices.filter(
//     (invoice) =>
//       invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       (invoice.customerName &&
//         invoice.customerName
//           .toLowerCase()
//           .includes(searchTerm.toLowerCase())) ||
//       invoice.status.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   // Handle sort
//   const handleSort = (field: "date" | "total" | "status") => {
//     if (sortField === field) {
//       setSortDirection(sortDirection === "asc" ? "desc" : "asc");
//     } else {
//       setSortField(field);
//       setSortDirection("desc");
//     }
//   };

//   // Excel Export Function
//   const exportToExcel = () => {
//     if (invoices.length === 0) {
//       toast({
//         title: "Error",
//         description: "No invoices to export",
//         variant: "destructive",
//       });
//       return;
//     }

//     try {
//       const headers = [
//         "Invoice #",
//         "Customer",
//         "Items",
//         "Total",
//         "Paid",
//         "Remaining",
//         "Discount",
//         "Status",
//         "Date & Time",
//       ];
//       const csvData = invoices.map((invoice) => {
//         const subtotal = invoice.items.reduce(
//           (sum, item) => sum + item.total,
//           0
//         );
//         const paidAmount = invoice.paidAmount || 0;
//         const remainingAmount =
//           invoice.remainingAmount || invoice.totalAmount - paidAmount;
//         const discountPercent = invoice.discountPercent || 0;

//         return [
//           invoice.invoiceNumber,
//           invoice.customerName || "Walk-in",
//           invoice.items.length,
//           `PKR ${invoice.totalAmount.toLocaleString()}`,
//           `PKR ${paidAmount.toLocaleString()}`,
//           `PKR ${remainingAmount.toLocaleString()}`,
//           `${discountPercent}%`,
//           invoice.status,
//           invoice.createdAt
//             ? new Date(invoice.createdAt).toLocaleString()
//             : "N/A",
//         ];
//       });

//       const csvContent = [headers, ...csvData]
//         .map((row) => row.map((field) => `"${field}"`).join(","))
//         .join("\n");

//       const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
//       const link = document.createElement("a");
//       const url = URL.createObjectURL(blob);

//       link.setAttribute("href", url);
//       link.setAttribute(
//         "download",
//         `invoices_${new Date().toISOString().split("T")[0]}.csv`
//       );
//       link.style.visibility = "hidden";

//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);

//       toast({
//         title: "Success",
//         description: "Invoices exported successfully",
//       });
//     } catch (error) {
//       console.error("[v0] Error exporting to Excel:", error);
//       toast({
//         title: "Error",
//         description: "Failed to export invoices",
//         variant: "destructive",
//       });
//     }
//   };

//   // Advanced Excel Export with more details
//   const exportDetailedExcel = async () => {
//     if (invoices.length === 0) {
//       toast({
//         title: "Error",
//         description: "No invoices to export",
//         variant: "destructive",
//       });
//       return;
//     }

//     const result = await Swal.fire({
//       title: "Export Options",
//       text: "Choose export format",
//       icon: "question",
//       showCancelButton: true,
//       confirmButtonText: "Detailed Export",
//       cancelButtonText: "Simple Export",
//       confirmButtonColor: "#000000",
//       cancelButtonColor: "#6b7280",
//     });

//     if (result.isConfirmed) {
//       exportDetailedFormat();
//     } else {
//       exportToExcel();
//     }
//   };

//   const exportDetailedFormat = () => {
//     try {
//       const headers = [
//         "Invoice #",
//         "Customer",
//         "Product Name",
//         "Quantity",
//         "Unit Price",
//         "Line Total",
//         "Subtotal",
//         "Discount %",
//         "Discount Amount",
//         "Total Amount",
//         "Paid Amount",
//         "Remaining Amount",
//         "Status",
//         "Date & Time",
//         "Payment Method",
//       ];

//       const csvData: string[][] = [];

//       invoices.forEach((invoice) => {
//         const subtotal = invoice.items.reduce(
//           (sum, item) => sum + item.total,
//           0
//         );
//         const paidAmount = invoice.paidAmount || 0;
//         const remainingAmount =
//           invoice.remainingAmount || invoice.totalAmount - paidAmount;
//         const discountPercent = invoice.discountPercent || 0;
//         const discountAmount = (subtotal * discountPercent) / 100;

//         if (invoice.items.length > 0) {
//           invoice.items.forEach((item, index) => {
//             csvData.push([
//               invoice.invoiceNumber,
//               invoice.customerName || "Walk-in",
//               item.productName,
//               item.quantity.toString(),
//               `PKR ${item.price.toLocaleString()}`,
//               `PKR ${item.total.toLocaleString()}`,
//               index === 0 ? `PKR ${subtotal.toLocaleString()}` : "",
//               index === 0 ? `${discountPercent}%` : "",
//               index === 0 ? `PKR ${discountAmount.toLocaleString()}` : "",
//               index === 0 ? `PKR ${invoice.totalAmount.toLocaleString()}` : "",
//               index === 0 ? `PKR ${paidAmount.toLocaleString()}` : "",
//               index === 0 ? `PKR ${remainingAmount.toLocaleString()}` : "",
//               index === 0 ? invoice.status : "",
//               index === 0
//                 ? invoice.createdAt
//                   ? new Date(invoice.createdAt).toLocaleString()
//                   : "N/A"
//                 : "",
//               index === 0 ? invoice.payments?.[0]?.method || "N/A" : "",
//             ]);
//           });
//         } else {
//           csvData.push([
//             invoice.invoiceNumber,
//             invoice.customerName || "Walk-in",
//             "No Items",
//             "0",
//             "PKR 0",
//             "PKR 0",
//             "PKR 0",
//             "0%",
//             "PKR 0",
//             `PKR ${invoice.totalAmount.toLocaleString()}`,
//             `PKR ${paidAmount.toLocaleString()}`,
//             `PKR ${remainingAmount.toLocaleString()}`,
//             invoice.status,
//             invoice.createdAt
//               ? new Date(invoice.createdAt).toLocaleString()
//               : "N/A",
//             invoice.payments?.[0]?.method || "N/A",
//           ]);
//         }
//       });

//       const csvContent = [headers, ...csvData]
//         .map((row) => row.map((field) => `"${field}"`).join(","))
//         .join("\n");

//       const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
//       const link = document.createElement("a");
//       const url = URL.createObjectURL(blob);

//       link.setAttribute("href", url);
//       link.setAttribute(
//         "download",
//         `detailed_invoices_${new Date().toISOString().split("T")[0]}.csv`
//       );
//       link.style.visibility = "hidden";

//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);

//       toast({
//         title: "Success",
//         description: "Detailed invoices exported successfully",
//       });
//     } catch (error) {
//       console.error("[v0] Error exporting detailed Excel:", error);
//       toast({
//         title: "Error",
//         description: "Failed to export detailed invoices",
//         variant: "destructive",
//       });
//     }
//   };

//   const handleAddItem = () => {
//     if (!selectedProductId) {
//       toast({
//         title: "Error",
//         description: "Please select a product",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!selectedQuantity || Number(selectedQuantity) < 1) {
//       toast({
//         title: "Error",
//         description: "Please enter a valid quantity",
//         variant: "destructive",
//       });
//       return;
//     }

//     const product = products.find((p) => p.id === selectedProductId);
//     if (!product) {
//       toast({
//         title: "Error",
//         description: "Product not found",
//         variant: "destructive",
//       });
//       return;
//     }

//     const quantity = Number(selectedQuantity);

//     if (product.quantity < quantity) {
//       toast({
//         title: "Error",
//         description: `Insufficient stock. Available: ${product.quantity}`,
//         variant: "destructive",
//       });
//       return;
//     }

//     const sellPrice = product.sellPrice || product.price || 0;
//     const newItem: InvoiceItem = {
//       productId: product.id!,
//       productName: product.name,
//       quantity: quantity,
//       price: sellPrice,
//       total: sellPrice * quantity,
//     };

//     setItems([...items, newItem]);
//     setSelectedProductId("");
//     setSelectedQuantity("");
//   };

//   const handleEditAddItem = () => {
//     if (!editSelectedProductId) {
//       toast({
//         title: "Error",
//         description: "Please select a product",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!editSelectedQuantity || Number(editSelectedQuantity) < 1) {
//       toast({
//         title: "Error",
//         description: "Please enter a valid quantity",
//         variant: "destructive",
//       });
//       return;
//     }

//     const product = products.find((p) => p.id === editSelectedProductId);
//     if (!product) {
//       toast({
//         title: "Error",
//         description: "Product not found",
//         variant: "destructive",
//       });
//       return;
//     }

//     const quantity = Number(editSelectedQuantity);

//     const existingItemIndex = editItems.findIndex(
//       (item) => item.productId === editSelectedProductId
//     );

//     if (existingItemIndex >= 0) {
//       const updatedItems = [...editItems];
//       const newQuantity = updatedItems[existingItemIndex].quantity + quantity;

//       if (product.quantity < newQuantity) {
//         toast({
//           title: "Error",
//           description: `Insufficient stock. Available: ${product.quantity}`,
//           variant: "destructive",
//         });
//         return;
//       }

//       updatedItems[existingItemIndex].quantity = newQuantity;
//       updatedItems[existingItemIndex].total =
//         updatedItems[existingItemIndex].price * newQuantity;
//       setEditItems(updatedItems);
//     } else {
//       if (product.quantity < quantity) {
//         toast({
//           title: "Error",
//           description: `Insufficient stock. Available: ${product.quantity}`,
//           variant: "destructive",
//         });
//         return;
//       }

//       const sellPrice = product.sellPrice || product.price || 0;
//       const newItem: InvoiceItem = {
//         productId: product.id!,
//         productName: product.name,
//         quantity: quantity,
//         price: sellPrice,
//         total: sellPrice * quantity,
//       };

//       setEditItems([...editItems, newItem]);
//     }

//     setEditSelectedProductId("");
//     setEditSelectedQuantity("");
//   };

//   const handleRemoveItem = (index: number) => {
//     setItems(items.filter((_, i) => i !== index));
//   };

//   const handleEditRemoveItem = (index: number) => {
//     setEditItems(editItems.filter((_, i) => i !== index));
//   };

//   const handleEditItemQuantity = (index: number, newQuantity: number) => {
//     if (newQuantity < 1) return;

//     const updatedItems = [...editItems];
//     const product = products.find(
//       (p) => p.id === updatedItems[index].productId
//     );

//     if (product && product.quantity < newQuantity) {
//       toast({
//         title: "Error",
//         description: `Insufficient stock. Available: ${product.quantity}`,
//         variant: "destructive",
//       });
//       return;
//     }

//     updatedItems[index].quantity = newQuantity;
//     updatedItems[index].total = updatedItems[index].price * newQuantity;
//     setEditItems(updatedItems);
//   };

//   const subtotal = items.reduce((sum, item) => sum + item.total, 0);
//   const discountAmount = (subtotal * discountPercent) / 100;
//   const totalAmount = subtotal - discountAmount;

//   const editSubtotal = editItems.reduce((sum, item) => sum + item.total, 0);
//   const editDiscountAmount = (editSubtotal * editDiscountPercent) / 100;
//   const editTotalAmount = editSubtotal - editDiscountAmount;

//   // Stock restore function for invoice deletion
//   const restoreProductStock = async (invoiceItems: InvoiceItem[]) => {
//     if (!user) return;

//     try {
//       console.log(
//         "[v0] Restoring stock for deleted invoice items:",
//         invoiceItems
//       );

//       for (const item of invoiceItems) {
//         const product = products.find((p) => p.id === item.productId);
//         if (product) {
//           const currentQuantity = product.quantity || 0;
//           const newQuantity = currentQuantity + item.quantity;

//           console.log(
//             `[v0] Restoring stock for ${product.name}: ${currentQuantity} -> ${newQuantity}`
//           );

//           // Update product stock in Firebase
//           await updateProduct(user.uid, item.productId, {
//             ...product,
//             quantity: newQuantity,
//           });
//         }
//       }

//       console.log("[v0] Stock restored successfully");
//     } catch (error) {
//       console.error("[v0] Error restoring product stock:", error);
//       throw error;
//     }
//   };

//   const handleSaveDraft = async () => {
//     if (items.length === 0) {
//       toast({
//         title: "Error",
//         description: "Add at least one item",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!user) return;

//     try {
//       const invoiceNumber = `INV-${Date.now()}`;
//       const customerId =
//         selectedCustomerId === "walk-in" ? "" : selectedCustomerId;
//       const selectedCustomer = customerId
//         ? customers.find((c) => c.id === customerId)
//         : null;

//       // Create invoice - Firebase service will handle stock automatically
//       await createInvoice(
//         {
//           invoiceNumber,
//           items,
//           totalAmount,
//           discountPercent,
//           status: "draft",
//           userId: user.uid,
//           customerId: customerId,
//           customerName: selectedCustomer?.name || "",
//           paidAmount: 0,
//           remainingAmount: totalAmount,
//           payments: [],
//         },
//         user.email || undefined
//       );

//       // Refresh data to get updated stock
//       await fetchData();

//       // Reset form
//       setItems([]);
//       setDiscountPercent(0);
//       setSelectedCustomerId("");
//       setSelectedProductId("");
//       setSelectedQuantity("");
//       setOpen(false);

//       await Swal.fire({
//         title: "Success!",
//         text: "Invoice saved as draft successfully",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error creating draft invoice:", error);
//       Swal.fire({
//         title: "Error!",
//         text:
//           error instanceof Error
//             ? error.message
//             : "Failed to save draft invoice",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   const handleCreateInvoice = async () => {
//     if (items.length === 0) {
//       toast({
//         title: "Error",
//         description: "Add at least one item",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!user) return;

//     try {
//       const invoiceNumber = `INV-${Date.now()}`;
//       const customerId =
//         selectedCustomerId === "walk-in" ? "" : selectedCustomerId;
//       const selectedCustomer = customerId
//         ? customers.find((c) => c.id === customerId)
//         : null;

//       // Create invoice - Firebase service will handle stock automatically
//       await createInvoice(
//         {
//           invoiceNumber,
//           items,
//           totalAmount,
//           discountPercent,
//           status: "paid",
//           userId: user.uid,
//           customerId: customerId,
//           customerName: selectedCustomer?.name || "",
//           paidAmount: totalAmount,
//           remainingAmount: 0,
//           payments: [
//             {
//               amount: totalAmount,
//               method: "cash",
//               date: new Date().toISOString(),
//               note: "Full payment received",
//             },
//           ],
//         },
//         user.email || undefined
//       );

//       // Refresh data to get updated stock
//       await fetchData();

//       // Reset form
//       setItems([]);
//       setDiscountPercent(0);
//       setSelectedCustomerId("");
//       setSelectedProductId("");
//       setSelectedQuantity("");
//       setOpen(false);

//       await Swal.fire({
//         title: "Success!",
//         text: "Invoice created successfully with full payment",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error creating invoice:", error);
//       Swal.fire({
//         title: "Error!",
//         text:
//           error instanceof Error ? error.message : "Failed to create invoice",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   // Mark as Paid function
//   const handleMarkAsPaid = async (invoice: Invoice) => {
//     if (!user) return;

//     const result = await Swal.fire({
//       title: "Mark as Paid?",
//       text: "This will update the invoice status to paid and record full payment.",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#000000",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, mark as paid!",
//     });

//     if (!result.isConfirmed) return;

//     try {
//       const updatedInvoiceData = {
//         ...invoice,
//         status: "paid",
//         paidAmount: invoice.totalAmount,
//         remainingAmount: 0,
//         payments: [
//           ...(invoice.payments || []),
//           {
//             amount: invoice.totalAmount - (invoice.paidAmount || 0),
//             method: "cash",
//             date: new Date().toISOString(),
//             note: "Full payment received",
//           },
//         ],
//       };

//       const cleanInvoiceData = Object.fromEntries(
//         Object.entries(updatedInvoiceData).filter(
//           ([_, value]) => value !== undefined
//         )
//       );

//       await updateInvoice(user.uid, invoice.id!, cleanInvoiceData);

//       const updatedInvoices = await getInvoices(user.uid);
//       setInvoices(updatedInvoices);

//       await Swal.fire({
//         title: "Success!",
//         text: "Invoice marked as paid successfully",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error marking invoice as paid:", error);
//       Swal.fire({
//         title: "Error!",
//         text:
//           error instanceof Error
//             ? error.message
//             : "Failed to mark invoice as paid",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   const handleEditSubmit = async () => {
//     if (editItems.length === 0) {
//       toast({
//         title: "Error",
//         description: "Add at least one item",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!user || !editingInvoice) return;

//     try {
//       const customerId =
//         editSelectedCustomerId === "walk-in" ? "" : editSelectedCustomerId;
//       const selectedCustomer = customerId
//         ? customers.find((c) => c.id === customerId)
//         : null;

//       const updatedInvoiceData = {
//         ...editingInvoice,
//         items: editItems,
//         totalAmount: editTotalAmount,
//         discountPercent: editDiscountPercent,
//         customerId: customerId || "",
//         customerName: selectedCustomer?.name || "",
//         remainingAmount: editTotalAmount - (editingInvoice.paidAmount || 0),
//       };

//       const cleanInvoiceData = Object.fromEntries(
//         Object.entries(updatedInvoiceData).filter(
//           ([_, value]) => value !== undefined
//         )
//       );

//       await updateInvoice(user.uid, editingInvoice.id!, cleanInvoiceData);

//       const updatedInvoices = await getInvoices(user.uid);
//       setInvoices(updatedInvoices);

//       setEditOpen(false);
//       setEditingInvoice(null);
//       setEditItems([]);
//       setEditDiscountPercent(0);
//       setEditSelectedCustomerId("");
//       setEditSelectedProductId("");
//       setEditSelectedQuantity("");

//       await Swal.fire({
//         title: "Success!",
//         text: "Invoice updated successfully",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error updating invoice:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to update invoice",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   const handlePayment = async () => {
//     if (!selectedInvoice || !paymentAmount || Number(paymentAmount) <= 0) {
//       toast({
//         title: "Error",
//         description: "Please enter a valid payment amount",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!user) return;

//     const paymentValue = Number(paymentAmount);
//     const currentPaid = selectedInvoice.paidAmount || 0;
//     const remainingAmount =
//       selectedInvoice.remainingAmount ||
//       selectedInvoice.totalAmount - currentPaid;

//     if (paymentValue > remainingAmount) {
//       toast({
//         title: "Error",
//         description: `Payment amount cannot exceed remaining amount. Remaining: PKR ${remainingAmount.toLocaleString()}`,
//         variant: "destructive",
//       });
//       return;
//     }

//     try {
//       const newPaidAmount = currentPaid + paymentValue;
//       const newRemainingAmount = selectedInvoice.totalAmount - newPaidAmount;

//       const newPayment = {
//         amount: paymentValue,
//         method: paymentMethod,
//         date: new Date().toISOString(),
//         note: `Payment via ${paymentMethod}`,
//       };

//       const updatedPayments = [...(selectedInvoice.payments || []), newPayment];

//       let newStatus = selectedInvoice.status;
//       if (newRemainingAmount <= 0) {
//         newStatus = "paid";
//       } else if (newPaidAmount > 0) {
//         newStatus = "partial";
//       }

//       const updatedInvoiceData = {
//         ...selectedInvoice,
//         paidAmount: newPaidAmount,
//         remainingAmount: newRemainingAmount,
//         status: newStatus,
//         payments: updatedPayments,
//       };

//       const cleanInvoiceData = Object.fromEntries(
//         Object.entries(updatedInvoiceData).filter(
//           ([_, value]) => value !== undefined
//         )
//       );

//       await updateInvoice(user.uid, selectedInvoice.id!, cleanInvoiceData);

//       const updatedInvoices = await getInvoices(user.uid);
//       setInvoices(updatedInvoices);
//       setPaymentOpen(false);
//       setPaymentAmount("");
//       setPaymentMethod("cash");

//       await Swal.fire({
//         title: "Success!",
//         text: `Payment of PKR ${paymentValue.toLocaleString()} recorded successfully`,
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error recording payment:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to record payment",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   const handleEdit = (invoice: Invoice) => {
//     setEditingInvoice(invoice);
//     setEditItems([...invoice.items]);
//     setEditDiscountPercent(invoice.discountPercent || 0);
//     setEditSelectedCustomerId(invoice.customerId || "walk-in");
//     setEditOpen(true);
//   };

//   // FIXED: Stock restoration on delete
//   const handleDelete = async (invoiceId: string) => {
//     if (!user) return;

//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "This will delete the invoice and restore product stock.",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#000000",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, delete it!",
//     });

//     if (!result.isConfirmed) return;

//     try {
//       const invoiceToDelete = invoices.find((inv) => inv.id === invoiceId);
//       if (invoiceToDelete) {
//         // Restore product stock when invoice is deleted
//         await restoreProductStock(invoiceToDelete.items);
//       }

//       await deleteInvoice(user.uid, invoiceId);

//       // Refresh data to get updated stock
//       await fetchData();

//       await Swal.fire({
//         title: "Deleted!",
//         text: "Invoice has been deleted and stock restored.",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error deleting invoice:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to delete invoice",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   const openPaymentDialog = (invoice: Invoice) => {
//     setSelectedInvoice(invoice);
//     setPaymentAmount("");
//     setPaymentMethod("cash");
//     setPaymentOpen(true);
//   };

//   const toggleInvoiceDetails = (invoiceId: string) => {
//     if (expandedInvoiceId === invoiceId) {
//       setExpandedInvoiceId(null);
//     } else {
//       setExpandedInvoiceId(invoiceId);
//     }
//   };

//   const getMobileModalClass = () => {
//     return isMobile
//       ? "fixed top-60 left-1/2 -translate-x-1/2 max-h-[80vh] overflow-y-auto rounded-xl"
//       : "";
//   };

//   return (
//     <div className="flex min-h-screen bg-gray-50">
//       <Sidebar />
//       <main className="flex-1 lg:ml-64 md:ml-64 md:pt-0 overflow-auto pt-16 lg:pt-0">
//         <div className="p-4 lg:p-6 max-w-7xl mx-auto w-full">
//           {/* Header Section */}
//           <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
//             <div className="w-full lg:w-auto">
//               <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
//                 Invoice Management
//               </h1>
//               <p className="text-gray-600 text-sm lg:text-base">
//                 Create and manage customer invoices
//               </p>
//             </div>
//             <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
//               <Button
//                 onClick={exportDetailedExcel}
//                 variant="outline"
//                 className="bg-white hover:bg-gray-50 text-gray-700 border-gray-300 w-full sm:w-auto justify-center"
//                 size="sm"
//               >
//                 <Download className="w-4 h-4 mr-2" />
//                 Export Excel
//               </Button>
//               <Dialog open={open} onOpenChange={setOpen}>
//                 <DialogTrigger asChild>
//                   <Button
//                     className="bg-gray-900 hover:bg-gray-800 text-white w-full sm:w-auto justify-center"
//                     size="sm"
//                   >
//                     <Plus className="w-4 h-4 mr-2" />
//                     New Invoice
//                   </Button>
//                 </DialogTrigger>
//                 <DialogContent
//                   className={`bg-white border-gray-300 text-black w-full md:max-w-2xl ${getMobileModalClass()}`}
//                 >
//                   <DialogHeader className="border-b border-gray-200 pb-4">
//                     <DialogTitle className="text-xl text-black">
//                       Create New Invoice
//                     </DialogTitle>
//                   </DialogHeader>
//                   <div className="space-y-4 mt-4">
//                     <div className="space-y-2">
//                       <label className="text-sm text-gray-700 mb-2 block">
//                         Select Customer (Optional)
//                       </label>
//                       <Select
//                         value={selectedCustomerId}
//                         onValueChange={setSelectedCustomerId}
//                       >
//                         <SelectTrigger className="bg-white border-gray-300 text-black">
//                           <SelectValue placeholder="Choose a customer" />
//                         </SelectTrigger>
//                         <SelectContent className="bg-white border-gray-300">
//                           <SelectItem value="walk-in" className="text-black">
//                             Walk-in Customer
//                           </SelectItem>
//                           {customers.length === 0 ? (
//                             <SelectItem value="no-customers" disabled>
//                               No customers available
//                             </SelectItem>
//                           ) : (
//                             customers.map((customer) => (
//                               <SelectItem
//                                 key={customer.id}
//                                 value={customer.id!}
//                                 className="text-black"
//                               >
//                                 {customer.name}{" "}
//                                 {customer.phone ? `(${customer.phone})` : ""}
//                               </SelectItem>
//                             ))
//                           )}
//                         </SelectContent>
//                       </Select>
//                     </div>

//                     <div className="space-y-2">
//                       <label className="text-sm text-gray-700 mb-2 block">
//                         Select Product
//                       </label>
//                       <Select
//                         value={selectedProductId}
//                         onValueChange={setSelectedProductId}
//                       >
//                         <SelectTrigger className="bg-white border-gray-300 text-black">
//                           <SelectValue placeholder="Choose a product" />
//                         </SelectTrigger>
//                         <SelectContent className="bg-white border-gray-300">
//                           {products.length === 0 ? (
//                             <SelectItem value="no-products" disabled>
//                               No products available
//                             </SelectItem>
//                           ) : (
//                             products
//                               .filter((p) => p.quantity > 0)
//                               .map((product) => (
//                                 <SelectItem
//                                   key={product.id}
//                                   value={product.id!}
//                                   className="text-black"
//                                 >
//                                   {product.name} (Stock: {product.quantity})
//                                 </SelectItem>
//                               ))
//                           )}
//                         </SelectContent>
//                       </Select>
//                     </div>

//                     <div className="flex flex-col sm:flex-row gap-2">
//                       <Input
//                         type="number"
//                         placeholder="Enter quantity"
//                         value={selectedQuantity}
//                         onChange={(e) => setSelectedQuantity(e.target.value)}
//                         className="bg-white border-gray-300 text-black flex-1"
//                         min="1"
//                       />
//                       <Button
//                         onClick={handleAddItem}
//                         className="bg-black hover:bg-gray-800 text-white sm:w-auto justify-center"
//                       >
//                         Add Item
//                       </Button>
//                     </div>

//                     {items.length > 0 && (
//                       <>
//                         <div className="border border-gray-200 rounded-lg overflow-hidden">
//                           <div className="overflow-x-auto">
//                             <Table>
//                               <TableHeader className="bg-gray-100">
//                                 <TableRow>
//                                   <TableHead className="text-black font-medium text-xs">
//                                     Product
//                                   </TableHead>
//                                   <TableHead className="text-black font-medium text-xs w-20">
//                                     Qty
//                                   </TableHead>
//                                   <TableHead className="text-black font-medium text-xs hidden xs:table-cell">
//                                     Price
//                                   </TableHead>
//                                   <TableHead className="text-black font-medium text-xs">
//                                     Total
//                                   </TableHead>
//                                   <TableHead className="text-black font-medium text-xs w-16">
//                                     Action
//                                   </TableHead>
//                                 </TableRow>
//                               </TableHeader>
//                               <TableBody>
//                                 {items.map((item, idx) => (
//                                   <TableRow
//                                     key={idx}
//                                     className="border-t border-gray-100"
//                                   >
//                                     <TableCell className="text-black text-sm py-2">
//                                       <div
//                                         className="max-w-[120px] truncate"
//                                         title={item.productName}
//                                       >
//                                         {item.productName}
//                                       </div>
//                                     </TableCell>
//                                     <TableCell className="text-black text-sm py-2">
//                                       {item.quantity}
//                                     </TableCell>
//                                     <TableCell className="text-black text-sm py-2 hidden xs:table-cell">
//                                       PKR {item.price.toLocaleString()}
//                                     </TableCell>
//                                     <TableCell className="text-black font-semibold text-sm py-2">
//                                       PKR {item.total.toLocaleString()}
//                                     </TableCell>
//                                     <TableCell className="py-2">
//                                       <Button
//                                         size="sm"
//                                         variant="destructive"
//                                         onClick={() => handleRemoveItem(idx)}
//                                         className="bg-red-100 hover:bg-red-200 border-0 text-red-700 h-7 w-7 p-0"
//                                       >
//                                         ×
//                                       </Button>
//                                     </TableCell>
//                                   </TableRow>
//                                 ))}
//                               </TableBody>
//                             </Table>
//                           </div>
//                         </div>

//                         <div className="space-y-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
//                           <div className="flex justify-between text-black text-sm">
//                             <span>Subtotal:</span>
//                             <span className="font-semibold">
//                               PKR {subtotal.toLocaleString()}
//                             </span>
//                           </div>
//                           <div>
//                             <label className="text-sm text-gray-700 mb-2 block">
//                               Discount (%)
//                             </label>
//                             <Input
//                               type="number"
//                               value={discountPercent}
//                               onChange={(e) =>
//                                 setDiscountPercent(
//                                   Math.max(0, Number(e.target.value))
//                                 )
//                               }
//                               className="bg-white border-gray-300 text-black"
//                               min="0"
//                               max="100"
//                             />
//                             <p className="text-xs text-gray-600 mt-1">
//                               Discount: - PKR {discountAmount.toLocaleString()}
//                             </p>
//                           </div>
//                           <div className="flex justify-between text-lg font-bold text-black pt-3 border-t border-gray-300">
//                             <span>Total:</span>
//                             <span>PKR {totalAmount.toLocaleString()}</span>
//                           </div>
//                         </div>

//                         <div className="flex flex-col sm:flex-row gap-2">
//                           <Button
//                             onClick={handleSaveDraft}
//                             className="flex-1 bg-gray-600 hover:bg-gray-700 text-white"
//                             size="sm"
//                           >
//                             Save as Draft
//                           </Button>
//                           <Button
//                             onClick={handleCreateInvoice}
//                             className="flex-1 bg-black hover:bg-gray-800 text-white"
//                             size="sm"
//                           >
//                             <Save className="w-4 h-4 mr-2" />
//                             Create Invoice
//                           </Button>
//                         </div>
//                       </>
//                     )}

//                     {items.length === 0 && (
//                       <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-lg">
//                         <p className="text-gray-500 text-sm">
//                           Add items to create invoice
//                         </p>
//                       </div>
//                     )}
//                   </div>
//                 </DialogContent>
//               </Dialog>
//             </div>
//           </div>

//           {/* Search and Sort Section */}
//           <div className="flex flex-col lg:flex-row gap-4 mb-6">
//             <div className="flex-1">
//               <div className="relative max-w-md">
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
//                 <Input
//                   placeholder="Search invoices by number, customer or status..."
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   className="pl-10 bg-white border-gray-300 text-gray-900 placeholder-gray-500"
//                 />
//               </div>
//             </div>
//             <div className="flex gap-2">
//               <Select
//                 value={sortField}
//                 onValueChange={(value: "date" | "total" | "status") =>
//                   handleSort(value)
//                 }
//               >
//                 <SelectTrigger className="bg-white border-gray-300 text-gray-900 w-40">
//                   <SelectValue placeholder="Sort by" />
//                 </SelectTrigger>
//                 <SelectContent className="bg-white border-gray-300">
//                   <SelectItem value="date" className="text-gray-900">
//                     Date
//                   </SelectItem>
//                   <SelectItem value="total" className="text-gray-900">
//                     Total Amount
//                   </SelectItem>
//                   <SelectItem value="status" className="text-gray-900">
//                     Status
//                   </SelectItem>
//                 </SelectContent>
//               </Select>
//               <Button
//                 variant="outline"
//                 onClick={() =>
//                   setSortDirection(sortDirection === "asc" ? "desc" : "asc")
//                 }
//                 className="bg-white border-gray-300 text-gray-900"
//               >
//                 <ArrowUpDown className="w-4 h-4" />
//                 {sortDirection === "asc" ? "Asc" : "Desc"}
//               </Button>
//             </div>
//           </div>

//           {/* Invoices Table - Desktop View */}
//           {loading ? (
//             <Card className="bg-white border-gray-200">
//               <CardContent className="flex justify-center items-center py-12">
//                 <div className="text-gray-600">Loading invoices...</div>
//               </CardContent>
//             </Card>
//           ) : filteredInvoices.length === 0 ? (
//             <Card className="bg-white border-gray-200">
//               <CardContent className="text-center py-12">
//                 <p className="text-gray-500 mb-4">
//                   {searchTerm
//                     ? "No invoices found matching your search"
//                     : "No invoices yet"}
//                 </p>
//                 <p className="text-gray-400 text-sm">
//                   {searchTerm
//                     ? "Try adjusting your search terms"
//                     : "Create your first invoice to get started"}
//                 </p>
//               </CardContent>
//             </Card>
//           ) : (
//             <>
//               {/* Desktop View (Hidden on Mobile) */}
//               <div className="hidden md:block">
//                 <Card className="bg-white border-gray-200 overflow-hidden">
//                   <div className="overflow-x-auto">
//                     <Table>
//                       <TableHeader className="bg-gray-50 border-b border-gray-200">
//                         <TableRow>
//                           <TableHead className="text-gray-700 font-semibold text-xs py-3 w-[120px]">
//                             Invoice #
//                           </TableHead>
//                           <TableHead className="text-gray-700 font-semibold text-xs py-3">
//                             Customer
//                           </TableHead>
//                           <TableHead className="text-gray-700 font-semibold text-xs py-3 w-16">
//                             Items
//                           </TableHead>
//                           <TableHead className="text-gray-700 font-semibold text-xs py-3 w-24">
//                             Total
//                           </TableHead>
//                           <TableHead className="text-gray-700 font-semibold text-xs py-3 w-24">
//                             Paid
//                           </TableHead>
//                           <TableHead className="text-gray-700 font-semibold text-xs py-3 w-28">
//                             Remaining
//                           </TableHead>
//                           <TableHead className="text-gray-700 font-semibold text-xs py-3 w-20">
//                             Discount
//                           </TableHead>
//                           <TableHead className="text-gray-700 font-semibold text-xs py-3 w-24">
//                             Status
//                           </TableHead>
//                           <TableHead className="text-gray-700 font-semibold text-xs py-3 w-40">
//                             Date
//                           </TableHead>
//                           <TableHead className="text-gray-700 font-semibold text-xs py-3 w-32">
//                             Actions
//                           </TableHead>
//                         </TableRow>
//                       </TableHeader>
//                       <TableBody>
//                         {filteredInvoices.map((invoice) => {
//                           const subtotal = invoice.items.reduce(
//                             (sum, item) => sum + item.total,
//                             0
//                           );
//                           const paidAmount = invoice.paidAmount || 0;
//                           const remainingAmount =
//                             invoice.remainingAmount ||
//                             invoice.totalAmount - paidAmount;

//                           return (
//                             <TableRow
//                               key={invoice.id}
//                               className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
//                             >
//                               <TableCell className="py-3">
//                                 <div className="text-gray-900 font-medium text-sm">
//                                   {invoice.invoiceNumber}
//                                 </div>
//                               </TableCell>
//                               <TableCell className="py-3">
//                                 <div
//                                   className="text-gray-700 text-sm max-w-[120px] truncate"
//                                   title={invoice.customerName || "Walk-in"}
//                                 >
//                                   {invoice.customerName || "Walk-in"}
//                                 </div>
//                               </TableCell>
//                               <TableCell className="py-3">
//                                 <span className="text-gray-700 text-sm bg-gray-100 px-2 py-1 rounded-full">
//                                   {invoice.items.length}
//                                 </span>
//                               </TableCell>
//                               <TableCell className="py-3">
//                                 <span className="text-gray-900 font-semibold text-sm">
//                                   PKR {invoice.totalAmount.toLocaleString()}
//                                 </span>
//                               </TableCell>
//                               <TableCell className="py-3">
//                                 <span className="text-green-600 font-semibold text-sm">
//                                   PKR {paidAmount.toLocaleString()}
//                                 </span>
//                               </TableCell>
//                               <TableCell className="py-3">
//                                 <span className="text-red-600 font-semibold text-sm">
//                                   PKR {remainingAmount.toLocaleString()}
//                                 </span>
//                               </TableCell>
//                               <TableCell className="py-3">
//                                 <span className="text-gray-700 text-sm">
//                                   {invoice.discountPercent || 0}%
//                                 </span>
//                               </TableCell>
//                               <TableCell className="py-3">
//                                 <span
//                                   className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
//                                     invoice.status === "paid"
//                                       ? "bg-green-100 text-green-800"
//                                       : invoice.status === "partial"
//                                       ? "bg-blue-100 text-blue-800"
//                                       : invoice.status === "sent"
//                                       ? "bg-yellow-100 text-yellow-800"
//                                       : "bg-gray-100 text-gray-800"
//                                   }`}
//                                 >
//                                   {invoice.status}
//                                 </span>
//                               </TableCell>
//                               <TableCell className="py-3">
//                                 <span className="text-gray-600 text-xs">
//                                   {invoice.createdAt
//                                     ? new Date(
//                                         invoice.createdAt
//                                       ).toLocaleDateString()
//                                     : "N/A"}
//                                 </span>
//                               </TableCell>
//                               <TableCell className="py-3">
//                                 <div className="flex items-center gap-1">
//                                   <Button
//                                     size="sm"
//                                     variant="ghost"
//                                     onClick={() => handleEdit(invoice)}
//                                     className="h-8 w-8 p-0 text-gray-600 hover:text-gray-900 hover:bg-gray-100"
//                                     title="Edit"
//                                   >
//                                     <Edit className="w-4 h-4" />
//                                   </Button>

//                                   {invoice.status !== "paid" && (
//                                     <>
//                                       <Button
//                                         size="sm"
//                                         variant="ghost"
//                                         onClick={() =>
//                                           openPaymentDialog(invoice)
//                                         }
//                                         className="h-8 w-8 p-0 text-gray-600 hover:text-green-600 hover:bg-green-50"
//                                         title="Add Payment"
//                                       >
//                                         <DollarSign className="w-4 h-4" />
//                                       </Button>
//                                       {invoice.remainingAmount > 0 && (
//                                         <Button
//                                           size="sm"
//                                           variant="ghost"
//                                           onClick={() =>
//                                             handleMarkAsPaid(invoice)
//                                           }
//                                           className="h-8 w-8 p-0 text-gray-600 hover:text-green-600 hover:bg-green-50"
//                                           title="Mark as Paid"
//                                         >
//                                           <CheckCircle className="w-4 h-4" />
//                                         </Button>
//                                       )}
//                                     </>
//                                   )}

//                                   <Button
//                                     size="sm"
//                                     variant="ghost"
//                                     onClick={() => {
//                                       setSelectedInvoice(invoice);
//                                       setPrintOpen(true);
//                                     }}
//                                     className="h-8 w-8 p-0 text-gray-600 hover:text-blue-600 hover:bg-blue-50"
//                                     title="Print"
//                                   >
//                                     <Printer className="w-4 h-4" />
//                                   </Button>
//                                   <Button
//                                     size="sm"
//                                     variant="ghost"
//                                     onClick={() => handleDelete(invoice.id!)}
//                                     className="h-8 w-8 p-0 text-gray-600 hover:text-red-600 hover:bg-red-50"
//                                     title="Delete"
//                                   >
//                                     <Trash2 className="w-4 h-4" />
//                                   </Button>
//                                 </div>
//                               </TableCell>
//                             </TableRow>
//                           );
//                         })}
//                       </TableBody>
//                     </Table>
//                   </div>
//                 </Card>
//               </div>

//               {/* Mobile View (Visible only on Mobile) */}
//               <div className="md:hidden space-y-3">
//                 {filteredInvoices.map((invoice) => {
//                   const subtotal = invoice.items.reduce(
//                     (sum, item) => sum + item.total,
//                     0
//                   );
//                   const paidAmount = invoice.paidAmount || 0;
//                   const remainingAmount =
//                     invoice.remainingAmount ||
//                     invoice.totalAmount - paidAmount;
//                   const isExpanded = expandedInvoiceId === invoice.id;

//                   return (
//                     <Card
//                       key={invoice.id}
//                       className="bg-white border-gray-200 overflow-hidden"
//                     >
//                       <CardContent className="p-4">
//                         {/* Main Invoice Info */}
//                         <div className="flex justify-between items-start mb-3">
//                           <div>
//                             <h3 className="font-bold text-gray-900">
//                               {invoice.invoiceNumber}
//                             </h3>
//                             <p className="text-sm text-gray-600 mt-1">
//                               {invoice.customerName || "Walk-in"}
//                             </p>
//                           </div>
//                           <div className="text-right">
//                             <p className="font-bold text-gray-900">
//                               PKR {invoice.totalAmount.toLocaleString()}
//                             </p>
//                             <span
//                               className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-1 ${
//                                 invoice.status === "paid"
//                                   ? "bg-green-100 text-green-800"
//                                   : invoice.status === "partial"
//                                   ? "bg-blue-100 text-blue-800"
//                                   : invoice.status === "sent"
//                                   ? "bg-yellow-100 text-yellow-800"
//                                   : "bg-gray-100 text-gray-800"
//                               }`}
//                             >
//                               {invoice.status}
//                             </span>
//                           </div>
//                         </div>

//                         {/* Quick Info Row */}
//                         <div className="grid grid-cols-2 gap-2 mb-3">
//                           <div className="text-sm">
//                             <span className="text-gray-600">Items:</span>{" "}
//                             <span className="font-medium">
//                               {invoice.items.length}
//                             </span>
//                           </div>
//                           <div className="text-sm">
//                             <span className="text-gray-600">Discount:</span>{" "}
//                             <span className="font-medium">
//                               {invoice.discountPercent || 0}%
//                             </span>
//                           </div>
//                           <div className="text-sm">
//                             <span className="text-gray-600">Paid:</span>{" "}
//                             <span className="font-medium text-green-600">
//                               PKR {paidAmount.toLocaleString()}
//                             </span>
//                           </div>
//                           <div className="text-sm">
//                             <span className="text-gray-600">Remaining:</span>{" "}
//                             <span className="font-medium text-red-600">
//                               PKR {remainingAmount.toLocaleString()}
//                             </span>
//                           </div>
//                         </div>

//                         {/* Expandable Details Section */}
//                         {isExpanded && (
//                           <div className="mt-4 pt-4 border-t border-gray-200 space-y-3">
//                             <div className="text-sm">
//                               <p className="text-gray-600">
//                                 <span className="font-medium">Date:</span>{" "}
//                                 {invoice.createdAt
//                                   ? new Date(
//                                       invoice.createdAt
//                                     ).toLocaleDateString()
//                                   : "N/A"}
//                               </p>
//                               <p className="text-gray-600 mt-1">
//                                 <span className="font-medium">Time:</span>{" "}
//                                 {invoice.createdAt
//                                   ? new Date(
//                                       invoice.createdAt
//                                     ).toLocaleTimeString()
//                                   : "N/A"}
//                               </p>
//                             </div>

//                             {/* Items Summary */}
//                             {invoice.items.length > 0 && (
//                               <div className="mt-3">
//                                 <h4 className="font-medium text-sm text-gray-700 mb-2">
//                                   Items:
//                                 </h4>
//                                 <div className="space-y-2">
//                                   {invoice.items.slice(0, 3).map((item, idx) => (
//                                     <div
//                                       key={idx}
//                                       className="flex justify-between text-sm"
//                                     >
//                                       <span className="text-gray-600">
//                                         {item.productName}
//                                       </span>
//                                       <span className="font-medium">
//                                         {item.quantity} × PKR{" "}
//                                         {item.price.toLocaleString()}
//                                       </span>
//                                     </div>
//                                   ))}
//                                   {invoice.items.length > 3 && (
//                                     <p className="text-xs text-gray-500">
//                                       +{invoice.items.length - 3} more items
//                                     </p>
//                                   )}
//                                 </div>
//                               </div>
//                             )}

//                             {/* Payment History */}
//                             {invoice.payments && invoice.payments.length > 0 && (
//                               <div className="mt-3">
//                                 <h4 className="font-medium text-sm text-gray-700 mb-2">
//                                   Payments:
//                                 </h4>
//                                 <div className="space-y-2">
//                                   {invoice.payments.map((payment, idx) => (
//                                     <div
//                                       key={idx}
//                                       className="flex justify-between text-sm"
//                                     >
//                                       <span className="text-gray-600">
//                                         {payment.method}
//                                       </span>
//                                       <span className="font-medium text-green-600">
//                                         PKR {payment.amount.toLocaleString()}
//                                       </span>
//                                     </div>
//                                   ))}
//                                 </div>
//                               </div>
//                             )}
//                           </div>
//                         )}

//                         {/* Action Buttons */}
//                         <div className="flex justify-between items-center mt-4">
//                           <Button
//                             size="sm"
//                             variant="outline"
//                             onClick={() => toggleInvoiceDetails(invoice.id!)}
//                             className="text-gray-600 border-gray-300"
//                           >
//                             {isExpanded ? (
//                               <>
//                                 <ChevronUp className="w-4 h-4 mr-1" />
//                                 Less Details
//                               </>
//                             ) : (
//                               <>
//                                 <Eye className="w-4 h-4 mr-1" />
//                                 View Details
//                               </>
//                             )}
//                           </Button>
//                           <div className="flex gap-1">
//                             {invoice.status !== "paid" && (
//                               <>
//                                 <Button
//                                   size="sm"
//                                   variant="ghost"
//                                   onClick={() => openPaymentDialog(invoice)}
//                                   className="h-8 w-8 p-0 text-gray-600 hover:text-green-600 hover:bg-green-50"
//                                   title="Add Payment"
//                                 >
//                                   <DollarSign className="w-4 h-4" />
//                                 </Button>
//                                 {invoice.remainingAmount > 0 && (
//                                   <Button
//                                     size="sm"
//                                     variant="ghost"
//                                     onClick={() => handleMarkAsPaid(invoice)}
//                                     className="h-8 w-8 p-0 text-gray-600 hover:text-green-600 hover:bg-green-50"
//                                     title="Mark as Paid"
//                                   >
//                                     <CheckCircle className="w-4 h-4" />
//                                   </Button>
//                                 )}
//                               </>
//                             )}
//                             <Button
//                               size="sm"
//                               variant="ghost"
//                               onClick={() => {
//                                 setSelectedInvoice(invoice);
//                                 setPrintOpen(true);
//                               }}
//                               className="h-8 w-8 p-0 text-gray-600 hover:text-blue-600 hover:bg-blue-50"
//                               title="Print"
//                             >
//                               <Printer className="w-4 h-4" />
//                             </Button>
//                             <Button
//                               size="sm"
//                               variant="ghost"
//                               onClick={() => handleDelete(invoice.id!)}
//                               className="h-8 w-8 p-0 text-gray-600 hover:text-red-600 hover:bg-red-50"
//                               title="Delete"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </Button>
//                           </div>
//                         </div>
//                       </CardContent>
//                     </Card>
//                   );
//                 })}
//               </div>
//             </>
//           )}

//           {/* Edit Invoice Dialog */}
//           <Dialog open={editOpen} onOpenChange={setEditOpen}>
//             <DialogContent
//               className={`
//                 bg-white border-gray-300 text-black w-full md:max-w-2xl
//                 md:max-h-[80vh]       /* PC: Height limit */
//                 md:overflow-y-auto    /* PC: Content scroll instead of cutting */
//                 ${getMobileModalClass()}
//               `}
//             >
//               <DialogHeader className="border-b border-gray-200 pb-4">
//                 <DialogTitle className="text-xl text-black">
//                   Edit Invoice
//                 </DialogTitle>
//               </DialogHeader>
//               <div className="space-y-4 mt-4">
//                 <div className="space-y-2">
//                   <label className="text-sm text-gray-700 mb-2 block">
//                     Select Customer (Optional)
//                   </label>
//                   <Select
//                     value={editSelectedCustomerId}
//                     onValueChange={setEditSelectedCustomerId}
//                   >
//                     <SelectTrigger className="bg-white border-gray-300 text-black">
//                       <SelectValue placeholder="Choose a customer" />
//                     </SelectTrigger>
//                     <SelectContent className="bg-white border-gray-300">
//                       <SelectItem value="walk-in" className="text-black">
//                         Walk-in Customer
//                       </SelectItem>
//                       {customers.length === 0 ? (
//                         <SelectItem value="no-customers" disabled>
//                           No customers available
//                         </SelectItem>
//                       ) : (
//                         customers.map((customer) => (
//                           <SelectItem
//                             key={customer.id}
//                             value={customer.id!}
//                             className="text-black"
//                           >
//                             {customer.name}{" "}
//                             {customer.phone ? `(${customer.phone})` : ""}
//                           </SelectItem>
//                         ))
//                       )}
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 <div className="space-y-2">
//                   <label className="text-sm text-gray-700 mb-2 block">
//                     Select Product
//                   </label>
//                   <Select
//                     value={editSelectedProductId}
//                     onValueChange={setEditSelectedProductId}
//                   >
//                     <SelectTrigger className="bg-white border-gray-300 text-black">
//                       <SelectValue placeholder="Choose a product" />
//                     </SelectTrigger>
//                     <SelectContent className="bg-white border-gray-300">
//                       {products.length === 0 ? (
//                         <SelectItem value="no-products" disabled>
//                           No products available
//                         </SelectItem>
//                       ) : (
//                         products
//                           .filter((p) => p.quantity > 0)
//                           .map((product) => (
//                             <SelectItem
//                               key={product.id}
//                               value={product.id!}
//                               className="text-black"
//                             >
//                               {product.name} (Stock: {product.quantity})
//                             </SelectItem>
//                           ))
//                       )}
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 <div className="flex flex-col sm:flex-row gap-2">
//                   <Input
//                     type="number"
//                     placeholder="Enter quantity"
//                     value={editSelectedQuantity}
//                     onChange={(e) => setEditSelectedQuantity(e.target.value)}
//                     className="bg-white border-gray-300 text-black flex-1"
//                     min="1"
//                   />
//                   <Button
//                     onClick={handleEditAddItem}
//                     className="bg-black hover:bg-gray-800 text-white sm:w-auto justify-center"
//                   >
//                     Add Item
//                   </Button>
//                 </div>

//                 {editItems.length > 0 && (
//                   <>
//                     <div className="border border-gray-200 rounded-lg overflow-hidden">
//                       <div className="overflow-x-auto">
//                         <Table>
//                           <TableHeader className="bg-gray-100">
//                             <TableRow>
//                               <TableHead className="text-black font-medium text-xs">
//                                 Product
//                               </TableHead>
//                               <TableHead className="text-black font-medium text-xs w-24">
//                                 Qty
//                               </TableHead>
//                               <TableHead className="text-black font-medium text-xs hidden xs:table-cell">
//                                 Price
//                               </TableHead>
//                               <TableHead className="text-black font-medium text-xs">
//                                 Total
//                               </TableHead>
//                               <TableHead className="text-black font-medium text-xs w-16">
//                                 Action
//                               </TableHead>
//                             </TableRow>
//                           </TableHeader>
//                           <TableBody>
//                             {editItems.map((item, idx) => (
//                               <TableRow
//                                 key={idx}
//                                 className="border-t border-gray-100"
//                               >
//                                 <TableCell className="text-black text-sm py-2">
//                                   <div
//                                     className="max-w-[120px] truncate"
//                                     title={item.productName}
//                                   >
//                                     {item.productName}
//                                   </div>
//                                 </TableCell>
//                                 <TableCell className="text-black text-sm py-2">
//                                   <Input
//                                     type="number"
//                                     value={item.quantity}
//                                     onChange={(e) =>
//                                       handleEditItemQuantity(
//                                         idx,
//                                         Math.max(1, Number(e.target.value))
//                                       )
//                                     }
//                                     className="w-20 bg-white border-gray-300 text-black text-xs h-7"
//                                     min={1}
//                                   />
//                                 </TableCell>
//                                 <TableCell className="text-black text-sm py-2 hidden xs:table-cell">
//                                   PKR {item.price.toLocaleString()}
//                                 </TableCell>
//                                 <TableCell className="text-black font-semibold text-sm py-2">
//                                   PKR {item.total.toLocaleString()}
//                                 </TableCell>
//                                 <TableCell className="py-2">
//                                   <Button
//                                     size="sm"
//                                     variant="destructive"
//                                     onClick={() => handleEditRemoveItem(idx)}
//                                     className="bg-red-100 hover:bg-red-200 border-0 text-red-700 h-7 w-7 p-0"
//                                   >
//                                     ×
//                                   </Button>
//                                 </TableCell>
//                               </TableRow>
//                             ))}
//                           </TableBody>
//                         </Table>
//                       </div>
//                     </div>

//                     <div className="space-y-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
//                       <div className="flex justify-between text-black text-sm">
//                         <span>Subtotal:</span>
//                         <span className="font-semibold">
//                           PKR {editSubtotal.toLocaleString()}
//                         </span>
//                       </div>
//                       <div>
//                         <label className="text-sm text-gray-700 mb-2 block">
//                           Discount (%)
//                         </label>
//                         <Input
//                           type="number"
//                           value={editDiscountPercent}
//                           onChange={(e) =>
//                             setEditDiscountPercent(
//                               Math.max(0, Number(e.target.value))
//                             )
//                           }
//                           className="bg-white border-gray-300 text-black"
//                           min="0"
//                           max="100"
//                         />
//                         <p className="text-xs text-gray-600 mt-1">
//                           Discount: - PKR {editDiscountAmount.toLocaleString()}
//                         </p>
//                       </div>
//                       <div className="flex justify-between text-lg font-bold text-black pt-3 border-t border-gray-300">
//                         <span>Total:</span>
//                         <span>PKR {editTotalAmount.toLocaleString()}</span>
//                       </div>
//                     </div>
//                   </>
//                 )}

//                 <Button
//                   onClick={handleEditSubmit}
//                   className="w-full bg-black hover:bg-gray-800 text-white"
//                   disabled={editItems.length === 0}
//                 >
//                   Update Invoice
//                 </Button>
//               </div>
//             </DialogContent>
//           </Dialog>

//           {/* Payment Dialog */}
//           <Dialog open={paymentOpen} onOpenChange={setPaymentOpen}>
//             <DialogContent
//               className={`bg-white border-gray-300 text-black w-full md:max-w-md ${getMobileModalClass()}`}
//             >
//               <DialogHeader className="border-b border-gray-200 pb-4">
//                 <DialogTitle className="text-xl text-black">
//                   Record Payment
//                 </DialogTitle>
//               </DialogHeader>
//               {selectedInvoice && (
//                 <div className="space-y-4 mt-4">
//                   <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-2">
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Invoice:</span>{" "}
//                       {selectedInvoice.invoiceNumber}
//                     </p>
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Customer:</span>{" "}
//                       {selectedInvoice.customerName || "Walk-in"}
//                     </p>
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Total Amount:</span> PKR{" "}
//                       {selectedInvoice.totalAmount.toLocaleString()}
//                     </p>
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Paid Amount:</span> PKR{" "}
//                       {(selectedInvoice.paidAmount || 0).toLocaleString()}
//                     </p>
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Remaining:</span> PKR{" "}
//                       {(
//                         selectedInvoice.remainingAmount ||
//                         selectedInvoice.totalAmount -
//                           (selectedInvoice.paidAmount || 0)
//                       ).toLocaleString()}
//                     </p>
//                   </div>

//                   <div>
//                     <label className="text-sm text-gray-700 mb-2 block">
//                       Payment Amount (PKR)
//                     </label>
//                     <Input
//                       type="number"
//                       placeholder="0"
//                       value={paymentAmount}
//                       onChange={(e) => setPaymentAmount(e.target.value)}
//                       className="bg-white border-gray-300 text-black"
//                       min="0"
//                       max={
//                         selectedInvoice.remainingAmount ||
//                         selectedInvoice.totalAmount -
//                           (selectedInvoice.paidAmount || 0)
//                       }
//                     />
//                     <p className="text-xs text-gray-500 mt-1">
//                       Maximum allowed: PKR{" "}
//                       {(
//                         selectedInvoice.remainingAmount ||
//                         selectedInvoice.totalAmount -
//                           (selectedInvoice.paidAmount || 0)
//                       ).toLocaleString()}
//                     </p>
//                   </div>

//                   <div>
//                     <label className="text-sm text-gray-700 mb-2 block">
//                       Payment Method
//                     </label>
//                     <Select
//                       value={paymentMethod}
//                       onValueChange={(value: "cash" | "card" | "bank") =>
//                         setPaymentMethod(value)
//                       }
//                     >
//                       <SelectTrigger className="bg-white border-gray-300 text-black">
//                         <SelectValue placeholder="Select payment method" />
//                       </SelectTrigger>
//                       <SelectContent className="bg-white border-gray-300">
//                         <SelectItem value="cash" className="text-black">
//                           Cash
//                         </SelectItem>
//                         <SelectItem value="card" className="text-black">
//                           Card
//                         </SelectItem>
//                         <SelectItem value="bank" className="text-black">
//                           Bank Transfer
//                         </SelectItem>
//                       </SelectContent>
//                     </Select>
//                   </div>

//                   <Button
//                     onClick={handlePayment}
//                     className="w-full bg-black hover:bg-gray-800 text-white"
//                   >
//                     Record Payment
//                   </Button>
//                 </div>
//               )}
//             </DialogContent>
//           </Dialog>

//           <Dialog open={printOpen} onOpenChange={setPrintOpen}>
//             <DialogContent
//               className={`bg-white border-gray-300 text-black w-full max-w-3xl p-0 h-150 ${
//                 isMobile
//                   ? "fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-h-[90vh] overflow-y-auto rounded-xl shadow-lg w-[95vw]"
//                   : ""
//               }`}
//             >
//               <DialogHeader className="sr-only">
//                 <DialogTitle>Print Invoice</DialogTitle>
//               </DialogHeader>
//               {selectedInvoice && (
//                 <div className="p-4 lg:p-8 bg-white text-black print:p-0 min-w-0 overflow-x-auto">
//                   <div className="w-full">
//                     {/* INVOICE PRINT CONTENT - SEPARATED FOR CLEAN CODE */}
//                     <InvoicePrintContent
//                       invoice={selectedInvoice}
//                       storeProfile={storeProfile}
//                     />

//                     {/* Print/Close Buttons (Hidden ONLY during printing) */}
//                     <div className="flex flex-col lg:flex-row gap-3 mt-6 lg:mt-8 no-print print:hidden">
//                       <Button
//                         onClick={() => window.print()}
//                         className="flex-1 bg-black hover:bg-gray-800 text-white print:hidden"
//                       >
//                         Print Invoice
//                       </Button>
//                       <Button
//                         onClick={() => setPrintOpen(false)}
//                         variant="outline"
//                         className="flex-1 border-gray-300 print:hidden"
//                       >
//                         Close
//                       </Button>
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </DialogContent>
//           </Dialog>
//         </div>
//       </main>
//     </div>
//   );
// }

// // SEPARATE COMPONENT FOR PRINT CONTENT FOR CLEAN CODE
// function InvoicePrintContent({ invoice, storeProfile }: {
//   invoice: Invoice,
//   storeProfile: StoreProfile | null
// }) {
//   const subtotal = invoice.items.reduce((sum, item) => sum + item.total, 0);
//   const paidAmount = invoice.paidAmount || 0;
//   const remainingAmount = invoice.remainingAmount || invoice.totalAmount - paidAmount;
//   const discountPercent = invoice.discountPercent || 0;
//   const discountAmount = (subtotal * discountPercent) / 100;

//   return (
//     <>
//       {/* Invoice Header Section (Hidden in Print) */}
//       <div className="mb-6 lg:mb-8 pb-4 lg:pb-6 border-b-2 border-gray-300">
//         <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
//           <div>
//             <h1 className="text-2xl lg:text-3xl font-bold text-black print:hidden">
//               INVOICE
//             </h1>
//             <p className="text-gray-600 mt-2 text-sm lg:text-base print:hidden">
//               Professional Invoice Billing
//             </p>
//           </div>
//           <div className="text-left lg:text-right print:hidden">
//             <div className="border-2 border-blue-600 rounded-lg p-3 text-center">
//               <p className="text-base lg:text-lg font-bold text-blue-600">
//                 {storeProfile?.storeName || "Store Name"}
//               </p>
//               <p className="text-sm text-blue-600">
//                 {storeProfile?.phone || "0300-0000000"}
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Invoice Details Section */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-6 lg:mb-8">
//         <div>
//           <h3 className="font-bold text-base lg:text-lg text-black ml-2">
//             {storeProfile?.storeName || "Store Name"}
//           </h3>
//           <p className="text-sm ml-2 mb-2">
//             {storeProfile?.phone || "0300-0000000"}
//           </p>
//           <h3 className="font-bold text-base lg:text-lg mb-2 ml-2 text-black print:hidden">
//             Invoice Details
//           </h3>
//           <p className="text-xs lg:text-sm text-gray-700 ml-2">
//             <span className="font-semibold">Invoice #:</span>{" "}
//             {invoice.invoiceNumber}
//           </p>
//           <p className="text-xs lg:text-sm text-gray-700 ml-2">
//             <span className="font-semibold">Date:</span>{" "}
//             {invoice.createdAt
//               ? new Date(invoice.createdAt).toLocaleDateString()
//               : "N/A"}
//           </p>
//           <p className="text-xs lg:text-sm text-gray-700 ml-2">
//             <span className="font-semibold">Time:</span>{" "}
//             {invoice.createdAt
//               ? new Date(invoice.createdAt).toLocaleTimeString()
//               : "N/A"}
//           </p>
//           <p className="text-xs lg:text-sm text-gray-700 ml-2">
//             <span className="font-semibold">Customer:</span>{" "}
//             {invoice.customerName || "Walk-in Customer"}
//           </p>
//           <p className="text-xs lg:text-sm text-gray-700 ml-2">
//             <span className="font-semibold">Status:</span>{" "}
//             {invoice.status.toUpperCase()}
//           </p>
//         </div>
//         <div className="text-left lg:text-right print:hidden">
//           <h3 className="font-bold text-base lg:text-lg mb-2 text-black ml-2">
//             {storeProfile?.storeName || "Store Name"}
//           </h3>
//           <p className="text-xs lg:text-sm text-gray-600 ml-2">
//             Premium Business Suite
//           </p>
//           <p className="text-xs lg:text-sm text-gray-600 mt-2 ml-2">
//             Generated on {new Date().toLocaleDateString()}
//             {invoice.createdAt
//               ? new Date(invoice.createdAt).toLocaleTimeString()
//               : "N/A"}
//           </p>
//         </div>
//       </div>

//       {/* Items Table Section (KEEP in Print) */}
//       <div className="overflow-x-auto">
//         <table className="w-full mb-6 lg:mb-8 border-collapse text-sm lg:text-base min-w-full">
//           <thead>
//             <tr className="bg-black text-white">
//               <th className="text-left p-2 lg:p-3 font-bold text-sm w-auto">
//                 Product Name
//               </th>
//               <th className="text-center p-2 lg:p-3 font-bold text-sm w-[15%]">
//                 Quantity
//               </th>
//               <th className="text-right p-2 lg:p-3 font-bold text-sm hidden sm:table-cell w-[20%]">
//                 Unit Price
//               </th>
//               <th className="text-right p-2 lg:p-3 font-bold text-sm w-[20%]">
//                 Total
//               </th>
//             </tr>
//           </thead>
//           <tbody>
//             {invoice.items.map((item, idx) => (
//               <tr
//                 key={idx}
//                 className="border-b border-gray-300 hover:bg-gray-50"
//               >
//                 <td className="p-2 lg:p-3 text-black text-sm">
//                   {item.productName}
//                 </td>
//                 <td className="p-2 lg:p-3 text-center text-black font-semibold text-sm">
//                   {item.quantity}
//                 </td>
//                 <td className="p-2 lg:p-3 text-right text-black hidden sm:table-cell text-sm">
//                   PKR {item.price.toLocaleString()}
//                 </td>
//                 <td className="p-2 lg:p-3 text-right text-black font-bold text-sm">
//                   PKR {item.total.toLocaleString()}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Totals Summary Section (KEEP in Print) */}
//       <div className="flex justify-center mb-6 lg:mb-8">
//         <div className="w-full sm:max-w-sm lg:w-96">
//           <div className="flex justify-between py-2 border-t-2 border-gray-300 ml-2">
//             <span className="font-semibold text-gray-700 text-sm">
//               Subtotal:
//             </span>
//             <span className="text-black text-sm mr-2">
//               PKR {subtotal.toLocaleString()}
//             </span>
//           </div>
//           {discountPercent > 0 && (
//             <div className="flex justify-between py-2 text-red-600 text-sm ml-2">
//               <span className="font-semibold">
//                 Discount ({discountPercent}%):
//               </span>
//               <span className="mr-2">
//                 - PKR {discountAmount.toLocaleString()}
//               </span>
//             </div>
//           )}
//           <div className="flex justify-between py-3 text-base lg:text-lg font-bold bg-gray-100 px-3 rounded border-b-2 border-gray-300">
//             <span className="text-black">Total Amount:</span>
//             <span className="text-black">
//               PKR {invoice.totalAmount.toLocaleString()}
//             </span>
//           </div>

//           {paidAmount > 0 && (
//             <>
//               <div className="flex justify-between py-2 text-green-600 border-t border-gray-300 text-sm ml-2">
//                 <span className="font-semibold">Paid Amount:</span>
//                 <span className="mr-2">PKR {paidAmount.toLocaleString()}</span>
//               </div>
//               <div className="flex justify-between py-2 text-red-600 text-sm ml-2">
//                 <span className="font-semibold">Remaining Amount:</span>
//                 <span className="mr-2">PKR {remainingAmount.toLocaleString()}</span>
//               </div>
//             </>
//           )}
//         </div>
//       </div>

//       {/* Middle Store Detail Footer / Stamp (HIDE in Print) */}
//       <div className="flex justify-center my-6 lg:my-8 print:hidden">
//         <div className="border-2 border-blue-600 px-4 lg:px-6 py-3 lg:py-4 text-center">
//           <p className="text-base lg:text-lg font-bold text-blue-600">
//             {storeProfile?.storeName || "STORE NAME"}
//           </p>
//           <p className="text-sm text-blue-600 mt-1">
//             {storeProfile?.phone || "0300-1234567"}
//           </p>
//         </div>
//       </div>

//       {/* Final Thank You Message (KEEP in Print) */}
//       <div className="border-t-2 border-gray-300 pt-4 lg:pt-6 text-center text-xs lg:text-sm text-gray-600">
//         <p className="mb-2">Thank you for your business!</p>
//         <p>
//           This is a computer-generated invoice - No signature required
//         </p>
//       </div>
//     </>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "@/lib/firebase";
import {
  getProducts,
  getInvoices,
  createInvoice,
  deleteInvoice,
  getStoreProfile,
  getCustomers,
  Product,
  Invoice,
  InvoiceItem,
  StoreProfile,
  Customer,
  updateProduct,
  updateInvoice,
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
  Trash2,
  Printer,
  Edit,
  Save,
  DollarSign,
  CheckCircle,
  Download,
  Search,
  ArrowUpDown,
  X,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Swal from "sweetalert2";

export default function InvoicesPage() {
  const [user] = useAuthState(auth);
  const { toast } = useToast();
  const [products, setProducts] = useState<Product[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [storeProfile, setStoreProfile] = useState<StoreProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [printOpen, setPrintOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [editingInvoice, setEditingInvoice] = useState<Invoice | null>(null);
  const [items, setItems] = useState<InvoiceItem[]>([]);
  const [editItems, setEditItems] = useState<InvoiceItem[]>([]);
  const [selectedProductId, setSelectedProductId] = useState("");
  const [editSelectedProductId, setEditSelectedProductId] = useState("");
  const [selectedQuantity, setSelectedQuantity] = useState("");
  const [editSelectedQuantity, setEditSelectedQuantity] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [editDiscountPercent, setEditDiscountPercent] = useState(0);
  const [selectedCustomerId, setSelectedCustomerId] = useState("");
  const [editSelectedCustomerId, setEditSelectedCustomerId] = useState("");
  const [paymentAmount, setPaymentAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "card" | "bank">(
    "cash"
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState<"date" | "total" | "status">(
    "date"
  );
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  // Mobile detection like stock page
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  const fetchData = async () => {
    if (!user) return;
    try {
      const [productsData, invoicesData, customersData, profileData] =
        await Promise.all([
          getProducts(user.uid),
          getInvoices(user.uid),
          getCustomers(user.uid),
          getStoreProfile(user.uid),
        ]);
      setProducts(productsData);
      setInvoices(invoicesData);
      setCustomers(customersData);
      setStoreProfile(profileData);
    } catch (error) {
      console.error("[v0] Error loading invoice data:", error);
      toast({
        title: "Error",
        description: "Failed to load data",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user, toast]);

  // Reset form when dialog opens/closes
  useEffect(() => {
    if (!open) {
      setItems([]);
      setSelectedProductId("");
      setSelectedQuantity("");
      setDiscountPercent(0);
      setSelectedCustomerId("");
    }
  }, [open]);

  // Sort invoices
  const sortedInvoices = [...invoices].sort((a, b) => {
    let aValue: any, bValue: any;

    switch (sortField) {
      case "date":
        aValue = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        bValue = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        break;
      case "total":
        aValue = a.totalAmount;
        bValue = b.totalAmount;
        break;
      case "status":
        aValue = a.status;
        bValue = b.status;
        break;
      default:
        aValue = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        bValue = b.createdAt ? new Date(b.createdAt).getTime() : 0;
    }

    if (sortDirection === "asc") {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  // Filter invoices based on search term
  const filteredInvoices = sortedInvoices.filter(
    (invoice) =>
      invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (invoice.customerName &&
        invoice.customerName
          .toLowerCase()
          .includes(searchTerm.toLowerCase())) ||
      invoice.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle sort
  const handleSort = (field: "date" | "total" | "status") => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  // Excel Export Function
  const exportToExcel = () => {
    if (invoices.length === 0) {
      toast({
        title: "Error",
        description: "No invoices to export",
        variant: "destructive",
      });
      return;
    }

    try {
      const headers = [
        "Invoice #",
        "Customer",
        "Items",
        "Total",
        "Paid",
        "Remaining",
        "Discount",
        "Status",
        "Date & Time",
      ];
      const csvData = invoices.map((invoice) => {
        const subtotal = invoice.items.reduce(
          (sum, item) => sum + item.total,
          0
        );
        const paidAmount = invoice.paidAmount || 0;
        const remainingAmount =
          invoice.remainingAmount || invoice.totalAmount - paidAmount;
        const discountPercent = invoice.discountPercent || 0;

        return [
          invoice.invoiceNumber,
          invoice.customerName || "Walk-in",
          invoice.items.length,
          `PKR ${invoice.totalAmount.toLocaleString()}`,
          `PKR ${paidAmount.toLocaleString()}`,
          `PKR ${remainingAmount.toLocaleString()}`,
          `${discountPercent}%`,
          invoice.status,
          invoice.createdAt
            ? new Date(invoice.createdAt).toLocaleString()
            : "N/A",
        ];
      });

      const csvContent = [headers, ...csvData]
        .map((row) => row.map((field) => `"${field}"`).join(","))
        .join("\n");

      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);

      link.setAttribute("href", url);
      link.setAttribute(
        "download",
        `invoices_${new Date().toISOString().split("T")[0]}.csv`
      );
      link.style.visibility = "hidden";

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast({
        title: "Success",
        description: "Invoices exported successfully",
      });
    } catch (error) {
      console.error("[v0] Error exporting to Excel:", error);
      toast({
        title: "Error",
        description: "Failed to export invoices",
        variant: "destructive",
      });
    }
  };

  // Advanced Excel Export with more details
  const exportDetailedExcel = async () => {
    if (invoices.length === 0) {
      toast({
        title: "Error",
        description: "No invoices to export",
        variant: "destructive",
      });
      return;
    }

    const result = await Swal.fire({
      title: "Export Options",
      text: "Choose export format",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Detailed Export",
      cancelButtonText: "Simple Export",
      confirmButtonColor: "#000000",
      cancelButtonColor: "#6b7280",
    });

    if (result.isConfirmed) {
      exportDetailedFormat();
    } else {
      exportToExcel();
    }
  };

  const exportDetailedFormat = () => {
    try {
      const headers = [
        "Invoice #",
        "Customer",
        "Product Name",
        "Quantity",
        "Unit Price",
        "Line Total",
        "Subtotal",
        "Discount %",
        "Discount Amount",
        "Total Amount",
        "Paid Amount",
        "Remaining Amount",
        "Status",
        "Date & Time",
        "Payment Method",
      ];

      const csvData: string[][] = [];

      invoices.forEach((invoice) => {
        const subtotal = invoice.items.reduce(
          (sum, item) => sum + item.total,
          0
        );
        const paidAmount = invoice.paidAmount || 0;
        const remainingAmount =
          invoice.remainingAmount || invoice.totalAmount - paidAmount;
        const discountPercent = invoice.discountPercent || 0;
        const discountAmount = (subtotal * discountPercent) / 100;

        if (invoice.items.length > 0) {
          invoice.items.forEach((item, index) => {
            csvData.push([
              invoice.invoiceNumber,
              invoice.customerName || "Walk-in",
              item.productName,
              item.quantity.toString(),
              `PKR ${item.price.toLocaleString()}`,
              `PKR ${item.total.toLocaleString()}`,
              index === 0 ? `PKR ${subtotal.toLocaleString()}` : "",
              index === 0 ? `${discountPercent}%` : "",
              index === 0 ? `PKR ${discountAmount.toLocaleString()}` : "",
              index === 0 ? `PKR ${invoice.totalAmount.toLocaleString()}` : "",
              index === 0 ? `PKR ${paidAmount.toLocaleString()}` : "",
              index === 0 ? `PKR ${remainingAmount.toLocaleString()}` : "",
              index === 0 ? invoice.status : "",
              index === 0
                ? invoice.createdAt
                  ? new Date(invoice.createdAt).toLocaleString()
                  : "N/A"
                : "",
              index === 0 ? invoice.payments?.[0]?.method || "N/A" : "",
            ]);
          });
        } else {
          csvData.push([
            invoice.invoiceNumber,
            invoice.customerName || "Walk-in",
            "No Items",
            "0",
            "PKR 0",
            "PKR 0",
            "PKR 0",
            "0%",
            "PKR 0",
            `PKR ${invoice.totalAmount.toLocaleString()}`,
            `PKR ${paidAmount.toLocaleString()}`,
            `PKR ${remainingAmount.toLocaleString()}`,
            invoice.status,
            invoice.createdAt
              ? new Date(invoice.createdAt).toLocaleString()
              : "N/A",
            invoice.payments?.[0]?.method || "N/A",
          ]);
        }
      });

      const csvContent = [headers, ...csvData]
        .map((row) => row.map((field) => `"${field}"`).join(","))
        .join("\n");

      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);

      link.setAttribute("href", url);
      link.setAttribute(
        "download",
        `detailed_invoices_${new Date().toISOString().split("T")[0]}.csv`
      );
      link.style.visibility = "hidden";

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast({
        title: "Success",
        description: "Detailed invoices exported successfully",
      });
    } catch (error) {
      console.error("[v0] Error exporting detailed Excel:", error);
      toast({
        title: "Error",
        description: "Failed to export detailed invoices",
        variant: "destructive",
      });
    }
  };

  const handleAddItem = () => {
    if (!selectedProductId) {
      toast({
        title: "Error",
        description: "Please select a product",
        variant: "destructive",
      });
      return;
    }

    if (!selectedQuantity || Number(selectedQuantity) < 1) {
      toast({
        title: "Error",
        description: "Please enter a valid quantity",
        variant: "destructive",
      });
      return;
    }

    const product = products.find((p) => p.id === selectedProductId);
    if (!product) {
      toast({
        title: "Error",
        description: "Product not found",
        variant: "destructive",
      });
      return;
    }

    const quantity = Number(selectedQuantity);

    if (product.quantity < quantity) {
      toast({
        title: "Error",
        description: `Insufficient stock. Available: ${product.quantity}`,
        variant: "destructive",
      });
      return;
    }

    const sellPrice = product.sellPrice || product.price || 0;
    const newItem: InvoiceItem = {
      productId: product.id!,
      productName: product.name,
      quantity: quantity,
      price: sellPrice,
      total: sellPrice * quantity,
    };

    setItems([...items, newItem]);
    setSelectedProductId("");
    setSelectedQuantity("");
  };

  const handleEditAddItem = () => {
    if (!editSelectedProductId) {
      toast({
        title: "Error",
        description: "Please select a product",
        variant: "destructive",
      });
      return;
    }

    if (!editSelectedQuantity || Number(editSelectedQuantity) < 1) {
      toast({
        title: "Error",
        description: "Please enter a valid quantity",
        variant: "destructive",
      });
      return;
    }

    const product = products.find((p) => p.id === editSelectedProductId);
    if (!product) {
      toast({
        title: "Error",
        description: "Product not found",
        variant: "destructive",
      });
      return;
    }

    const quantity = Number(editSelectedQuantity);

    const existingItemIndex = editItems.findIndex(
      (item) => item.productId === editSelectedProductId
    );

    if (existingItemIndex >= 0) {
      const updatedItems = [...editItems];
      const newQuantity = updatedItems[existingItemIndex].quantity + quantity;

      if (product.quantity < newQuantity) {
        toast({
          title: "Error",
          description: `Insufficient stock. Available: ${product.quantity}`,
          variant: "destructive",
        });
        return;
      }

      updatedItems[existingItemIndex].quantity = newQuantity;
      updatedItems[existingItemIndex].total =
        updatedItems[existingItemIndex].price * newQuantity;
      setEditItems(updatedItems);
    } else {
      if (product.quantity < quantity) {
        toast({
          title: "Error",
          description: `Insufficient stock. Available: ${product.quantity}`,
          variant: "destructive",
        });
        return;
      }

      const sellPrice = product.sellPrice || product.price || 0;
      const newItem: InvoiceItem = {
        productId: product.id!,
        productName: product.name,
        quantity: quantity,
        price: sellPrice,
        total: sellPrice * quantity,
      };

      setEditItems([...editItems, newItem]);
    }

    setEditSelectedProductId("");
    setEditSelectedQuantity("");
  };

  const handleRemoveItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleEditRemoveItem = (index: number) => {
    setEditItems(editItems.filter((_, i) => i !== index));
  };

  const handleEditItemQuantity = (index: number, newQuantity: number) => {
    if (newQuantity < 1) return;

    const updatedItems = [...editItems];
    const product = products.find(
      (p) => p.id === updatedItems[index].productId
    );

    if (product && product.quantity < newQuantity) {
      toast({
        title: "Error",
        description: `Insufficient stock. Available: ${product.quantity}`,
        variant: "destructive",
      });
      return;
    }

    updatedItems[index].quantity = newQuantity;
    updatedItems[index].total = updatedItems[index].price * newQuantity;
    setEditItems(updatedItems);
  };

  const subtotal = items.reduce((sum, item) => sum + item.total, 0);
  const discountAmount = (subtotal * discountPercent) / 100;
  const totalAmount = subtotal - discountAmount;

  const editSubtotal = editItems.reduce((sum, item) => sum + item.total, 0);
  const editDiscountAmount = (editSubtotal * editDiscountPercent) / 100;
  const editTotalAmount = editSubtotal - editDiscountAmount;

  // Stock restore function for invoice deletion
  const restoreProductStock = async (invoiceItems: InvoiceItem[]) => {
    if (!user) return;

    try {
      console.log(
        "[v0] Restoring stock for deleted invoice items:",
        invoiceItems
      );

      for (const item of invoiceItems) {
        const product = products.find((p) => p.id === item.productId);
        if (product) {
          const currentQuantity = product.quantity || 0;
          const newQuantity = currentQuantity + item.quantity;

          console.log(
            `[v0] Restoring stock for ${product.name}: ${currentQuantity} -> ${newQuantity}`
          );

          // Update product stock in Firebase
          await updateProduct(user.uid, item.productId, {
            ...product,
            quantity: newQuantity,
          });
        }
      }

      console.log("[v0] Stock restored successfully");
    } catch (error) {
      console.error("[v0] Error restoring product stock:", error);
      throw error;
    }
  };

  const handleSaveDraft = async () => {
    if (items.length === 0) {
      toast({
        title: "Error",
        description: "Add at least one item",
        variant: "destructive",
      });
      return;
    }

    if (!user) return;

    try {
      const invoiceNumber = `INV-${Date.now()}`;
      const customerId =
        selectedCustomerId === "walk-in" ? "" : selectedCustomerId;
      const selectedCustomer = customerId
        ? customers.find((c) => c.id === customerId)
        : null;

      // Create invoice - Firebase service will handle stock automatically
      await createInvoice(
        {
          invoiceNumber,
          items,
          totalAmount,
          discountPercent,
          status: "draft",
          userId: user.uid,
          customerId: customerId,
          customerName: selectedCustomer?.name || "",
          paidAmount: 0,
          remainingAmount: totalAmount,
          payments: [],
        },
        user.email || undefined
      );

      // Refresh data to get updated stock
      await fetchData();

      // Reset form
      setItems([]);
      setDiscountPercent(0);
      setSelectedCustomerId("");
      setSelectedProductId("");
      setSelectedQuantity("");
      setOpen(false);

      await Swal.fire({
        title: "Success!",
        text: "Invoice saved as draft successfully",
        icon: "success",
        confirmButtonColor: "#000000",
      });
    } catch (error) {
      console.error("[v0] Error creating draft invoice:", error);
      Swal.fire({
        title: "Error!",
        text:
          error instanceof Error
            ? error.message
            : "Failed to save draft invoice",
        icon: "error",
        confirmButtonColor: "#000000",
      });
    }
  };

  const handleCreateInvoice = async () => {
    if (items.length === 0) {
      toast({
        title: "Error",
        description: "Add at least one item",
        variant: "destructive",
      });
      return;
    }

    if (!user) return;

    try {
      const invoiceNumber = `INV-${Date.now()}`;
      const customerId =
        selectedCustomerId === "walk-in" ? "" : selectedCustomerId;
      const selectedCustomer = customerId
        ? customers.find((c) => c.id === customerId)
        : null;

      // Create invoice - Firebase service will handle stock automatically
      await createInvoice(
        {
          invoiceNumber,
          items,
          totalAmount,
          discountPercent,
          status: "paid",
          userId: user.uid,
          customerId: customerId,
          customerName: selectedCustomer?.name || "",
          paidAmount: totalAmount,
          remainingAmount: 0,
          payments: [
            {
              amount: totalAmount,
              method: "cash",
              date: new Date().toISOString(),
              note: "Full payment received",
            },
          ],
        },
        user.email || undefined
      );

      // Refresh data to get updated stock
      await fetchData();

      // Reset form
      setItems([]);
      setDiscountPercent(0);
      setSelectedCustomerId("");
      setSelectedProductId("");
      setSelectedQuantity("");
      setOpen(false);

      await Swal.fire({
        title: "Success!",
        text: "Invoice created successfully with full payment",
        icon: "success",
        confirmButtonColor: "#000000",
      });
    } catch (error) {
      console.error("[v0] Error creating invoice:", error);
      Swal.fire({
        title: "Error!",
        text:
          error instanceof Error ? error.message : "Failed to create invoice",
        icon: "error",
        confirmButtonColor: "#000000",
      });
    }
  };

  // Mark as Paid function
  const handleMarkAsPaid = async (invoice: Invoice) => {
    if (!user) return;

    const result = await Swal.fire({
      title: "Mark as Paid?",
      text: "This will update the invoice status to paid and record full payment.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#000000",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, mark as paid!",
    });

    if (!result.isConfirmed) return;

    try {
      const updatedInvoiceData = {
        ...invoice,
        status: "paid",
        paidAmount: invoice.totalAmount,
        remainingAmount: 0,
        payments: [
          ...(invoice.payments || []),
          {
            amount: invoice.totalAmount - (invoice.paidAmount || 0),
            method: "cash",
            date: new Date().toISOString(),
            note: "Full payment received",
          },
        ],
      };

      const cleanInvoiceData = Object.fromEntries(
        Object.entries(updatedInvoiceData).filter(
          ([_, value]) => value !== undefined
        )
      );

      await updateInvoice(user.uid, invoice.id!, cleanInvoiceData);

      const updatedInvoices = await getInvoices(user.uid);
      setInvoices(updatedInvoices);

      await Swal.fire({
        title: "Success!",
        text: "Invoice marked as paid successfully",
        icon: "success",
        confirmButtonColor: "#000000",
      });
    } catch (error) {
      console.error("[v0] Error marking invoice as paid:", error);
      Swal.fire({
        title: "Error!",
        text:
          error instanceof Error
            ? error.message
            : "Failed to mark invoice as paid",
        icon: "error",
        confirmButtonColor: "#000000",
      });
    }
  };

  const handleEditSubmit = async () => {
    if (editItems.length === 0) {
      toast({
        title: "Error",
        description: "Add at least one item",
        variant: "destructive",
      });
      return;
    }

    if (!user || !editingInvoice) return;

    try {
      const customerId =
        editSelectedCustomerId === "walk-in" ? "" : editSelectedCustomerId;
      const selectedCustomer = customerId
        ? customers.find((c) => c.id === customerId)
        : null;

      const updatedInvoiceData = {
        ...editingInvoice,
        items: editItems,
        totalAmount: editTotalAmount,
        discountPercent: editDiscountPercent,
        customerId: customerId || "",
        customerName: selectedCustomer?.name || "",
        remainingAmount: editTotalAmount - (editingInvoice.paidAmount || 0),
      };

      const cleanInvoiceData = Object.fromEntries(
        Object.entries(updatedInvoiceData).filter(
          ([_, value]) => value !== undefined
        )
      );

      await updateInvoice(user.uid, editingInvoice.id!, cleanInvoiceData);

      const updatedInvoices = await getInvoices(user.uid);
      setInvoices(updatedInvoices);

      setEditOpen(false);
      setEditingInvoice(null);
      setEditItems([]);
      setEditDiscountPercent(0);
      setEditSelectedCustomerId("");
      setEditSelectedProductId("");
      setEditSelectedQuantity("");

      await Swal.fire({
        title: "Success!",
        text: "Invoice updated successfully",
        icon: "success",
        confirmButtonColor: "#000000",
      });
    } catch (error) {
      console.error("[v0] Error updating invoice:", error);
      Swal.fire({
        title: "Error!",
        text: "Failed to update invoice",
        icon: "error",
        confirmButtonColor: "#000000",
      });
    }
  };

  const handlePayment = async () => {
    if (!selectedInvoice || !paymentAmount || Number(paymentAmount) <= 0) {
      toast({
        title: "Error",
        description: "Please enter a valid payment amount",
        variant: "destructive",
      });
      return;
    }

    if (!user) return;

    const paymentValue = Number(paymentAmount);
    const currentPaid = selectedInvoice.paidAmount || 0;
    const remainingAmount =
      selectedInvoice.remainingAmount ||
      selectedInvoice.totalAmount - currentPaid;

    if (paymentValue > remainingAmount) {
      toast({
        title: "Error",
        description: `Payment amount cannot exceed remaining amount. Remaining: PKR ${remainingAmount.toLocaleString()}`,
        variant: "destructive",
      });
      return;
    }

    try {
      const newPaidAmount = currentPaid + paymentValue;
      const newRemainingAmount = selectedInvoice.totalAmount - newPaidAmount;

      const newPayment = {
        amount: paymentValue,
        method: paymentMethod,
        date: new Date().toISOString(),
        note: `Payment via ${paymentMethod}`,
      };

      const updatedPayments = [...(selectedInvoice.payments || []), newPayment];

      let newStatus = selectedInvoice.status;
      if (newRemainingAmount <= 0) {
        newStatus = "paid";
      } else if (newPaidAmount > 0) {
        newStatus = "partial";
      }

      const updatedInvoiceData = {
        ...selectedInvoice,
        paidAmount: newPaidAmount,
        remainingAmount: newRemainingAmount,
        status: newStatus,
        payments: updatedPayments,
      };

      const cleanInvoiceData = Object.fromEntries(
        Object.entries(updatedInvoiceData).filter(
          ([_, value]) => value !== undefined
        )
      );

      await updateInvoice(user.uid, selectedInvoice.id!, cleanInvoiceData);

      const updatedInvoices = await getInvoices(user.uid);
      setInvoices(updatedInvoices);
      setPaymentOpen(false);
      setPaymentAmount("");
      setPaymentMethod("cash");

      await Swal.fire({
        title: "Success!",
        text: `Payment of PKR ${paymentValue.toLocaleString()} recorded successfully`,
        icon: "success",
        confirmButtonColor: "#000000",
      });
    } catch (error) {
      console.error("[v0] Error recording payment:", error);
      Swal.fire({
        title: "Error!",
        text: "Failed to record payment",
        icon: "error",
        confirmButtonColor: "#000000",
      });
    }
  };

  const handleEdit = (invoice: Invoice) => {
    setEditingInvoice(invoice);
    setEditItems([...invoice.items]);
    setEditDiscountPercent(invoice.discountPercent || 0);
    setEditSelectedCustomerId(invoice.customerId || "walk-in");
    setEditOpen(true);
  };

  // FIXED: Stock restoration on delete
  const handleDelete = async (invoiceId: string) => {
    if (!user) return;

    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This will delete the invoice and restore product stock.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#000000",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    });

    if (!result.isConfirmed) return;

    try {
      const invoiceToDelete = invoices.find((inv) => inv.id === invoiceId);
      if (invoiceToDelete) {
        // Restore product stock when invoice is deleted
        await restoreProductStock(invoiceToDelete.items);
      }

      await deleteInvoice(user.uid, invoiceId);

      // Refresh data to get updated stock
      await fetchData();

      await Swal.fire({
        title: "Deleted!",
        text: "Invoice has been deleted and stock restored.",
        icon: "success",
        confirmButtonColor: "#000000",
      });
    } catch (error) {
      console.error("[v0] Error deleting invoice:", error);
      Swal.fire({
        title: "Error!",
        text: "Failed to delete invoice",
        icon: "error",
        confirmButtonColor: "#000000",
      });
    }
  };

  const openPaymentDialog = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setPaymentAmount("");
    setPaymentMethod("cash");
    setPaymentOpen(true);
  };




  // Helper function to check insufficient stock
const checkInsufficientStock = (productId: string, quantity: number) => {
  const product = products.find(p => p.id === productId);
  if (!product) return true; // product not found
  return product.quantity < quantity;
};

// Component for showing insufficient stock error
const InsufficientStockCheck = ({ 
  productId, 
  quantity, 
  products 
}: { 
  productId: string, 
  quantity: number, 
  products: Product[] 
}) => {
  const product = products.find(p => p.id === productId);
  
  if (!product) return null;
  
  if (product.quantity < quantity) {
    return (
      <p className="text-xs text-red-600 font-medium mt-1">
        ⚠️ Insufficient stock. Available: {product.quantity}
      </p>
    );
  }
  
  return (
    <p className="text-xs text-green-600 font-medium mt-1">
      ✓ Stock available: {product.quantity}
    </p>
  );
};
  // Custom class for mobile modal handling

  const getMobileModalClassRP = () => {
    return isMobile
      ? "fixed top-65 left-1/2 -translate-x-1/2 max-h-[80vh] overflow-y-scroll rounded-xl"
      : "";
  };
  const getMobileModalClassE = () => {
    return isMobile
      ? "fixed top-85 left-1/2 -translate-x-1/2 max-h-[80vh] overflow-y-scroll rounded-xl"
      : "";
  };

  const getMobileModalClass = () => {
    return isMobile
      ? "fixed top-80 left-1/2 -translate-x-1/2 max-h-[80vh] overflow-y-auto rounded-xl"
      : "";
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 lg:ml-64 md:ml-64 md:pt-0 overflow-auto pt-16 lg:pt-0">
        <div className="p-4 lg:p-6 max-w-7xl mx-auto w-full">
          {/* Header Section */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
            <div className="w-full lg:w-auto">
              <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                Invoice Management
              </h1>
              <p className="text-gray-600 text-sm lg:text-base">
                Create and manage customer invoices
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <Button
                onClick={exportDetailedExcel}
                variant="outline"
                className="bg-white hover:bg-gray-50 text-gray-700 border-gray-300 w-full sm:w-auto justify-center"
                size="sm"
              >
                <Download className="w-4 h-4 mr-2" />
                Export Excel
              </Button>
              <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                  <Button
                    className="bg-gray-900 hover:bg-gray-800 text-white w-full sm:w-auto justify-center"
                    size="sm"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    New Invoice
                  </Button>
                </DialogTrigger>
                {/* 1. ✅ FIX: Added max-h-[90vh] overflow-y-auto for desktop scroll */}
                {/* <DialogContent
                  className={`bg-white border-gray-300 text-black w-full md:max-w-2xl max-h-[90vh] overflow-y-auto ${getMobileModalClass()}`}
                 >
                  <DialogHeader className="border-b border-gray-200 pb-4">
                    <DialogTitle className="text-xl text-black">
                      Create New Invoice
                    </DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 mt-4">
                    <div className="space-y-2">
                      <label className="text-sm text-gray-700 mb-2 block">
                        Select Customer (Optional)
                      </label>
                      <Select
                        value={selectedCustomerId}
                        onValueChange={setSelectedCustomerId}
                      >
                        <SelectTrigger className="bg-white border-gray-300 text-black">
                          <SelectValue placeholder="Choose a customer" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-gray-300">
                          <SelectItem value="walk-in" className="text-black">
                            Walk-in Customer
                          </SelectItem>
                          {customers.length === 0 ? (
                            <SelectItem value="no-customers" disabled>
                              No customers available
                            </SelectItem>
                          ) : (
                            customers.map((customer) => (
                              <SelectItem
                                key={customer.id}
                                value={customer.id!}
                                className="text-black"
                              >
                                {customer.name}{" "}
                                {customer.phone ? `(${customer.phone})` : ""}
                              </SelectItem>
                            ))
                          )}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm text-gray-700 mb-2 block">
                        Select Product
                      </label>
                      <Select
                        value={selectedProductId}
                        onValueChange={setSelectedProductId}
                      >
                        <SelectTrigger className="bg-white border-gray-300 text-black">
                          <SelectValue placeholder="Choose a product" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-gray-300">
                          {products.length === 0 ? (
                            <SelectItem value="no-products" disabled>
                              No products available
                            </SelectItem>
                          ) : (
                            products.map((product) => (
                              <SelectItem
                                key={product.id}
                                value={product.id!}
                                className={`text-black ${
                                  product.quantity === 0
                                    ? "opacity-50 cursor-not-allowed"
                                    : ""
                                }`}
                                disabled={product.quantity === 0} // disable if quantity is 0
                              >
                                {product.name} ({product.quantity} in stock)
                              </SelectItem>
                            ))
                          )}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <label className="text-sm text-gray-700 mb-2 block">
                          Quantity
                        </label>
                        <Input
                          type="number"
                          placeholder="0"
                          value={selectedQuantity}
                          onChange={(e) => setSelectedQuantity(e.target.value)}
                          className="bg-white border-gray-300 text-black"
                          min="1"
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              handleAddItem();
                            }
                          }}
                        />
                      </div>
                      <div className="flex items-end">
                        <Button
                          onClick={handleAddItem}
                          className="w-full bg-gray-900 hover:bg-gray-800 text-white"
                        >
                          <Plus className="w-4 h-4 mr-2" /> Add Item
                        </Button>
                      </div>
                    </div>

                    {items.length > 0 && (
                      <>
                        <div className="mt-4">
                          <h3 className="text-lg font-semibold text-black mb-2">
                            Invoice Items ({items.length})
                          </h3>
                          <div className="overflow-x-auto border rounded-lg">
                            <Table>
                              <TableHeader className="bg-gray-50">
                                <TableRow>
                                  <TableHead className="text-black text-sm">
                                    Product
                                  </TableHead>
                                  <TableHead className="text-center text-black text-sm w-[80px]">
                                    Qty
                                  </TableHead>
                                  <TableHead className="text-right text-black text-sm">
                                    Price
                                  </TableHead>
                                  <TableHead className="text-right text-black text-sm w-[40px]"></TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {items.map((item, index) => (
                                  <TableRow key={index}>
                                    <TableCell className="font-medium text-sm text-black">
                                      {item.productName}
                                    </TableCell>
                                    <TableCell className="text-center text-sm text-gray-700">
                                      {item.quantity}
                                    </TableCell>
                                    <TableCell className="text-right text-sm text-black font-semibold">
                                      PKR {item.total.toLocaleString()}
                                    </TableCell>
                                    <TableCell className="text-right">
                                      <Button
                                        size="sm"
                                        variant="ghost"
                                        onClick={() => handleRemoveItem(index)}
                                        className="h-8 w-8 p-0 text-red-600 hover:bg-red-50"
                                      >
                                        <X className="w-4 h-4" />
                                      </Button>
                                    </TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          </div>
                        </div>

                        <div className="space-y-2 mt-4">
                          <label className="text-sm text-gray-700 mb-2 block">
                            Discount (%)
                          </label>
                          <Input
                            type="number"
                            placeholder="0"
                            value={discountPercent}
                            onChange={(e) =>
                              setDiscountPercent(
                                Math.max(0, Number(e.target.value))
                              )
                            }
                            className="bg-white border-gray-300 text-black placeholder-gray-400"
                            min="0"
                            max="100"
                          />
                          <p className="text-xs text-gray-600 mt-1">
                            Discount: - PKR {discountAmount.toLocaleString()}
                          </p>
                        </div>
                        <div className="flex justify-between text-base md:text-lg font-bold text-black pt-2 border-t border-gray-300">
                          <span>Total:</span>
                          <span>PKR {totalAmount.toLocaleString()}</span>
                        </div>
                      </>
                    )}
                    <div className="flex gap-3 pt-2">
                      <Button
                        onClick={handleSaveDraft}
                        className="w-full bg-gray-500 hover:bg-gray-600 text-white border-0 flex-1"
                        disabled={items.length === 0}
                      >
                        Save as Draft
                      </Button>
                      <Button
                        onClick={handleCreateInvoice}
                        className="w-full bg-black hover:bg-gray-900 text-white border-0 flex-1"
                        disabled={items.length === 0}
                      >
                        Create Invoice (Paid)
                      </Button>
                    </div>
                  </div>
                </DialogContent> */}


<DialogContent
  className={`bg-white border-gray-300 text-black w-full md:max-w-2xl max-h-[90vh] overflow-y-auto ${getMobileModalClass()}`}
>
  <DialogHeader className="border-b border-gray-200 pb-4">
    <DialogTitle className="text-xl text-black">
      Create New Invoice
    </DialogTitle>
  </DialogHeader>
  <div className="space-y-4 mt-4">
    <div className="space-y-2">
      <label className="text-sm text-gray-700 mb-2 block">
        Select Customer (Optional)
      </label>
      <Select
        value={selectedCustomerId}
        onValueChange={setSelectedCustomerId}
      >
        <SelectTrigger className="bg-white border-gray-300 text-black">
          <SelectValue placeholder="Choose a customer" />
        </SelectTrigger>
        <SelectContent className="bg-white border-gray-300">
          <SelectItem value="walk-in" className="text-black">
            Walk-in Customer
          </SelectItem>
          {customers.length === 0 ? (
            <SelectItem value="no-customers" disabled>
              No customers available
            </SelectItem>
          ) : (
            customers.map((customer) => (
              <SelectItem
                key={customer.id}
                value={customer.id!}
                className="text-black"
              >
                {customer.name}{" "}
                {customer.phone ? `(${customer.phone})` : ""}
              </SelectItem>
            ))
          )}
        </SelectContent>
      </Select>
    </div>

    <div className="space-y-2">
      <label className="text-sm text-gray-700 mb-2 block">
        Select Product
      </label>
      <Select
        value={selectedProductId}
        onValueChange={setSelectedProductId}
      >
        <SelectTrigger className="bg-white border-gray-300 text-black">
          <SelectValue placeholder="Choose a product" />
        </SelectTrigger>
        <SelectContent className="bg-white border-gray-300">
          {products.length === 0 ? (
            <SelectItem value="no-products" disabled>
              No products available
            </SelectItem>
          ) : (
            products.map((product) => (
              <SelectItem
                key={product.id}
                value={product.id!}
                className={`text-black ${
                  product.quantity === 0
                    ? "opacity-50 cursor-not-allowed"
                    : ""
                }`}
                disabled={product.quantity === 0}
              >
                {product.name} ({product.quantity} in stock)
              </SelectItem>
            ))
          )}
        </SelectContent>
      </Select>
    </div>

    <div className="grid grid-cols-2 gap-3">
      <div className="space-y-2">
        <label className="text-sm text-gray-700 mb-2 block">
          Quantity
        </label>
        <Input
          type="number"
          placeholder="0"
          value={selectedQuantity}
          onChange={(e) => setSelectedQuantity(e.target.value)}
          className="bg-white border-gray-300 text-black"
          min="1"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleAddItem();
            }
          }}
        />
        {/* Insufficient stock error message */}
        {selectedProductId && selectedQuantity && (
          <InsufficientStockCheck 
            productId={selectedProductId}
            quantity={Number(selectedQuantity)}
            products={products}
          />
        )}
      </div>
      <div className="flex items-end">
        <Button
          onClick={handleAddItem}
          className="w-full bg-gray-900 hover:bg-gray-800 text-white"
          disabled={selectedProductId && selectedQuantity ? 
            checkInsufficientStock(selectedProductId, Number(selectedQuantity)) : false
          }
        >
          <Plus className="w-4 h-4 mr-2" /> Add Item
        </Button>
      </div>
    </div>

    {items.length > 0 && (
      <>
        <div className="mt-4">
          <h3 className="text-lg font-semibold text-black mb-2">
            Invoice Items ({items.length})
          </h3>
          <div className="overflow-x-auto border rounded-lg">
            <Table>
              <TableHeader className="bg-gray-50">
                <TableRow>
                  <TableHead className="text-black text-sm">
                    Product
                  </TableHead>
                  <TableHead className="text-center text-black text-sm w-[80px]">
                    Qty
                  </TableHead>
                  <TableHead className="text-right text-black text-sm">
                    Price
                  </TableHead>
                  <TableHead className="text-right text-black text-sm w-[40px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium text-sm text-black">
                      {item.productName}
                    </TableCell>
                    <TableCell className="text-center text-sm text-gray-700">
                      {item.quantity}
                    </TableCell>
                    <TableCell className="text-right text-sm text-black font-semibold">
                      PKR {item.total.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleRemoveItem(index)}
                        className="h-8 w-8 p-0 text-red-600 hover:bg-red-50"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>

        <div className="space-y-2 mt-4">
          <label className="text-sm text-gray-700 mb-2 block">
            Discount (%)
          </label>
          <Input
            type="number"
            placeholder="0"
            value={discountPercent}
            onChange={(e) =>
              setDiscountPercent(
                Math.max(0, Number(e.target.value))
              )
            }
            className="bg-white border-gray-300 text-black placeholder-gray-400"
            min="0"
            max="100"
          />
          <p className="text-xs text-gray-600 mt-1">
            Discount: - PKR {discountAmount.toLocaleString()}
          </p>
        </div>
        <div className="flex justify-between text-base md:text-lg font-bold text-black pt-2 border-t border-gray-300">
          <span>Total:</span>
          <span>PKR {totalAmount.toLocaleString()}</span>
        </div>
      </>
    )}
    <div className="flex gap-3 pt-2">
      <Button
        onClick={handleSaveDraft}
        className="w-full bg-gray-500 hover:bg-gray-600 text-white border-0 flex-1"
        disabled={items.length === 0}
      >
        Save as Draft
      </Button>
      <Button
        onClick={handleCreateInvoice}
        className="w-full bg-black hover:bg-gray-900 text-white border-0 flex-1"
        disabled={items.length === 0}
      >
        Create Invoice (Paid)
      </Button>
    </div>
  </div>
</DialogContent>



              </Dialog>
              {/* Edit Dialog */}
              <Dialog open={editOpen} onOpenChange={setEditOpen}>
                <DialogContent
                  className={`bg-white border-gray-300 text-black w-full md:max-w-2xl max-h-[90vh] overflow-y-auto ${getMobileModalClassE()}`}
                >
                  <DialogHeader className="border-b border-gray-200 pb-4">
                    <DialogTitle className="text-xl text-black">
                      Edit Invoice: {editingInvoice?.invoiceNumber}
                    </DialogTitle>
                  </DialogHeader>
                  {editingInvoice && (
                    <div className="space-y-4 mt-4">
                      <div className="space-y-2">
                        <label className="text-sm text-gray-700 mb-2 block">
                          Select Customer (Optional)
                        </label>
                        <Select
                          value={editSelectedCustomerId}
                          onValueChange={setEditSelectedCustomerId}
                        >
                          <SelectTrigger className="bg-white border-gray-300 text-black">
                            <SelectValue placeholder="Choose a customer" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-gray-300">
                            <SelectItem value="walk-in" className="text-black">
                              Walk-in Customer
                            </SelectItem>
                            {customers.map((customer) => (
                              <SelectItem
                                key={customer.id}
                                value={customer.id!}
                                className="text-black"
                              >
                                {customer.name}{" "}
                                {customer.phone ? `(${customer.phone})` : ""}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm text-gray-700 mb-2 block">
                          Add Product
                        </label>
                        <Select
                          value={editSelectedProductId}
                          onValueChange={setEditSelectedProductId}
                        >
                          <SelectTrigger className="bg-white border-gray-300 text-black">
                            <SelectValue placeholder="Choose a product to add" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-gray-300">
                            {products.map((product) => (
                              <SelectItem
                                key={product.id}
                                value={product.id!}
                                className="text-black"
                              >
                                {product.name} ({product.quantity} in stock)
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-2">
                          <label className="text-sm text-gray-700 mb-2 block">
                            Quantity to Add
                          </label>
                          <Input
                            type="number"
                            placeholder="0"
                            value={editSelectedQuantity}
                            onChange={(e) =>
                              setEditSelectedQuantity(e.target.value)
                            }
                            className="bg-white border-gray-300 text-black"
                            min="1"
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                handleEditAddItem();
                              }
                            }}
                          />
                        </div>
                        <div className="flex items-end">
                          <Button
                            onClick={handleEditAddItem}
                            className="w-full bg-gray-900 hover:bg-gray-800 text-white"
                          >
                            <Plus className="w-4 h-4 mr-2" /> Add Item
                          </Button>
                        </div>
                      </div>

                      {editItems.length > 0 && (
                        <>
                          <div className="mt-4">
                            <h3 className="text-lg font-semibold text-black mb-2">
                              Items on Invoice ({editItems.length})
                            </h3>
                            <div className="overflow-x-auto border rounded-lg">
                              <Table>
                                <TableHeader className="bg-gray-50">
                                  <TableRow>
                                    <TableHead className="text-black text-sm">
                                      Product
                                    </TableHead>
                                    <TableHead className="text-center text-black text-sm w-[80px]">
                                      Qty
                                    </TableHead>
                                    <TableHead className="text-right text-black text-sm">
                                      Price
                                    </TableHead>
                                    <TableHead className="text-right text-black text-sm w-[40px]"></TableHead>
                                  </TableRow>
                                </TableHeader>
                                <TableBody>
                                  {editItems.map((item, index) => (
                                    <TableRow key={index}>
                                      <TableCell className="font-medium text-sm text-black">
                                        {item.productName}
                                      </TableCell>
                                      <TableCell className="text-center text-sm text-gray-700">
                                        <Input
                                          type="number"
                                          value={item.quantity}
                                          onChange={(e) =>
                                            handleEditItemQuantity(
                                              index,
                                              Number(e.target.value)
                                            )
                                          }
                                          min="1"
                                          className="w-full h-8 p-1 text-center bg-white border-gray-300 text-black"
                                        />
                                      </TableCell>
                                      <TableCell className="text-right text-sm text-black font-semibold">
                                        PKR {item.total.toLocaleString()}
                                      </TableCell>
                                      <TableCell className="text-right">
                                        <Button
                                          size="sm"
                                          variant="ghost"
                                          onClick={() =>
                                            handleEditRemoveItem(index)
                                          }
                                          className="h-8 w-8 p-0 text-red-600 hover:bg-red-50"
                                        >
                                          <X className="w-4 h-4" />
                                        </Button>
                                      </TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </div>
                          </div>

                          <div className="space-y-2 mt-4">
                            <label className="text-sm text-gray-700 mb-2 block">
                              Discount (%)
                            </label>
                            <Input
                              type="number"
                              placeholder="0"
                              value={editDiscountPercent}
                              onChange={(e) =>
                                setEditDiscountPercent(
                                  Math.max(0, Number(e.target.value))
                                )
                              }
                              className="bg-white border-gray-300 text-black placeholder-gray-400"
                              min="0"
                              max="100"
                            />
                            <p className="text-xs text-gray-600 mt-1">
                              Discount: - PKR{" "}
                              {editDiscountAmount.toLocaleString()}
                            </p>
                          </div>
                          <div className="flex justify-between text-base md:text-lg font-bold text-black pt-2 border-t border-gray-300">
                            <span>Total:</span>
                            <span>PKR {editTotalAmount.toLocaleString()}</span>
                          </div>
                        </>
                      )}
                      <Button
                        onClick={handleEditSubmit}
                        className="w-full bg-black hover:bg-gray-900 text-white border-0"
                        disabled={editItems.length === 0}
                      >
                        <Save className="w-4 h-4 mr-2" /> Save Changes
                      </Button>
                    </div>
                  )}
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Search, Filter, Sort Section */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search by invoice # or customer name"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full bg-white text-black"
              />
            </div>
            <Select
              value={sortField}
              onValueChange={(value: "date" | "total" | "status") =>
                handleSort(value)
              }
            >
              <SelectTrigger className="bg-white border-gray-300 text-black w-full sm:w-auto">
                <SelectValue placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent className="bg-white border-gray-300">
                <SelectItem value="date" className="text-black">
                  Date
                </SelectItem>
                <SelectItem value="total" className="text-black">
                  Total Amount
                </SelectItem>
                <SelectItem value="status" className="text-black">
                  Status
                </SelectItem>
              </SelectContent>
            </Select>
            <Button
              onClick={() =>
                setSortDirection(sortDirection === "asc" ? "desc" : "asc")
              }
              variant="outline"
              className="bg-white hover:bg-gray-50 text-gray-700 border-gray-300 w-full sm:w-auto"
            >
              <ArrowUpDown className="w-4 h-4" />
              <span className="ml-2 hidden sm:inline">
                {sortDirection === "asc" ? "Asc" : "Desc"}
              </span>
            </Button>
          </div>

          {/* Invoice List Table (Desktop/Tablet) */}
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="text-gray-600">Loading invoices...</div>
            </div>
          ) : invoices.length === 0 ? (
            <Card className="bg-gray-50 border-gray-200">
              <CardContent className="pt-12 text-center">
                <p className="text-gray-600">
                  No invoices yet. Create your first invoice to get started.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="hidden md:block overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
              <Table>
                <TableHeader className="bg-gray-100 border-b border-gray-200">
                  <TableRow>
                    <TableHead className="text-black font-semibold text-sm">
                      Invoice #
                    </TableHead>
                    <TableHead className="text-black font-semibold text-sm hidden sm:table-cell">
                      Customer
                    </TableHead>
                    <TableHead className="text-black font-semibold text-sm hidden xs:table-cell">
                      Items
                    </TableHead>
                    <TableHead className="text-black font-semibold text-sm">
                      Total
                    </TableHead>
                    <TableHead className="text-black font-semibold text-sm hidden md:table-cell">
                      Paid
                    </TableHead>
                    <TableHead className="text-black font-semibold text-sm hidden lg:table-cell">
                      Remaining
                    </TableHead>
                    <TableHead className="text-black font-semibold text-sm hidden xl:table-cell">
                      Status
                    </TableHead>
                    <TableHead className="text-black font-semibold text-sm hidden xl:table-cell">
                      Date
                    </TableHead>
                    <TableHead className="text-black font-semibold text-sm text-right w-[150px]">
                      Actions
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInvoices.map((invoice) => {
                    const subtotal = invoice.items.reduce(
                      (sum, item) => sum + item.total,
                      0
                    );
                    const paidAmount = invoice.paidAmount || 0;
                    const remainingAmount =
                      invoice.remainingAmount ||
                      invoice.totalAmount - paidAmount;
                    const isFullyPaid = remainingAmount <= 0;

                    const getStatusClasses = (status: string) => {
                      switch (status) {
                        case "paid":
                          return "bg-green-100 text-green-800";
                        case "partial":
                          return "bg-blue-100 text-blue-800";
                        case "draft":
                          return "bg-gray-100 text-gray-800";
                        default:
                          return "bg-red-100 text-red-800";
                      }
                    };

                    return (
                      <TableRow
                        key={invoice.id}
                        className="border-b border-gray-100 hover:bg-gray-50"
                      >
                        <TableCell className="py-3">
                          <div className="text-gray-900 font-medium text-sm">
                            {invoice.invoiceNumber}
                          </div>
                        </TableCell>
                        <TableCell className="py-3 hidden sm:table-cell">
                          <div
                            className="text-gray-700 text-sm max-w-[120px] truncate"
                            title={invoice.customerName || "Walk-in"}
                          >
                            {invoice.customerName || "Walk-in"}
                          </div>
                        </TableCell>
                        <TableCell className="py-3 hidden xs:table-cell">
                          <span className="text-gray-700 text-sm bg-gray-100 px-2 py-1 rounded-full">
                            {invoice.items.length}
                          </span>
                        </TableCell>
                        <TableCell className="py-3">
                          <span className="text-gray-900 font-semibold text-sm">
                            PKR {invoice.totalAmount.toLocaleString()}
                          </span>
                        </TableCell>
                        <TableCell className="py-3 hidden md:table-cell">
                          <span className="text-gray-700 text-sm">
                            PKR {paidAmount.toLocaleString()}
                          </span>
                        </TableCell>
                        <TableCell className="py-3 hidden lg:table-cell">
                          <span
                            className={`text-sm font-medium ${
                              isFullyPaid ? "text-green-600" : "text-red-600"
                            }`}
                          >
                            PKR {remainingAmount.toLocaleString()}
                          </span>
                        </TableCell>
                        <TableCell className="py-3 hidden xl:table-cell">
                          <span
                            className={`px-2 py-1 text-xs font-semibold rounded-full uppercase ${getStatusClasses(
                              invoice.status
                            )}`}
                          >
                            {invoice.status}
                          </span>
                        </TableCell>
                        <TableCell className="py-3 hidden xl:table-cell">
                          <span className="text-gray-600 text-xs">
                            {invoice.createdAt
                              ? new Date(invoice.createdAt).toLocaleDateString()
                              : "N/A"}
                          </span>
                        </TableCell>
                        <TableCell className="py-3 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleEdit(invoice)}
                              className="h-8 w-8 p-0 text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                              title="Edit"
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            {!isFullyPaid && (
                              <>
                                {remainingAmount > 0 && (
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => openPaymentDialog(invoice)}
                                    className="h-8 w-8 p-0 text-gray-600 hover:text-blue-600 hover:bg-blue-50"
                                    title="Record Payment"
                                  >
                                    <DollarSign className="w-4 h-4" />
                                  </Button>
                                )}
                                {remainingAmount > 0 && (
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => handleMarkAsPaid(invoice)}
                                    className="h-8 w-8 p-0 text-gray-600 hover:text-green-600 hover:bg-green-50"
                                    title="Mark as Paid"
                                  >
                                    <CheckCircle className="w-4 h-4" />
                                  </Button>
                                )}
                              </>
                            )}
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => {
                                setSelectedInvoice(invoice);
                                setPrintOpen(true);
                              }}
                              className="h-8 w-8 p-0 text-gray-600 hover:text-blue-600 hover:bg-blue-50"
                              title="Print"
                            >
                              <Printer className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleDelete(invoice.id!)}
                              className="h-8 w-8 p-0 text-gray-600 hover:text-red-600 hover:bg-red-50"
                              title="Delete"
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

          {/* Mobile View (Visible only on Mobile) */}
          <div className="md:hidden space-y-3">
            {filteredInvoices.map((invoice) => {
              const paidAmount = invoice.paidAmount || 0;
              const remainingAmount =
                invoice.remainingAmount || invoice.totalAmount - paidAmount;
              const isFullyPaid = remainingAmount <= 0;

              const getStatusClasses = (status: string) => {
                switch (status) {
                  case "paid":
                    return "bg-green-100 text-green-800";
                  case "partial":
                    return "bg-blue-100 text-blue-800";
                  case "draft":
                    return "bg-gray-100 text-gray-800";
                  default:
                    return "bg-red-100 text-red-800";
                }
              };

              return (
                <Card key={invoice.id} className="shadow-sm border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          Invoice # {invoice.invoiceNumber}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {invoice.customerName || "Walk-in Customer"}
                        </p>
                      </div>
                      <span
                        className={`px-2 py-0.5 text-xs font-semibold rounded-full uppercase ${getStatusClasses(
                          invoice.status
                        )}`}
                      >
                        {invoice.status}
                      </span>
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total:</span>
                        <span className="font-semibold text-black">
                          PKR {invoice.totalAmount.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Remaining:</span>
                        <span
                          className={`font-semibold ${
                            isFullyPaid ? "text-green-600" : "text-red-600"
                          }`}
                        >
                          PKR {remainingAmount.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between text-xs pt-1 border-t border-gray-100">
                        <span className="text-gray-500">
                          {invoice.items.length} items
                        </span>
                        <span className="text-gray-500">
                          {invoice.createdAt
                            ? new Date(invoice.createdAt).toLocaleDateString()
                            : "N/A"}
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-end gap-2 mt-3 border-t border-gray-100 pt-3">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleEdit(invoice)}
                        className="h-8 w-8 p-0 text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      {!isFullyPaid && (
                        <>
                          {remainingAmount > 0 && (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => openPaymentDialog(invoice)}
                              className="h-8 w-8 p-0 text-gray-600 hover:text-blue-600 hover:bg-blue-50"
                              title="Record Payment"
                            >
                              <DollarSign className="w-4 h-4" />
                            </Button>
                          )}
                          {remainingAmount > 0 && (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleMarkAsPaid(invoice)}
                              className="h-8 w-8 p-0 text-gray-600 hover:text-green-600 hover:bg-green-50"
                              title="Mark as Paid"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </Button>
                          )}
                        </>
                      )}
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          setSelectedInvoice(invoice);
                          setPrintOpen(true);
                        }}
                        className="h-8 w-8 p-0 text-gray-600 hover:text-blue-600 hover:bg-blue-50"
                        title="Print"
                      >
                        <Printer className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDelete(invoice.id!)}
                        className="h-8 w-8 p-0 text-gray-600 hover:text-red-600 hover:bg-red-50"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Payment Dialog */}
          <Dialog open={paymentOpen} onOpenChange={setPaymentOpen}>
            <DialogContent
              className={`bg-white border-gray-300 text-black w-full md:max-w-md ${getMobileModalClassRP()}`}
            >
              <DialogHeader className="border-b border-gray-200 pb-4">
                <DialogTitle className="text-xl text-black">
                  Record Payment for {selectedInvoice?.invoiceNumber}
                </DialogTitle>
              </DialogHeader>
              {selectedInvoice && (
                <div className="space-y-4 mt-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-700">Total Amount:</span>
                    <span className="font-semibold text-black">
                      PKR {selectedInvoice.totalAmount.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-700">Paid so far:</span>
                    <span className="font-semibold text-green-600">
                      PKR {(selectedInvoice.paidAmount || 0).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-bold pb-2 border-b border-gray-300">
                    <span className="text-red-600">Remaining Amount:</span>
                    <span className="text-red-600">
                      PKR{" "}
                      {(
                        selectedInvoice.remainingAmount ||
                        selectedInvoice.totalAmount -
                          (selectedInvoice.paidAmount || 0)
                      ).toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <label className="text-sm text-gray-700 mb-2 block">
                      Payment Amount (PKR)
                    </label>
                    <Input
                      type="number"
                      placeholder="0"
                      value={paymentAmount}
                      onChange={(e) => setPaymentAmount(e.target.value)}
                      className="bg-white border-gray-300 text-black"
                      min="0"
                      max={
                        selectedInvoice.remainingAmount ||
                        selectedInvoice.totalAmount -
                          (selectedInvoice.paidAmount || 0)
                      }
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Maximum allowed: PKR{" "}
                      {(
                        selectedInvoice.remainingAmount ||
                        selectedInvoice.totalAmount -
                          (selectedInvoice.paidAmount || 0)
                      ).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-700 mb-2 block">
                      Payment Method
                    </label>
                    <Select
                      value={paymentMethod}
                      onValueChange={(value: "cash" | "card" | "bank") =>
                        setPaymentMethod(value)
                      }
                    >
                      <SelectTrigger className="bg-white border-gray-300 text-black">
                        <SelectValue placeholder="Select payment method" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border-gray-300">
                        <SelectItem value="cash" className="text-black">
                          Cash
                        </SelectItem>
                        <SelectItem value="card" className="text-black">
                          Card
                        </SelectItem>
                        <SelectItem value="bank" className="text-black">
                          Bank Transfer
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button
                    onClick={handlePayment}
                    className="w-full bg-black hover:bg-gray-800 text-white"
                  >
                    Record Payment
                  </Button>
                </div>
              )}
            </DialogContent>
          </Dialog>

          {/* Print Invoice Dialog */}
          <Dialog open={printOpen} onOpenChange={setPrintOpen}>
            <DialogContent
              // 2. ✅ FIX: Print Reset Styles applied to DialogContent to prevent clipping/cut sign
              className={`bg-white border-gray-300 text-black w-full max-w-3xl p-0 
                ${
                  isMobile
                    ? "fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-h-[90vh] overflow-y-auto rounded-xl shadow-lg w-[95vw]"
                    : ""
                }
                
                // Crucial Print Fixes
                  print:!max-w-full print:!w-full print:!h-auto print:!overflow-visible 
                  print:!shadow-none print:!border-none print:!p-0 print:!m-0 print:!rounded-none
              `}
            >
              <DialogHeader className="sr-only">
                <DialogTitle>Print Invoice</DialogTitle>
              </DialogHeader>
              {selectedInvoice && (
                //  <div className="p-4 lg:p-8 bg-white text-black print:p-0 min-w-0 overflow-x-auto print:overflow-x-visible print:w-full max-h-[90vh] overflow-y-auto print:min-h-0 print:h-auto">
                <div className="p-4 lg:p-8 bg-white text-black print:p-0 min-w-0 overflow-x-auto print:overflow-x-visible print:w-full max-h-[90vh] overflow-y-auto print:h-auto">
                  <div className="w-full">
                    {/* Invoice Header Section */}
                    <div className="mb-6 lg:mb-8 pb-4 lg:pb-6 border-b-2 border-gray-300 ">
                      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                        <div>
                          {/* HIDE: INVOICE title and subtitle from print */}
                          <h1 className="text-2xl lg:text-3xl font-bold text-black print:hidden">
                            INVOICE
                          </h1>
                          <p className="text-gray-600 mt-2 text-sm lg:text-base print:hidden">
                            Professional Invoice Billing
                          </p>
                        </div>
                        {/* 3. ✅ FIX: Top right Store Stamp/Details - Hidden on screen, visible in print */}
                        {/* <div className="text-left lg:text-right hidden print:block">
                          <div className="border-2 border-blue-600 rounded-lg p-3 text-center">
                            <p className="text-base lg:text-lg font-bold text-blue-600">
                              {storeProfile?.storeName || "Store Name"}
                            </p>
                            <p className="text-sm text-blue-600">
                              {storeProfile?.phone || "0300-0000000"}
                            </p>
                          </div>
                        </div> */}

                        {/* <div className="hidden print:block relative bottom-0  left-140 ml-8">
                       <h3 className="bg-red-500 text-white relative z-10 p-2 rounded"> */}
                        <div className="ml-2 mb-1 text-[40px] hidden print:block">
                          <h1 className="font-bold">INVOICE</h1>
                        </div>
                        <div className="hidden print:block fixed right-2 top-4 border z-10 border-black">
                          <h3 className="bg-red-500 text-white relative z-10 p-2 rounded">
                            1
                          </h3>
                        </div>
                        <div className="hidden print:block">
                          <h3 className=" text-[22px] font-semibold lg:text-lg text-black ml-2.5">
                            {storeProfile?.storeName || "Store Name"}
                          </h3>
                          <p className="text-[16px] ml-3">
                            {storeProfile?.phone || "0300-1234567"}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Invoice Details Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-6 lg:mb-8">
                      <div>
                        {/* KEEP: Invoice Details (All required fields) */}
                        <h3 className="font-bold text-base lg:text-lg mb-2 ml-2 text-black hidden print:block">
                          Invoice Details
                        </h3>

                        <div className="text-left print:hidden ml-2 mb-2">
                          <h3 className="font-bold text-base lg:text-lg text-black">
                            {storeProfile?.storeName || "Store Name"}
                          </h3>
                          <p className="text-xs lg:text-sm text-gray-600  ">
                            Premium Business Suite
                          </p>
                        </div>

                        <p className="text-xs lg:text-sm text-gray-700 ml-2">
                          <span className="font-semibold">Invoice #:</span>{" "}
                          {selectedInvoice.invoiceNumber}
                        </p>
                        <p className="text-xs lg:text-sm text-gray-700 ml-2">
                          <span className="font-semibold">Date:</span>{" "}
                          {selectedInvoice.createdAt
                            ? new Date(
                                selectedInvoice.createdAt
                              ).toLocaleDateString()
                            : "N/A"}
                        </p>
                        <p className="text-xs lg:text-sm text-gray-700 ml-2">
                          <span className="font-semibold">Time:</span>{" "}
                          {selectedInvoice.createdAt
                            ? new Date(
                                selectedInvoice.createdAt
                              ).toLocaleTimeString()
                            : "N/A"}
                        </p>
                        <p className="text-xs lg:text-sm text-gray-700 ml-2">
                          <span className="font-semibold">Customer:</span>{" "}
                          {selectedInvoice.customerName || "Walk-in Customer"}
                        </p>
                        <p className="text-xs lg:text-sm text-gray-700 ml-2">
                          <span className="font-semibold">Status:</span>{" "}
                          {selectedInvoice.status.toUpperCase()}
                        </p>
                      </div>
                    </div>

                    {/* Items Table Section (KEEP in Print - All product details) */}
                    {/* <div className="overflow-x-auto">
                      <table className="w-full mb-6 lg:mb-8 border-collapse text-sm lg:text-base min-w-full">
                        <thead>
                          <tr className="bg-black text-white">
                            <th className="text-left p-2 lg:p-3 font-bold text-sm w-auto">
                              Product Name
                            </th>
                            <th className="text-center p-2 lg:p-3 font-bold text-sm w-[15%]">
                              Quantity
                            </th>
                            <th className="text-right p-2 lg:p-3 font-bold text-sm hidden sm:table-cell w-[20%]">
                              Unit Price
                            </th>
                            <th className="text-right p-2 lg:p-3 font-bold text-sm hidden print:table-cell w-[20%]">
                              Unit Price
                            </th>

                            <th className="text-right p-2 lg:p-3 font-bold text-sm w-[20%]">
                              Total
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedInvoice.items.map((item, idx) => (
                            <TableRow
                              key={idx}
                              className="border-b border-gray-300 hover:bg-gray-50"
                            >
                              <TableCell className="p-2 lg:p-3 text-black text-sm">
                                {item.productName}
                              </TableCell>
                              <TableCell className="p-2 lg:p-3 text-center text-black font-semibold text-sm">
                                {item.quantity}
                              </TableCell>
                              <TableCell className="p-2 lg:p-3 text-right text-black hidden print:block sm:table-cell text-sm">
                                PKR {item.price.toLocaleString()}
                              </TableCell>
                              <TableCell className="p-2 lg:p-3 text-right text-black font-bold text-sm">
                                PKR {item.total.toLocaleString()}
                              </TableCell>
                            </TableRow>
                          ))}
                        </tbody>
                      </table>
                    </div> */}

                    <div className="overflow-x-auto">
                      <table className="w-full mb-6 lg:mb-8 border-collapse text-sm lg:text-base min-w-full">
                        <thead>
                          <tr className="bg-black text-white">
                            <th className="text-left p-2 lg:p-3 font-bold text-sm w-auto print:text-black">
                              Product Name
                            </th>
                            <th className="text-center p-2 lg:p-3 font-bold text-sm w-[15%] print:text-black">
                              Quantity
                            </th>
                            <th className="text-right p-2 lg:p-3 font-bold text-sm hidden sm:table-cell w-[20%] print:text-black print:table-cell">
                              Unit Price
                            </th>
                            <th className="text-right p-2 lg:p-3 font-bold text-sm w-[20%] print:text-black">
                              Total
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedInvoice.items.map((item, idx) => (
                            <TableRow
                              key={idx}
                              className="border-b border-gray-300 hover:bg-gray-50"
                            >
                              <TableCell className="p-2 lg:p-3 text-black text-sm print:text-black">
                                {item.productName}
                              </TableCell>
                              <TableCell className="p-2 lg:p-3 text-center text-black font-semibold text-sm print:text-black">
                                {item.quantity}
                              </TableCell>
                              <TableCell className="p-2 lg:p-3 text-right text-black hidden sm:table-cell text-sm print:text-black print:table-cell">
                                PKR {item.price.toLocaleString()}
                              </TableCell>
                              <TableCell className="p-2 lg:p-3 text-right text-black font-bold text-sm print:text-black">
                                PKR {item.total.toLocaleString()}
                              </TableCell>
                            </TableRow>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Totals Summary Section (KEEP in Print) */}
                    <div className="flex justify-center mb-6 lg:mb-8">
                      <div className="w-full sm:max-w-sm lg:w-96">
                        <div className="flex justify-between py-2 border-t-2 border-gray-300">
                          <span className="font-semibold text-gray-700 text-sm ml-2">
                            Subtotal:
                          </span>
                          <span className="text-black text-sm mr-2">
                            PKR{" "}
                            {selectedInvoice.items
                              .reduce((sum, item) => sum + item.total, 0)
                              .toLocaleString()}
                          </span>
                        </div>
                        {(selectedInvoice.discountPercent || 0) > 0 && (
                          <div className="flex justify-between py-2 text-red-600 text-sm ml-2">
                            <span className="font-semibold">
                              Discount ({selectedInvoice.discountPercent}%):
                            </span>
                            <span className="mr-2">
                              - PKR{" "}
                              {(
                                (selectedInvoice.items.reduce(
                                  (sum, item) => sum + item.total,
                                  0
                                ) *
                                  selectedInvoice.discountPercent!) /
                                100
                              ).toLocaleString()}
                            </span>
                          </div>
                        )}
                        <div className="flex justify-between py-3 text-base lg:text-lg font-bold bg-gray-100 px-3 rounded border-b-2 border-gray-300">
                          <span className="text-black">Total Amount:</span>
                          <span className="text-black">
                            PKR {selectedInvoice.totalAmount.toLocaleString()}
                          </span>
                        </div>

                        {(selectedInvoice.paidAmount || 0) > 0 && (
                          <>
                            <div className="flex justify-between py-2 text-green-600 border-t border-gray-300 text-sm ml-2">
                              <span className="font-semibold">
                                Paid Amount:
                              </span>
                              <span>
                                PKR{" "}
                                {(
                                  selectedInvoice.paidAmount || 0
                                ).toLocaleString()}
                              </span>
                            </div>
                            <div className="flex justify-between py-2 text-red-600 text-sm ml-2">
                              <span className="font-semibold">
                                Remaining Amount:
                              </span>
                              <span>
                                PKR{" "}
                                {(
                                  selectedInvoice.remainingAmount ||
                                  selectedInvoice.totalAmount -
                                    (selectedInvoice.paidAmount || 0)
                                ).toLocaleString()}
                              </span>
                            </div>
                          </>
                        )}
                      </div>
                    </div>

                    {/* 3. ✅ FIX: Middle Store Detail Footer/Stamp - Hidden on screen, visible in print */}
                    <div className="flex justify-center my-6 lg:my-8 hidden print:flex">
                      <div className="border-2 border-blue-600 px-4 lg:px-6 py-3 lg:py-4 text-center">
                        <p className="text-base lg:text-lg font-bold text-blue-600">
                          {storeProfile?.storeName || "STORE NAME"}
                        </p>
                        <p className="text-sm text-blue-600 mt-1">
                          {storeProfile?.phone || "0300-1234567"}
                        </p>
                      </div>
                    </div>

                    {/* Final Thank You Message (KEEP in Print) */}
                    <div className="border-t-2 border-gray-300 pt-4 lg:pt-6 text-center text-xs lg:text-sm text-gray-600">
                      <p className="mb-2">Thank you for your business!</p>
                      <p>
                        This is a computer-generated invoice - No signature
                        required
                      </p>
                    </div>

                    {/* Print/Close Buttons (Hidden ONLY during printing) */}
                    <div className="flex flex-col lg:flex-row gap-3 mt-6 lg:mt-8 no-print print:hidden">
                      <Button
                        onClick={() => window.print()}
                        className="flex-1 bg-black hover:bg-gray-800 text-white"
                      >
                        Print Invoice
                      </Button>
                      <Button
                        onClick={() => setPrintOpen(false)}
                        variant="outline"
                        className="flex-1 border-gray-300"
                      >
                        Close
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </main>
    </div>
  );
}

// 'use client'

// import { useEffect, useState } from 'react'
// import { useAuthState } from 'react-firebase-hooks/auth'
// import { auth } from '@/lib/firebase'
// import { getProducts, getInvoices, createInvoice, deleteInvoice, getStoreProfile, getCustomers, Product, Invoice, InvoiceItem, StoreProfile, Customer, updateProduct } from '@/lib/firebase-service'
// import { Button } from '@/components/ui/button'
// import { Input } from '@/components/ui/input'
// import { Card, CardContent } from '@/components/ui/card'
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
// import { Sidebar } from '@/components/sidebar'
// import { Plus, Trash2, Printer } from 'lucide-react'
// import { useToast } from '@/hooks/use-toast'
// import Swal from 'sweetalert2'

// export default function InvoicesPage() {
//   const [user] = useAuthState(auth)
//   const { toast } = useToast()
//   const [products, setProducts] = useState<Product[]>([])
//   const [invoices, setInvoices] = useState<Invoice[]>([])
//   const [customers, setCustomers] = useState<Customer[]>([])
//   const [storeProfile, setStoreProfile] = useState<StoreProfile | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [open, setOpen] = useState(false)
//   const [printOpen, setPrintOpen] = useState(false)
//   const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null)
//   const [items, setItems] = useState<InvoiceItem[]>([])
//   const [selectedProductId, setSelectedProductId] = useState('')
//   const [selectedQuantity, setSelectedQuantity] = useState(1)
//   const [discountPercent, setDiscountPercent] = useState(0)
//   const [selectedCustomerId, setSelectedCustomerId] = useState('')

//   useEffect(() => {
//     const fetchData = async () => {
//       if (!user) return
//       try {
//         const [productsData, invoicesData, customersData, profileData] = await Promise.all([
//           getProducts(user.uid),
//           getInvoices(user.uid),
//           getCustomers(user.uid),
//           getStoreProfile(user.uid)
//         ])
//         setProducts(productsData)
//         setInvoices(invoicesData)
//         setCustomers(customersData)
//         setStoreProfile(profileData)
//       } catch (error) {
//         console.error('[v0] Error loading invoice data:', error)
//         toast({ title: 'Error', description: 'Failed to load data', variant: 'destructive' })
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchData()
//   }, [user, toast])

//   const handleAddItem = () => {
//     if (!selectedProductId) {
//       toast({ title: 'Error', description: 'Please select a product', variant: 'destructive' })
//       return
//     }

//     const product = products.find(p => p.id === selectedProductId)
//     if (!product) {
//       toast({ title: 'Error', description: 'Product not found', variant: 'destructive' })
//       return
//     }

//     if (product.quantity < selectedQuantity) {
//       toast({
//         title: 'Error',
//         description: `Insufficient stock. Available: ${product.quantity}`,
//         variant: 'destructive'
//       })
//       return
//     }

//     const sellPrice = product.sellPrice || product.price || 0
//     const newItem: InvoiceItem = {
//       productId: product.id!,
//       productName: product.name,
//       quantity: selectedQuantity,
//       price: sellPrice,
//       total: sellPrice * selectedQuantity
//     }

//     setItems([...items, newItem])
//     setSelectedProductId('')
//     setSelectedQuantity(1)
//   }

//   const handleRemoveItem = (index: number) => {
//     setItems(items.filter((_, i) => i !== index))
//   }

//   const subtotal = items.reduce((sum, item) => sum + item.total, 0)
//   const discountAmount = (subtotal * discountPercent) / 100
//   const totalAmount = subtotal - discountAmount

//   const handleSubmit = async () => {
//     if (items.length === 0) {
//       toast({ title: 'Error', description: 'Add at least one item', variant: 'destructive' })
//       return
//     }

//     if (!user) return

//     try {
//       const invoiceNumber = `INV-${Date.now()}`
//       const customerId = selectedCustomerId === 'walk-in' ? '' : selectedCustomerId
//       const selectedCustomer = customerId ? customers.find(c => c.id === customerId) : null

//       await createInvoice({
//         invoiceNumber,
//         items,
//         totalAmount,
//         discountPercent,
//         status: 'draft',
//         userId: user.uid,
//         customerId: customerId,
//         customerName: selectedCustomer?.name
//       }, user.email || undefined)

//       const updatedInvoices = await getInvoices(user.uid)
//       const updatedProducts = await getProducts(user.uid)

//       setInvoices(updatedInvoices)
//       setProducts(updatedProducts)
//       setItems([])
//       setDiscountPercent(0)
//       setSelectedCustomerId('')
//       setOpen(false)

//       await Swal.fire({
//         title: 'Success!',
//         text: 'Invoice created successfully',
//         icon: 'success',
//         confirmButtonColor: '#000000'
//       })
//     } catch (error) {
//       console.error('[v0] Error creating invoice:', error)
//       Swal.fire({
//         title: 'Error!',
//         text: 'Failed to create invoice',
//         icon: 'error',
//         confirmButtonColor: '#000000'
//       })
//     }
//   }

//   const handleDelete = async (invoiceId: string) => {
//     if (!user) return

//     const result = await Swal.fire({
//       title: 'Are you sure?',
//       text: 'This will delete the invoice and restore product stock.',
//       icon: 'warning',
//       showCancelButton: true,
//       confirmButtonColor: '#000000',
//       cancelButtonColor: '#d33',
//       confirmButtonText: 'Yes, delete it!'
//     })

//     if (!result.isConfirmed) return

//     try {
//       const invoiceToDelete = invoices.find(inv => inv.id === invoiceId)
//       if (invoiceToDelete) {
//         for (const item of invoiceToDelete.items) {
//           const product = products.find(p => p.id === item.productId)
//           if (product) {
//             const newQuantity = (product.quantity || 0) + item.quantity
//             await updateProduct(user.uid, item.productId, {
//               ...product,
//               quantity: newQuantity
//             })
//           }
//         }
//       }

//       await deleteInvoice(user.uid, invoiceId)
//       setInvoices(invoices.filter(inv => inv.id !== invoiceId))

//       await Swal.fire({
//         title: 'Deleted!',
//         text: 'Invoice has been deleted and stock restored.',
//         icon: 'success',
//         confirmButtonColor: '#000000'
//       })
//     } catch (error) {
//       console.error('[v0] Error deleting invoice:', error)
//       Swal.fire({
//         title: 'Error!',
//         text: 'Failed to delete invoice',
//         icon: 'error',
//         confirmButtonColor: '#000000'
//       })
//     }
//   }

//   return (
//     <div className="flex h-screen bg-white">
//       <Sidebar />
//       <main className="flex-1 md:ml-64 overflow-auto pt-16 md:pt-0 min-h-screen">
//         <div className="p-4 md:p-8 max-w-7xl mx-auto">
//           <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
//             <div>
//               <h1 className="text-2xl md:text-4xl font-bold text-black mb-2">
//                 Invoice Management
//               </h1>
//               <p className="text-gray-600 text-sm md:text-base">Create and manage customer invoices</p>
//             </div>
//             <Dialog open={open} onOpenChange={setOpen}>
//               <DialogTrigger asChild>
//                 <Button onClick={() => { setItems([]); setSelectedCustomerId(''); }} className="bg-black hover:bg-gray-900 text-white border-0 w-full md:w-auto">
//                   <Plus className="w-5 h-5 mr-2" />
//                   New Invoice
//                 </Button>
//               </DialogTrigger>
//               <DialogContent className="bg-white border-gray-300 text-black w-full max-h-96 overflow-y-auto">
//                 <DialogHeader>
//                   <DialogTitle className="text-xl text-black">Create New Invoice</DialogTitle>
//                 </DialogHeader>
//                 <div className="space-y-4">
//                   <div className="space-y-2">
//                     <label className="text-sm font-medium text-gray-700">Select Customer (Optional)</label>
//                     <Select value={selectedCustomerId} onValueChange={setSelectedCustomerId}>
//                       <SelectTrigger className="bg-white border-gray-300 text-black">
//                         <SelectValue placeholder="Choose a customer" />
//                       </SelectTrigger>
//                       <SelectContent className="bg-white border-gray-300">
//                         <SelectItem value="walk-in" className="text-black">Walk-in Customer</SelectItem>
//                         {customers.length === 0 ? (
//                           <SelectItem value="no-customers" disabled>No customers available</SelectItem>
//                         ) : (
//                           customers.map(customer => (
//                             <SelectItem key={customer.id} value={customer.id!} className="text-black">
//                               {customer.name} {customer.phone ? `(${customer.phone})` : ''}
//                             </SelectItem>
//                           ))
//                         )}
//                       </SelectContent>
//                     </Select>
//                   </div>

//                   <div className="space-y-2">
//                     <label className="text-sm font-medium text-gray-700">Select Product</label>
//                     <Select value={selectedProductId} onValueChange={setSelectedProductId}>
//                       <SelectTrigger className="bg-white border-gray-300 text-black">
//                         <SelectValue placeholder="Choose a product" />
//                       </SelectTrigger>
//                       <SelectContent className="bg-white border-gray-300">
//                         {products.length === 0 ? (
//                           <SelectItem value="no-products" disabled>No products available</SelectItem>
//                         ) : (
//                           products.filter(p => p.quantity > 0).map(product => (
//                             <SelectItem key={product.id} value={product.id!} className="text-black">
//                               {product.name} (Stock: {product.quantity})
//                             </SelectItem>
//                           ))
//                         )}
//                       </SelectContent>
//                     </Select>
//                   </div>

//                   <div className="flex gap-2">
//                     <Input
//                       type="number"
//                       placeholder="Quantity"
//                       value={selectedQuantity}
//                       onChange={(e) => setSelectedQuantity(Math.max(1, Number(e.target.value)))}
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                       min={1}
//                     />
//                     <Button onClick={handleAddItem} className="bg-black hover:bg-gray-900 text-white border-0">Add</Button>
//                   </div>

//                   {items.length > 0 && (
//                     <>
//                       <div className="border border-gray-300 rounded-lg overflow-hidden">
//                         <Table>
//                           <TableHeader className="bg-gray-100">
//                             <TableRow>
//                               <TableHead className="text-black text-xs md:text-sm">Product</TableHead>
//                               <TableHead className="text-black text-xs md:text-sm">Qty</TableHead>
//                               <TableHead className="text-black text-xs md:text-sm hidden sm:table-cell">Price</TableHead>
//                               <TableHead className="text-black text-xs md:text-sm">Total</TableHead>
//                               <TableHead className="text-black text-xs md:text-sm">Action</TableHead>
//                             </TableRow>
//                           </TableHeader>
//                           <TableBody>
//                             {items.map((item, idx) => (
//                               <TableRow key={idx} className="border-t border-gray-200">
//                                 <TableCell className="text-black text-xs md:text-sm">{item.productName}</TableCell>
//                                 <TableCell className="text-black text-xs md:text-sm">{item.quantity}</TableCell>
//                                 <TableCell className="text-black hidden sm:table-cell text-xs md:text-sm">PKR {item.price.toLocaleString()}</TableCell>
//                                 <TableCell className="text-black font-semibold text-xs md:text-sm">PKR {item.total.toLocaleString()}</TableCell>
//                                 <TableCell>
//                                   <Button
//                                     size="sm"
//                                     variant="destructive"
//                                     onClick={() => handleRemoveItem(idx)}
//                                     className="bg-red-100 hover:bg-red-200 border-0 text-red-600 text-xs p-1 h-7"
//                                   >
//                                     X
//                                   </Button>
//                                 </TableCell>
//                               </TableRow>
//                             ))}
//                           </TableBody>
//                         </Table>
//                       </div>

//                       <div className="space-y-2 p-3 md:p-4 bg-gray-50 rounded-lg border border-gray-300">
//                         <div className="flex justify-between text-gray-700 text-sm md:text-base">
//                           <span>Subtotal:</span>
//                           <span className="font-semibold">PKR {subtotal.toLocaleString()}</span>
//                         </div>
//                         <div>
//                           <label className="text-sm text-gray-700 mb-1 block">Discount (%)</label>
//                           <Input
//                             type="number"
//                             value={discountPercent}
//                             onChange={(e) => setDiscountPercent(Math.max(0, Number(e.target.value)))}
//                             className="bg-white border-gray-300 text-black placeholder-gray-400"
//                             min="0"
//                             max="100"
//                           />
//                           <p className="text-xs text-gray-600 mt-1">Discount: - PKR {discountAmount.toLocaleString()}</p>
//                         </div>
//                         <div className="flex justify-between text-base md:text-lg font-bold text-black pt-2 border-t border-gray-300">
//                           <span>Total:</span>
//                           <span>PKR {totalAmount.toLocaleString()}</span>
//                         </div>
//                       </div>
//                     </>
//                   )}

//                   <Button onClick={handleSubmit} className="w-full bg-black hover:bg-gray-900 text-white border-0" disabled={items.length === 0}>
//                     Create Invoice
//                   </Button>
//                 </div>
//               </DialogContent>
//             </Dialog>
//           </div>

//           {loading ? (
//             <div className="flex justify-center items-center h-64">
//               <div className="text-gray-600">Loading invoices...</div>
//             </div>
//           ) : invoices.length === 0 ? (
//             <Card className="bg-gray-50 border-gray-200">
//               <CardContent className="pt-12 text-center">
//                 <p className="text-gray-600">No invoices yet. Create your first invoice to get started.</p>
//               </CardContent>
//             </Card>
//           ) : (
//             <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
//               <Table>
//                 <TableHeader className="bg-gray-100 border-b border-gray-200">
//                   <TableRow>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">Invoice #</TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden sm:table-cell">Customer</TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden sm:table-cell">Items</TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">Total</TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden md:table-cell">Discount</TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden lg:table-cell">Status</TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden xl:table-cell">Date & Time</TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">Actions</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {invoices.map(invoice => {
//                     const subtotal = invoice.items.reduce((sum, item) => sum + item.total, 0)
//                     return (
//                       <TableRow key={invoice.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
//                         <TableCell className="text-black font-medium text-xs md:text-sm">{invoice.invoiceNumber}</TableCell>
//                         <TableCell className="text-gray-700 text-xs md:text-sm hidden sm:table-cell">{invoice.customerName || 'Walk-in'}</TableCell>
//                         <TableCell className="text-gray-700 text-xs md:text-sm hidden sm:table-cell">{invoice.items.length}</TableCell>
//                         <TableCell className="text-black font-semibold text-xs md:text-sm">PKR {invoice.totalAmount.toLocaleString()}</TableCell>
//                         <TableCell className="text-gray-700 text-xs md:text-sm hidden md:table-cell">{invoice.discountPercent || 0}%</TableCell>
//                         <TableCell className="hidden lg:table-cell">
//                           <span className={`px-2 py-1 rounded text-xs font-semibold ${
//                             invoice.status === 'paid' ? 'bg-green-100 text-green-700' :
//                             invoice.status === 'sent' ? 'bg-blue-100 text-blue-700' :
//                             'bg-yellow-100 text-yellow-700'
//                           }`}>
//                             {invoice.status}
//                           </span>
//                         </TableCell>
//                         <TableCell className="text-gray-600 text-xs hidden xl:table-cell">
//                           {invoice.createdAt ? new Date(invoice.createdAt).toLocaleString() : 'N/A'}
//                         </TableCell>
//                         <TableCell>
//                           <div className="flex gap-1 md:gap-2">
//                             <Button size="sm" variant="outline" onClick={() => { setSelectedInvoice(invoice); setPrintOpen(true) }} className="border-gray-300 hover:bg-gray-100 p-1 h-8 w-8">
//                               <Printer className="w-4 h-4" />
//                             </Button>
//                             <Button size="sm" variant="destructive" onClick={() => handleDelete(invoice.id!)} className="bg-red-100 hover:bg-red-200 border-0 text-red-600 p-1 h-8 w-8">
//                               <Trash2 className="w-4 h-4" />
//                             </Button>
//                           </div>
//                         </TableCell>
//                       </TableRow>
//                     )
//                   })}
//                 </TableBody>
//               </Table>
//             </div>
//           )}

// <Dialog open={printOpen} onOpenChange={setPrintOpen}>
//   <DialogContent className="bg-white border-0 max-h-screen overflow-y-auto">
//     <DialogHeader className="sr-only">
//       <DialogTitle>Print Invoice</DialogTitle>
//     </DialogHeader>
//     {selectedInvoice && (
//       <div className="p-4 md:p-8 bg-white text-black">
//         <div className="mb-6 md:mb-8 pb-4 md:pb-6 border-b-2 border-gray-300">
//           <div className="flex justify-between items-start">
//             <div>
//               <h1 className="text-3xl md:text-4xl font-bold text-black">INVOICE</h1>
//               <p className="text-gray-600 mt-2 text-sm md:text-base">Professional Invoice Billing</p>
//             </div>
//             <div className="text-right">
//               <div className="border-2 border-blue-600 rounded-lg p-3 text-center">
//                 <p className="text-lg font-bold text-blue-600">{storeProfile?.storeName || 'Store Name'}</p>
//                 <p className="text-sm text-blue-600">{storeProfile?.phone || '0300-0000000'}</p>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-6 md:mb-8">
//           <div>
//             <h3 className="font-bold text-base md:text-lg mb-2 text-black">Invoice Details</h3>
//             <p className="text-xs md:text-sm text-gray-700"><span className="font-semibold">Invoice #:</span> {selectedInvoice.invoiceNumber}</p>
//             <p className="text-xs md:text-sm text-gray-700"><span className="font-semibold">Date:</span> {selectedInvoice.createdAt ? new Date(selectedInvoice.createdAt).toLocaleDateString() : 'N/A'}</p>
//             <p className="text-xs md:text-sm text-gray-700"><span className="font-semibold">Time:</span> {selectedInvoice.createdAt ? new Date(selectedInvoice.createdAt).toLocaleTimeString() : 'N/A'}</p>
//             <p className="text-xs md:text-sm text-gray-700"><span className="font-semibold">Customer:</span> {selectedInvoice.customerName || 'Walk-in Customer'}</p>
//             <p className="text-xs md:text-sm text-gray-700"><span className="font-semibold">Status:</span> {selectedInvoice.status.toUpperCase()}</p>
//             <p className="text-xs md:text-sm text-gray-700"><span className="font-semibold">Added By:</span> {selectedInvoice.userEmail}</p>
//           </div>
//           <div className="text-left md:text-right">
//             <h3 className="font-bold text-base md:text-lg mb-2 text-black">{storeProfile?.storeName || 'Store Name'}</h3>
//             <p className="text-xs md:text-sm text-gray-600">Premium Business Suite</p>
//             <p className="text-xs md:text-sm text-gray-600 mt-4">Generated on {new Date().toLocaleDateString()}</p>
//           </div>
//         </div>

//         <table className="w-full mb-6 md:mb-8 border-collapse text-sm md:text-base">
//           <thead>
//             <tr className="bg-black text-white">
//               <th className="text-left p-2 md:p-3 font-bold">Product Name</th>
//               <th className="text-center p-2 md:p-3 font-bold">Quantity</th>
//               <th className="text-right p-2 md:p-3 font-bold hidden sm:table-cell">Unit Price</th>
//               <th className="text-right p-2 md:p-3 font-bold">Total</th>
//             </tr>
//           </thead>
//           <tbody>
//             {selectedInvoice.items.map((item, idx) => (
//               <tr key={idx} className="border-b border-gray-300 hover:bg-gray-50">
//                 <td className="p-2 md:p-3 text-black">{item.productName}</td>
//                 <td className="p-2 md:p-3 text-center text-black font-semibold">{item.quantity}</td>
//                 <td className="p-2 md:p-3 text-right text-black hidden sm:table-cell">PKR {item.price.toLocaleString()}</td>
//                 <td className="p-2 md:p-3 text-right text-black font-bold">PKR {item.total.toLocaleString()}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         <div className="flex justify-end mb-6 md:mb-8">
//           <div className="w-full md:w-96">
//             <div className="flex justify-between py-2 border-t-2 border-gray-300">
//               <span className="font-semibold text-gray-700">Subtotal:</span>
//               <span className="text-black">PKR {selectedInvoice.items.reduce((sum, item) => sum + item.total, 0).toLocaleString()}</span>
//             </div>
//             {(selectedInvoice.discountPercent || 0) > 0 && (
//               <div className="flex justify-between py-2 text-red-600">
//                 <span className="font-semibold">Discount ({selectedInvoice.discountPercent}%):</span>
//                 <span>- PKR {(selectedInvoice.items.reduce((sum, item) => sum + item.total, 0) * selectedInvoice.discountPercent! / 100).toLocaleString()}</span>
//               </div>
//             )}
//             <div className="flex justify-between py-3 text-base md:text-lg font-bold bg-gray-100 px-3 rounded border-b-2 border-gray-300">
//               <span className="text-black">Total Amount:</span>
//               <span className="text-black">PKR {selectedInvoice.totalAmount.toLocaleString()}</span>
//             </div>
//           </div>
//         </div>

//         <div className="flex justify-center my-6 md:my-8">
//           <div className="border-2 border-blue-600 px-6 py-4 text-center">
//             <p className="text-lg md:text-xl font-bold text-blue-600">{storeProfile?.storeName || 'STORE NAME'}</p>
//             <p className="text-sm md:text-base text-blue-600 mt-1">{storeProfile?.phone || '0300-1234567'}</p>
//             <p className="text-xs text-blue-600 mt-3">★</p>
//           </div>
//         </div>

//         <div className="border-t-2 border-gray-300 pt-4 md:pt-6 text-center text-xs md:text-sm text-gray-600">
//           <p className="mb-2">Thank you for your business!</p>
//           <p>This is a computer-generated invoice - No signature required</p>
//           <p className="mt-4 text-xs text-gray-500">NEXUS ERP System © 2025 - Premium Business Solutions</p>
//         </div>

//         <div className="flex flex-col md:flex-row gap-3 mt-6 md:mt-8 no-print">
//           <Button onClick={() => window.print()} className="flex-1 bg-black hover:bg-gray-900 text-white border-0 print:hidden">
//             Print Invoice
//           </Button>
//           <Button onClick={() => setPrintOpen(false)} variant="outline" className="flex-1 border-gray-300 print:hidden">
//             Close
//           </Button>
//         </div>
//       </div>
//     )}
//   </DialogContent>
// </Dialog>
//         </div>
//       </main>
//     </div>
//   )
// }

//all correct but commit

// "use client";

// import { useEffect, useState } from "react";
// import { useAuthState } from "react-firebase-hooks/auth";
// import { auth } from "@/lib/firebase";
// import {
//   getProducts,
//   getInvoices,
//   createInvoice,
//   deleteInvoice,
//   getStoreProfile,
//   getCustomers,
//   Product,
//   Invoice,
//   InvoiceItem,
//   StoreProfile,
//   Customer,
//   updateProduct,
//   updateInvoice,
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
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Sidebar } from "@/components/sidebar";
// import {
//   Plus,
//   Trash2,
//   Printer,
//   Edit,
//   Save,
//   DollarSign,
//   CheckCircle,
//   Download,
//   Search,
//   ArrowUpDown,
//   X,
// } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import Swal from "sweetalert2";

// export default function InvoicesPage() {
//   const [user] = useAuthState(auth);
//   const { toast } = useToast();
//   const [products, setProducts] = useState<Product[]>([]);
//   const [invoices, setInvoices] = useState<Invoice[]>([]);
//   const [customers, setCustomers] = useState<Customer[]>([]);
//   const [storeProfile, setStoreProfile] = useState<StoreProfile | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [open, setOpen] = useState(false);
//   const [editOpen, setEditOpen] = useState(false);
//   const [printOpen, setPrintOpen] = useState(false);
//   const [paymentOpen, setPaymentOpen] = useState(false);
//   const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
//   const [editingInvoice, setEditingInvoice] = useState<Invoice | null>(null);
//   const [items, setItems] = useState<InvoiceItem[]>([]);
//   const [editItems, setEditItems] = useState<InvoiceItem[]>([]);
//   const [selectedProductId, setSelectedProductId] = useState("");
//   const [editSelectedProductId, setEditSelectedProductId] = useState("");
//   const [selectedQuantity, setSelectedQuantity] = useState("");
//   const [editSelectedQuantity, setEditSelectedQuantity] = useState("");
//   const [discountPercent, setDiscountPercent] = useState(0);
//   const [editDiscountPercent, setEditDiscountPercent] = useState(0);
//   const [selectedCustomerId, setSelectedCustomerId] = useState("");
//   const [editSelectedCustomerId, setEditSelectedCustomerId] = useState("");
//   const [paymentAmount, setPaymentAmount] = useState("");
//   const [paymentMethod, setPaymentMethod] = useState<"cash" | "card" | "bank">(
//     "cash"
//   );
//   const [searchTerm, setSearchTerm] = useState("");
//   const [sortField, setSortField] = useState<"date" | "total" | "status">(
//     "date"
//   );
//   const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

//   // Mobile detection like stock page
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     const checkMobile = () => {
//       setIsMobile(window.innerWidth < 768);
//     };

//     checkMobile();
//     window.addEventListener("resize", checkMobile);

//     return () => {
//       window.removeEventListener("resize", checkMobile);
//     };
//   }, []);

//   const fetchData = async () => {
//     if (!user) return;
//     try {
//       const [productsData, invoicesData, customersData, profileData] =
//         await Promise.all([
//           getProducts(user.uid),
//           getInvoices(user.uid),
//           getCustomers(user.uid),
//           getStoreProfile(user.uid),
//         ]);
//       setProducts(productsData);
//       setInvoices(invoicesData);
//       setCustomers(customersData);
//       setStoreProfile(profileData);
//     } catch (error) {
//       console.error("[v0] Error loading invoice data:", error);
//       toast({
//         title: "Error",
//         description: "Failed to load data",
//         variant: "destructive",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, [user, toast]);

//   // Reset form when dialog opens/closes
//   useEffect(() => {
//     if (!open) {
//       setItems([]);
//       setSelectedProductId("");
//       setSelectedQuantity("");
//       setDiscountPercent(0);
//       setSelectedCustomerId("");
//     }
//   }, [open]);

//   // Sort invoices
//   const sortedInvoices = [...invoices].sort((a, b) => {
//     let aValue: any, bValue: any;

//     switch (sortField) {
//       case "date":
//         aValue = a.createdAt ? new Date(a.createdAt).getTime() : 0;
//         bValue = b.createdAt ? new Date(b.createdAt).getTime() : 0;
//         break;
//       case "total":
//         aValue = a.totalAmount;
//         bValue = b.totalAmount;
//         break;
//       case "status":
//         aValue = a.status;
//         bValue = b.status;
//         break;
//       default:
//         aValue = a.createdAt ? new Date(a.createdAt).getTime() : 0;
//         bValue = b.createdAt ? new Date(b.createdAt).getTime() : 0;
//     }

//     if (sortDirection === "asc") {
//       return aValue > bValue ? 1 : -1;
//     } else {
//       return aValue < bValue ? 1 : -1;
//     }
//   });

//   // Filter invoices based on search term
//   const filteredInvoices = sortedInvoices.filter(
//     (invoice) =>
//       invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       (invoice.customerName &&
//         invoice.customerName
//           .toLowerCase()
//           .includes(searchTerm.toLowerCase())) ||
//       invoice.status.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   // Handle sort
//   const handleSort = (field: "date" | "total" | "status") => {
//     if (sortField === field) {
//       setSortDirection(sortDirection === "asc" ? "desc" : "asc");
//     } else {
//       setSortField(field);
//       setSortDirection("desc");
//     }
//   };

//   // Excel Export Function
//   const exportToExcel = () => {
//     if (invoices.length === 0) {
//       toast({
//         title: "Error",
//         description: "No invoices to export",
//         variant: "destructive",
//       });
//       return;
//     }

//     try {
//       const headers = [
//         "Invoice #",
//         "Customer",
//         "Items",
//         "Total",
//         "Paid",
//         "Remaining",
//         "Discount",
//         "Status",
//         "Date & Time",
//       ];
//       const csvData = invoices.map((invoice) => {
//         const subtotal = invoice.items.reduce(
//           (sum, item) => sum + item.total,
//           0
//         );
//         const paidAmount = invoice.paidAmount || 0;
//         const remainingAmount =
//           invoice.remainingAmount || invoice.totalAmount - paidAmount;
//         const discountPercent = invoice.discountPercent || 0;

//         return [
//           invoice.invoiceNumber,
//           invoice.customerName || "Walk-in",
//           invoice.items.length,
//           `PKR ${invoice.totalAmount.toLocaleString()}`,
//           `PKR ${paidAmount.toLocaleString()}`,
//           `PKR ${remainingAmount.toLocaleString()}`,
//           `${discountPercent}%`,
//           invoice.status,
//           invoice.createdAt
//             ? new Date(invoice.createdAt).toLocaleString()
//             : "N/A",
//         ];
//       });

//       const csvContent = [headers, ...csvData]
//         .map((row) => row.map((field) => `"${field}"`).join(","))
//         .join("\n");

//       const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
//       const link = document.createElement("a");
//       const url = URL.createObjectURL(blob);

//       link.setAttribute("href", url);
//       link.setAttribute(
//         "download",
//         `invoices_${new Date().toISOString().split("T")[0]}.csv`
//       );
//       link.style.visibility = "hidden";

//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);

//       toast({
//         title: "Success",
//         description: "Invoices exported successfully",
//       });
//     } catch (error) {
//       console.error("[v0] Error exporting to Excel:", error);
//       toast({
//         title: "Error",
//         description: "Failed to export invoices",
//         variant: "destructive",
//       });
//     }
//   };

//   // Advanced Excel Export with more details
//   const exportDetailedExcel = async () => {
//     if (invoices.length === 0) {
//       toast({
//         title: "Error",
//         description: "No invoices to export",
//         variant: "destructive",
//       });
//       return;
//     }

//     const result = await Swal.fire({
//       title: "Export Options",
//       text: "Choose export format",
//       icon: "question",
//       showCancelButton: true,
//       confirmButtonText: "Detailed Export",
//       cancelButtonText: "Simple Export",
//       confirmButtonColor: "#000000",
//       cancelButtonColor: "#6b7280",
//     });

//     if (result.isConfirmed) {
//       exportDetailedFormat();
//     } else {
//       exportToExcel();
//     }
//   };

//   const exportDetailedFormat = () => {
//     try {
//       const headers = [
//         "Invoice #",
//         "Customer",
//         "Product Name",
//         "Quantity",
//         "Unit Price",
//         "Line Total",
//         "Subtotal",
//         "Discount %",
//         "Discount Amount",
//         "Total Amount",
//         "Paid Amount",
//         "Remaining Amount",
//         "Status",
//         "Date & Time",
//         "Payment Method",
//       ];

//       const csvData: string[][] = [];

//       invoices.forEach((invoice) => {
//         const subtotal = invoice.items.reduce(
//           (sum, item) => sum + item.total,
//           0
//         );
//         const paidAmount = invoice.paidAmount || 0;
//         const remainingAmount =
//           invoice.remainingAmount || invoice.totalAmount - paidAmount;
//         const discountPercent = invoice.discountPercent || 0;
//         const discountAmount = (subtotal * discountPercent) / 100;

//         if (invoice.items.length > 0) {
//           invoice.items.forEach((item, index) => {
//             csvData.push([
//               invoice.invoiceNumber,
//               invoice.customerName || "Walk-in",
//               item.productName,
//               item.quantity.toString(),
//               `PKR ${item.price.toLocaleString()}`,
//               `PKR ${item.total.toLocaleString()}`,
//               index === 0 ? `PKR ${subtotal.toLocaleString()}` : "",
//               index === 0 ? `${discountPercent}%` : "",
//               index === 0 ? `PKR ${discountAmount.toLocaleString()}` : "",
//               index === 0 ? `PKR ${invoice.totalAmount.toLocaleString()}` : "",
//               index === 0 ? `PKR ${paidAmount.toLocaleString()}` : "",
//               index === 0 ? `PKR ${remainingAmount.toLocaleString()}` : "",
//               index === 0 ? invoice.status : "",
//               index === 0
//                 ? invoice.createdAt
//                   ? new Date(invoice.createdAt).toLocaleString()
//                   : "N/A"
//                 : "",
//               index === 0 ? invoice.payments?.[0]?.method || "N/A" : "",
//             ]);
//           });
//         } else {
//           csvData.push([
//             invoice.invoiceNumber,
//             invoice.customerName || "Walk-in",
//             "No Items",
//             "0",
//             "PKR 0",
//             "PKR 0",
//             "PKR 0",
//             "0%",
//             "PKR 0",
//             `PKR ${invoice.totalAmount.toLocaleString()}`,
//             `PKR ${paidAmount.toLocaleString()}`,
//             `PKR ${remainingAmount.toLocaleString()}`,
//             invoice.status,
//             invoice.createdAt
//               ? new Date(invoice.createdAt).toLocaleString()
//               : "N/A",
//             invoice.payments?.[0]?.method || "N/A",
//           ]);
//         }
//       });

//       const csvContent = [headers, ...csvData]
//         .map((row) => row.map((field) => `"${field}"`).join(","))
//         .join("\n");

//       const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
//       const link = document.createElement("a");
//       const url = URL.createObjectURL(blob);

//       link.setAttribute("href", url);
//       link.setAttribute(
//         "download",
//         `detailed_invoices_${new Date().toISOString().split("T")[0]}.csv`
//       );
//       link.style.visibility = "hidden";

//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);

//       toast({
//         title: "Success",
//         description: "Detailed invoices exported successfully",
//       });
//     } catch (error) {
//       console.error("[v0] Error exporting detailed Excel:", error);
//       toast({
//         title: "Error",
//         description: "Failed to export detailed invoices",
//         variant: "destructive",
//       });
//     }
//   };

//   const handleAddItem = () => {
//     if (!selectedProductId) {
//       toast({
//         title: "Error",
//         description: "Please select a product",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!selectedQuantity || Number(selectedQuantity) < 1) {
//       toast({
//         title: "Error",
//         description: "Please enter a valid quantity",
//         variant: "destructive",
//       });
//       return;
//     }

//     const product = products.find((p) => p.id === selectedProductId);
//     if (!product) {
//       toast({
//         title: "Error",
//         description: "Product not found",
//         variant: "destructive",
//       });
//       return;
//     }

//     const quantity = Number(selectedQuantity);

//     if (product.quantity < quantity) {
//       toast({
//         title: "Error",
//         description: `Insufficient stock. Available: ${product.quantity}`,
//         variant: "destructive",
//       });
//       return;
//     }

//     const sellPrice = product.sellPrice || product.price || 0;
//     const newItem: InvoiceItem = {
//       productId: product.id!,
//       productName: product.name,
//       quantity: quantity,
//       price: sellPrice,
//       total: sellPrice * quantity,
//     };

//     setItems([...items, newItem]);
//     setSelectedProductId("");
//     setSelectedQuantity("");
//   };

//   const handleEditAddItem = () => {
//     if (!editSelectedProductId) {
//       toast({
//         title: "Error",
//         description: "Please select a product",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!editSelectedQuantity || Number(editSelectedQuantity) < 1) {
//       toast({
//         title: "Error",
//         description: "Please enter a valid quantity",
//         variant: "destructive",
//       });
//       return;
//     }

//     const product = products.find((p) => p.id === editSelectedProductId);
//     if (!product) {
//       toast({
//         title: "Error",
//         description: "Product not found",
//         variant: "destructive",
//       });
//       return;
//     }

//     const quantity = Number(editSelectedQuantity);

//     const existingItemIndex = editItems.findIndex(
//       (item) => item.productId === editSelectedProductId
//     );

//     if (existingItemIndex >= 0) {
//       const updatedItems = [...editItems];
//       const newQuantity = updatedItems[existingItemIndex].quantity + quantity;

//       if (product.quantity < newQuantity) {
//         toast({
//           title: "Error",
//           description: `Insufficient stock. Available: ${product.quantity}`,
//           variant: "destructive",
//         });
//         return;
//       }

//       updatedItems[existingItemIndex].quantity = newQuantity;
//       updatedItems[existingItemIndex].total =
//         updatedItems[existingItemIndex].price * newQuantity;
//       setEditItems(updatedItems);
//     } else {
//       if (product.quantity < quantity) {
//         toast({
//           title: "Error",
//           description: `Insufficient stock. Available: ${product.quantity}`,
//           variant: "destructive",
//         });
//         return;
//       }

//       const sellPrice = product.sellPrice || product.price || 0;
//       const newItem: InvoiceItem = {
//         productId: product.id!,
//         productName: product.name,
//         quantity: quantity,
//         price: sellPrice,
//         total: sellPrice * quantity,
//       };

//       setEditItems([...editItems, newItem]);
//     }

//     setEditSelectedProductId("");
//     setEditSelectedQuantity("");
//   };

//   const handleRemoveItem = (index: number) => {
//     setItems(items.filter((_, i) => i !== index));
//   };

//   const handleEditRemoveItem = (index: number) => {
//     setEditItems(editItems.filter((_, i) => i !== index));
//   };

//   const handleEditItemQuantity = (index: number, newQuantity: number) => {
//     if (newQuantity < 1) return;

//     const updatedItems = [...editItems];
//     const product = products.find(
//       (p) => p.id === updatedItems[index].productId
//     );

//     if (product && product.quantity < newQuantity) {
//       toast({
//         title: "Error",
//         description: `Insufficient stock. Available: ${product.quantity}`,
//         variant: "destructive",
//       });
//       return;
//     }

//     updatedItems[index].quantity = newQuantity;
//     updatedItems[index].total = updatedItems[index].price * newQuantity;
//     setEditItems(updatedItems);
//   };

//   const subtotal = items.reduce((sum, item) => sum + item.total, 0);
//   const discountAmount = (subtotal * discountPercent) / 100;
//   const totalAmount = subtotal - discountAmount;

//   const editSubtotal = editItems.reduce((sum, item) => sum + item.total, 0);
//   const editDiscountAmount = (editSubtotal * editDiscountPercent) / 100;
//   const editTotalAmount = editSubtotal - editDiscountAmount;

//   // Stock restore function for invoice deletion
//   const restoreProductStock = async (invoiceItems: InvoiceItem[]) => {
//     if (!user) return;

//     try {
//       console.log(
//         "[v0] Restoring stock for deleted invoice items:",
//         invoiceItems
//       );

//       for (const item of invoiceItems) {
//         const product = products.find((p) => p.id === item.productId);
//         if (product) {
//           const currentQuantity = product.quantity || 0;
//           const newQuantity = currentQuantity + item.quantity;

//           console.log(
//             `[v0] Restoring stock for ${product.name}: ${currentQuantity} -> ${newQuantity}`
//           );

//           // Update product stock in Firebase
//           await updateProduct(user.uid, item.productId, {
//             ...product,
//             quantity: newQuantity,
//           });
//         }
//       }

//       console.log("[v0] Stock restored successfully");
//     } catch (error) {
//       console.error("[v0] Error restoring product stock:", error);
//       throw error;
//     }
//   };

//   const handleSaveDraft = async () => {
//     if (items.length === 0) {
//       toast({
//         title: "Error",
//         description: "Add at least one item",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!user) return;

//     try {
//       const invoiceNumber = `INV-${Date.now()}`;
//       const customerId =
//         selectedCustomerId === "walk-in" ? "" : selectedCustomerId;
//       const selectedCustomer = customerId
//         ? customers.find((c) => c.id === customerId)
//         : null;

//       // Create invoice - Firebase service will handle stock automatically
//       await createInvoice(
//         {
//           invoiceNumber,
//           items,
//           totalAmount,
//           discountPercent,
//           status: "draft",
//           userId: user.uid,
//           customerId: customerId,
//           customerName: selectedCustomer?.name || "",
//           paidAmount: 0,
//           remainingAmount: totalAmount,
//           payments: [],
//         },
//         user.email || undefined
//       );

//       // Refresh data to get updated stock
//       await fetchData();

//       // Reset form
//       setItems([]);
//       setDiscountPercent(0);
//       setSelectedCustomerId("");
//       setSelectedProductId("");
//       setSelectedQuantity("");
//       setOpen(false);

//       await Swal.fire({
//         title: "Success!",
//         text: "Invoice saved as draft successfully",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error creating draft invoice:", error);
//       Swal.fire({
//         title: "Error!",
//         text:
//           error instanceof Error
//             ? error.message
//             : "Failed to save draft invoice",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   const handleCreateInvoice = async () => {
//     if (items.length === 0) {
//       toast({
//         title: "Error",
//         description: "Add at least one item",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!user) return;

//     try {
//       const invoiceNumber = `INV-${Date.now()}`;
//       const customerId =
//         selectedCustomerId === "walk-in" ? "" : selectedCustomerId;
//       const selectedCustomer = customerId
//         ? customers.find((c) => c.id === customerId)
//         : null;

//       // Create invoice - Firebase service will handle stock automatically
//       await createInvoice(
//         {
//           invoiceNumber,
//           items,
//           totalAmount,
//           discountPercent,
//           status: "paid",
//           userId: user.uid,
//           customerId: customerId,
//           customerName: selectedCustomer?.name || "",
//           paidAmount: totalAmount,
//           remainingAmount: 0,
//           payments: [
//             {
//               amount: totalAmount,
//               method: "cash",
//               date: new Date().toISOString(),
//               note: "Full payment received",
//             },
//           ],
//         },
//         user.email || undefined
//       );

//       // Refresh data to get updated stock
//       await fetchData();

//       // Reset form
//       setItems([]);
//       setDiscountPercent(0);
//       setSelectedCustomerId("");
//       setSelectedProductId("");
//       setSelectedQuantity("");
//       setOpen(false);

//       await Swal.fire({
//         title: "Success!",
//         text: "Invoice created successfully with full payment",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error creating invoice:", error);
//       Swal.fire({
//         title: "Error!",
//         text:
//           error instanceof Error ? error.message : "Failed to create invoice",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   // Mark as Paid function
//   const handleMarkAsPaid = async (invoice: Invoice) => {
//     if (!user) return;

//     const result = await Swal.fire({
//       title: "Mark as Paid?",
//       text: "This will update the invoice status to paid and record full payment.",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#000000",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, mark as paid!",
//     });

//     if (!result.isConfirmed) return;

//     try {
//       const updatedInvoiceData = {
//         ...invoice,
//         status: "paid",
//         paidAmount: invoice.totalAmount,
//         remainingAmount: 0,
//         payments: [
//           ...(invoice.payments || []),
//           {
//             amount: invoice.totalAmount - (invoice.paidAmount || 0),
//             method: "cash",
//             date: new Date().toISOString(),
//             note: "Full payment received",
//           },
//         ],
//       };

//       const cleanInvoiceData = Object.fromEntries(
//         Object.entries(updatedInvoiceData).filter(
//           ([_, value]) => value !== undefined
//         )
//       );

//       await updateInvoice(user.uid, invoice.id!, cleanInvoiceData);

//       const updatedInvoices = await getInvoices(user.uid);
//       setInvoices(updatedInvoices);

//       await Swal.fire({
//         title: "Success!",
//         text: "Invoice marked as paid successfully",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error marking invoice as paid:", error);
//       Swal.fire({
//         title: "Error!",
//         text:
//           error instanceof Error
//             ? error.message
//             : "Failed to mark invoice as paid",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   const handleEditSubmit = async () => {
//     if (editItems.length === 0) {
//       toast({
//         title: "Error",
//         description: "Add at least one item",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!user || !editingInvoice) return;

//     try {
//       const customerId =
//         editSelectedCustomerId === "walk-in" ? "" : editSelectedCustomerId;
//       const selectedCustomer = customerId
//         ? customers.find((c) => c.id === customerId)
//         : null;

//       const updatedInvoiceData = {
//         ...editingInvoice,
//         items: editItems,
//         totalAmount: editTotalAmount,
//         discountPercent: editDiscountPercent,
//         customerId: customerId || "",
//         customerName: selectedCustomer?.name || "",
//         remainingAmount: editTotalAmount - (editingInvoice.paidAmount || 0),
//       };

//       const cleanInvoiceData = Object.fromEntries(
//         Object.entries(updatedInvoiceData).filter(
//           ([_, value]) => value !== undefined
//         )
//       );

//       await updateInvoice(user.uid, editingInvoice.id!, cleanInvoiceData);

//       const updatedInvoices = await getInvoices(user.uid);
//       setInvoices(updatedInvoices);

//       setEditOpen(false);
//       setEditingInvoice(null);
//       setEditItems([]);
//       setEditDiscountPercent(0);
//       setEditSelectedCustomerId("");
//       setEditSelectedProductId("");
//       setEditSelectedQuantity("");

//       await Swal.fire({
//         title: "Success!",
//         text: "Invoice updated successfully",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error updating invoice:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to update invoice",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   const handlePayment = async () => {
//     if (!selectedInvoice || !paymentAmount || Number(paymentAmount) <= 0) {
//       toast({
//         title: "Error",
//         description: "Please enter a valid payment amount",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!user) return;

//     const paymentValue = Number(paymentAmount);
//     const currentPaid = selectedInvoice.paidAmount || 0;
//     const remainingAmount =
//       selectedInvoice.remainingAmount ||
//       selectedInvoice.totalAmount - currentPaid;

//     if (paymentValue > remainingAmount) {
//       toast({
//         title: "Error",
//         description: `Payment amount cannot exceed remaining amount. Remaining: PKR ${remainingAmount.toLocaleString()}`,
//         variant: "destructive",
//       });
//       return;
//     }

//     try {
//       const newPaidAmount = currentPaid + paymentValue;
//       const newRemainingAmount = selectedInvoice.totalAmount - newPaidAmount;

//       const newPayment = {
//         amount: paymentValue,
//         method: paymentMethod,
//         date: new Date().toISOString(),
//         note: `Payment via ${paymentMethod}`,
//       };

//       const updatedPayments = [...(selectedInvoice.payments || []), newPayment];

//       let newStatus = selectedInvoice.status;
//       if (newRemainingAmount <= 0) {
//         newStatus = "paid";
//       } else if (newPaidAmount > 0) {
//         newStatus = "partial";
//       }

//       const updatedInvoiceData = {
//         ...selectedInvoice,
//         paidAmount: newPaidAmount,
//         remainingAmount: newRemainingAmount,
//         status: newStatus,
//         payments: updatedPayments,
//       };

//       const cleanInvoiceData = Object.fromEntries(
//         Object.entries(updatedInvoiceData).filter(
//           ([_, value]) => value !== undefined
//         )
//       );

//       await updateInvoice(user.uid, selectedInvoice.id!, cleanInvoiceData);

//       const updatedInvoices = await getInvoices(user.uid);
//       setInvoices(updatedInvoices);
//       setPaymentOpen(false);
//       setPaymentAmount("");
//       setPaymentMethod("cash");

//       await Swal.fire({
//         title: "Success!",
//         text: `Payment of PKR ${paymentValue.toLocaleString()} recorded successfully`,
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error recording payment:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to record payment",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   const handleEdit = (invoice: Invoice) => {
//     setEditingInvoice(invoice);
//     setEditItems([...invoice.items]);
//     setEditDiscountPercent(invoice.discountPercent || 0);
//     setEditSelectedCustomerId(invoice.customerId || "walk-in");
//     setEditOpen(true);
//   };

//   // FIXED: Stock restoration on delete
//   const handleDelete = async (invoiceId: string) => {
//     if (!user) return;

//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "This will delete the invoice and restore product stock.",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#000000",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, delete it!",
//     });

//     if (!result.isConfirmed) return;

//     try {
//       const invoiceToDelete = invoices.find((inv) => inv.id === invoiceId);
//       if (invoiceToDelete) {
//         // Restore product stock when invoice is deleted
//         await restoreProductStock(invoiceToDelete.items);
//       }

//       await deleteInvoice(user.uid, invoiceId);

//       // Refresh data to get updated stock
//       await fetchData();

//       await Swal.fire({
//         title: "Deleted!",
//         text: "Invoice has been deleted and stock restored.",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error deleting invoice:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to delete invoice",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   const openPaymentDialog = (invoice: Invoice) => {
//     setSelectedInvoice(invoice);
//     setPaymentAmount("");
//     setPaymentMethod("cash");
//     setPaymentOpen(true);
//   };
//   const getMobileModalClass = () => {
//     return isMobile
//       ? "fixed top-60 left-1/2 -translate-x-1/2 max-h-[80vh] overflow-y-auto rounded-xl"
//       : "";
//   };

//   return (
//     <div className="flex min-h-screen bg-gray-50">
//       <Sidebar />
//       <main className="flex-1 lg:ml-64 md:ml-64 md:pt-0 overflow-auto pt-16 lg:pt-0">
//         <div className="p-4 lg:p-6 max-w-7xl mx-auto w-full">
//           {/* Header Section */}
//           <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
//             <div className="w-full lg:w-auto">
//               <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
//                 Invoice Management
//               </h1>
//               <p className="text-gray-600 text-sm lg:text-base">
//                 Create and manage customer invoices
//               </p>
//             </div>
//             <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
//               <Button
//                 onClick={exportDetailedExcel}
//                 variant="outline"
//                 className="bg-white hover:bg-gray-50 text-gray-700 border-gray-300 w-full sm:w-auto justify-center"
//                 size="sm"
//               >
//                 <Download className="w-4 h-4 mr-2" />
//                 Export Excel
//               </Button>
//               <Dialog open={open} onOpenChange={setOpen}>
//                 <DialogTrigger asChild>
//                   <Button
//                     className="bg-gray-900 hover:bg-gray-800 text-white w-full sm:w-auto justify-center"
//                     size="sm"
//                   >
//                     <Plus className="w-4 h-4 mr-2" />
//                     New Invoice
//                   </Button>
//                 </DialogTrigger>
//                 <DialogContent
//                   className={`bg-white border-gray-300 text-black w-full md:max-w-2xl ${getMobileModalClass()}`}
//                 >
//                   <DialogHeader className="border-b border-gray-200 pb-4">
//                     <DialogTitle className="text-xl text-black">
//                       Create New Invoice
//                     </DialogTitle>
//                   </DialogHeader>
//                   <div className="space-y-4 mt-4">
//                     <div className="space-y-2">
//                       <label className="text-sm text-gray-700 mb-2 block">
//                         Select Customer (Optional)
//                       </label>
//                       <Select
//                         value={selectedCustomerId}
//                         onValueChange={setSelectedCustomerId}
//                       >
//                         <SelectTrigger className="bg-white border-gray-300 text-black">
//                           <SelectValue placeholder="Choose a customer" />
//                         </SelectTrigger>
//                         <SelectContent className="bg-white border-gray-300">
//                           <SelectItem value="walk-in" className="text-black">
//                             Walk-in Customer
//                           </SelectItem>
//                           {customers.length === 0 ? (
//                             <SelectItem value="no-customers" disabled>
//                               No customers available
//                             </SelectItem>
//                           ) : (
//                             customers.map((customer) => (
//                               <SelectItem
//                                 key={customer.id}
//                                 value={customer.id!}
//                                 className="text-black"
//                               >
//                                 {customer.name}{" "}
//                                 {customer.phone ? `(${customer.phone})` : ""}
//                               </SelectItem>
//                             ))
//                           )}
//                         </SelectContent>
//                       </Select>
//                     </div>

//                     <div className="space-y-2">
//                       <label className="text-sm text-gray-700 mb-2 block">
//                         Select Product
//                       </label>
//                       <Select
//                         value={selectedProductId}
//                         onValueChange={setSelectedProductId}
//                       >
//                         <SelectTrigger className="bg-white border-gray-300 text-black">
//                           <SelectValue placeholder="Choose a product" />
//                         </SelectTrigger>
//                         <SelectContent className="bg-white border-gray-300">
//                           {products.length === 0 ? (
//                             <SelectItem value="no-products" disabled>
//                               No products available
//                             </SelectItem>
//                           ) : (
//                             products
//                               .filter((p) => p.quantity > 0)
//                               .map((product) => (
//                                 <SelectItem
//                                   key={product.id}
//                                   value={product.id!}
//                                   className="text-black"
//                                 >
//                                   {product.name} (Stock: {product.quantity})
//                                 </SelectItem>
//                               ))
//                           )}
//                         </SelectContent>
//                       </Select>
//                     </div>

//                     <div className="flex flex-col sm:flex-row gap-2">
//                       <Input
//                         type="number"
//                         placeholder="Enter quantity"
//                         value={selectedQuantity}
//                         onChange={(e) => setSelectedQuantity(e.target.value)}
//                         className="bg-white border-gray-300 text-black flex-1"
//                         min="1"
//                       />
//                       <Button
//                         onClick={handleAddItem}
//                         className="bg-black hover:bg-gray-800 text-white sm:w-auto justify-center"
//                       >
//                         Add Item
//                       </Button>
//                     </div>

//                     {items.length > 0 && (
//                       <>
//                         <div className="border border-gray-200 rounded-lg overflow-hidden">
//                           <div className="overflow-x-auto">
//                             <Table>
//                               <TableHeader className="bg-gray-100">
//                                 <TableRow>
//                                   <TableHead className="text-black font-medium text-xs">
//                                     Product
//                                   </TableHead>
//                                   <TableHead className="text-black font-medium text-xs w-20">
//                                     Qty
//                                   </TableHead>
//                                   <TableHead className="text-black font-medium text-xs hidden xs:table-cell">
//                                     Price
//                                   </TableHead>
//                                   <TableHead className="text-black font-medium text-xs">
//                                     Total
//                                   </TableHead>
//                                   <TableHead className="text-black font-medium text-xs w-16">
//                                     Action
//                                   </TableHead>
//                                 </TableRow>
//                               </TableHeader>
//                               <TableBody>
//                                 {items.map((item, idx) => (
//                                   <TableRow
//                                     key={idx}
//                                     className="border-t border-gray-100"
//                                   >
//                                     <TableCell className="text-black text-sm py-2">
//                                       <div
//                                         className="max-w-[120px] truncate"
//                                         title={item.productName}
//                                       >
//                                         {item.productName}
//                                       </div>
//                                     </TableCell>
//                                     <TableCell className="text-black text-sm py-2">
//                                       {item.quantity}
//                                     </TableCell>
//                                     <TableCell className="text-black text-sm py-2 hidden xs:table-cell">
//                                       PKR {item.price.toLocaleString()}
//                                     </TableCell>
//                                     <TableCell className="text-black font-semibold text-sm py-2">
//                                       PKR {item.total.toLocaleString()}
//                                     </TableCell>
//                                     <TableCell className="py-2">
//                                       <Button
//                                         size="sm"
//                                         variant="destructive"
//                                         onClick={() => handleRemoveItem(idx)}
//                                         className="bg-red-100 hover:bg-red-200 border-0 text-red-700 h-7 w-7 p-0"
//                                       >
//                                         ×
//                                       </Button>
//                                     </TableCell>
//                                   </TableRow>
//                                 ))}
//                               </TableBody>
//                             </Table>
//                           </div>
//                         </div>

//                         <div className="space-y-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
//                           <div className="flex justify-between text-black text-sm">
//                             <span>Subtotal:</span>
//                             <span className="font-semibold">
//                               PKR {subtotal.toLocaleString()}
//                             </span>
//                           </div>
//                           <div>
//                             <label className="text-sm text-gray-700 mb-2 block">
//                               Discount (%)
//                             </label>
//                             <Input
//                               type="number"
//                               value={discountPercent}
//                               onChange={(e) =>
//                                 setDiscountPercent(
//                                   Math.max(0, Number(e.target.value))
//                                 )
//                               }
//                               className="bg-white border-gray-300 text-black"
//                               min="0"
//                               max="100"
//                             />
//                             <p className="text-xs text-gray-600 mt-1">
//                               Discount: - PKR {discountAmount.toLocaleString()}
//                             </p>
//                           </div>
//                           <div className="flex justify-between text-lg font-bold text-black pt-3 border-t border-gray-300">
//                             <span>Total:</span>
//                             <span>PKR {totalAmount.toLocaleString()}</span>
//                           </div>
//                         </div>

//                         <div className="flex flex-col sm:flex-row gap-2">
//                           <Button
//                             onClick={handleSaveDraft}
//                             className="flex-1 bg-gray-600 hover:bg-gray-700 text-white"
//                             size="sm"
//                           >
//                             Save as Draft
//                           </Button>
//                           <Button
//                             onClick={handleCreateInvoice}
//                             className="flex-1 bg-black hover:bg-gray-800 text-white"
//                             size="sm"
//                           >
//                             <Save className="w-4 h-4 mr-2" />
//                             Create Invoice
//                           </Button>
//                         </div>
//                       </>
//                     )}

//                     {items.length === 0 && (
//                       <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-lg">
//                         <p className="text-gray-500 text-sm">
//                           Add items to create invoice
//                         </p>
//                       </div>
//                     )}
//                   </div>
//                 </DialogContent>
//               </Dialog>
//             </div>
//           </div>

//           {/* Search and Sort Section */}
//           <div className="flex flex-col lg:flex-row gap-4 mb-6">
//             <div className="flex-1">
//               <div className="relative max-w-md">
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
//                 <Input
//                   placeholder="Search invoices by number, customer or status..."
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   className="pl-10 bg-white border-gray-300 text-gray-900 placeholder-gray-500"
//                 />
//               </div>
//             </div>
//             <div className="flex gap-2">
//               <Select
//                 value={sortField}
//                 onValueChange={(value: "date" | "total" | "status") =>
//                   handleSort(value)
//                 }
//               >
//                 <SelectTrigger className="bg-white border-gray-300 text-gray-900 w-40">
//                   <SelectValue placeholder="Sort by" />
//                 </SelectTrigger>
//                 <SelectContent className="bg-white border-gray-300">
//                   <SelectItem value="date" className="text-gray-900">
//                     Date
//                   </SelectItem>
//                   <SelectItem value="total" className="text-gray-900">
//                     Total Amount
//                   </SelectItem>
//                   <SelectItem value="status" className="text-gray-900">
//                     Status
//                   </SelectItem>
//                 </SelectContent>
//               </Select>
//               <Button
//                 variant="outline"
//                 onClick={() =>
//                   setSortDirection(sortDirection === "asc" ? "desc" : "asc")
//                 }
//                 className="bg-white border-gray-300 text-gray-900"
//               >
//                 <ArrowUpDown className="w-4 h-4" />
//                 {sortDirection === "asc" ? "Asc" : "Desc"}
//               </Button>
//             </div>
//           </div>

//           {/* Invoices Table */}
//           {loading ? (
//             <Card className="bg-white border-gray-200">
//               <CardContent className="flex justify-center items-center py-12">
//                 <div className="text-gray-600">Loading invoices...</div>
//               </CardContent>
//             </Card>
//           ) : filteredInvoices.length === 0 ? (
//             <Card className="bg-white border-gray-200">
//               <CardContent className="text-center py-12">
//                 <p className="text-gray-500 mb-4">
//                   {searchTerm
//                     ? "No invoices found matching your search"
//                     : "No invoices yet"}
//                 </p>
//                 <p className="text-gray-400 text-sm">
//                   {searchTerm
//                     ? "Try adjusting your search terms"
//                     : "Create your first invoice to get started"}
//                 </p>
//               </CardContent>
//             </Card>
//           ) : (
//             <Card className="bg-white border-gray-200 overflow-hidden">
//               <div className="overflow-x-auto">
//                 <Table>
//                   <TableHeader className="bg-gray-50 border-b border-gray-200">
//                     <TableRow>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 w-[120px]">
//                         Invoice #
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden sm:table-cell">
//                         Customer
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden xs:table-cell w-16">
//                         Items
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 w-24">
//                         Total
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden md:table-cell w-24">
//                         Paid
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden lg:table-cell w-28">
//                         Remaining
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden xl:table-cell w-20">
//                         Discount
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden md:table-cell w-24">
//                         Status
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden xl:table-cell w-40">
//                         Date
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 w-32">
//                         Actions
//                       </TableHead>
//                     </TableRow>
//                   </TableHeader>
//                   <TableBody>
//                     {filteredInvoices.map((invoice) => {
//                       const subtotal = invoice.items.reduce(
//                         (sum, item) => sum + item.total,
//                         0
//                       );
//                       const paidAmount = invoice.paidAmount || 0;
//                       const remainingAmount =
//                         invoice.remainingAmount ||
//                         invoice.totalAmount - paidAmount;

//                       return (
//                         <TableRow
//                           key={invoice.id}
//                           className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
//                         >
//                           <TableCell className="py-3">
//                             <div className="text-gray-900 font-medium text-sm">
//                               {invoice.invoiceNumber}
//                             </div>
//                           </TableCell>
//                           <TableCell className="py-3 hidden sm:table-cell">
//                             <div
//                               className="text-gray-700 text-sm max-w-[120px] truncate"
//                               title={invoice.customerName || "Walk-in"}
//                             >
//                               {invoice.customerName || "Walk-in"}
//                             </div>
//                           </TableCell>
//                           <TableCell className="py-3 hidden xs:table-cell">
//                             <span className="text-gray-700 text-sm bg-gray-100 px-2 py-1 rounded-full">
//                               {invoice.items.length}
//                             </span>
//                           </TableCell>
//                           <TableCell className="py-3">
//                             <span className="text-gray-900 font-semibold text-sm">
//                               PKR {invoice.totalAmount.toLocaleString()}
//                             </span>
//                           </TableCell>
//                           <TableCell className="py-3 hidden md:table-cell">
//                             <span className="text-green-600 font-semibold text-sm">
//                               PKR {paidAmount.toLocaleString()}
//                             </span>
//                           </TableCell>
//                           <TableCell className="py-3 hidden lg:table-cell">
//                             <span className="text-red-600 font-semibold text-sm">
//                               PKR {remainingAmount.toLocaleString()}
//                             </span>
//                           </TableCell>
//                           <TableCell className="py-3 hidden xl:table-cell">
//                             <span className="text-gray-700 text-sm">
//                               {invoice.discountPercent || 0}%
//                             </span>
//                           </TableCell>
//                           <TableCell className="py-3 hidden md:table-cell">
//                             <span
//                               className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
//                                 invoice.status === "paid"
//                                   ? "bg-green-100 text-green-800"
//                                   : invoice.status === "partial"
//                                   ? "bg-blue-100 text-blue-800"
//                                   : invoice.status === "sent"
//                                   ? "bg-yellow-100 text-yellow-800"
//                                   : "bg-gray-100 text-gray-800"
//                               }`}
//                             >
//                               {invoice.status}
//                             </span>
//                           </TableCell>
//                           <TableCell className="py-3 hidden xl:table-cell">
//                             <span className="text-gray-600 text-xs">
//                               {invoice.createdAt
//                                 ? new Date(
//                                     invoice.createdAt
//                                   ).toLocaleDateString()
//                                 : "N/A"}
//                             </span>
//                           </TableCell>
//                           <TableCell className="py-3">
//                             <div className="flex items-center gap-1">
//                               <Button
//                                 size="sm"
//                                 variant="ghost"
//                                 onClick={() => handleEdit(invoice)}
//                                 className="h-8 w-8 p-0 text-gray-600 hover:text-gray-900 hover:bg-gray-100"
//                                 title="Edit"
//                               >
//                                 <Edit className="w-4 h-4" />
//                               </Button>

//                               {invoice.status !== "paid" && (
//                                 <>
//                                   <Button
//                                     size="sm"
//                                     variant="ghost"
//                                     onClick={() => openPaymentDialog(invoice)}
//                                     className="h-8 w-8 p-0 text-gray-600 hover:text-green-600 hover:bg-green-50"
//                                     title="Add Payment"
//                                   >
//                                     <DollarSign className="w-4 h-4" />
//                                   </Button>
//                                   {invoice.remainingAmount > 0 && (
//                                     <Button
//                                       size="sm"
//                                       variant="ghost"
//                                       onClick={() => handleMarkAsPaid(invoice)}
//                                       className="h-8 w-8 p-0 text-gray-600 hover:text-green-600 hover:bg-green-50"
//                                       title="Mark as Paid"
//                                     >
//                                       <CheckCircle className="w-4 h-4" />
//                                     </Button>
//                                   )}
//                                 </>
//                               )}

//                               <Button
//                                 size="sm"
//                                 variant="ghost"
//                                 onClick={() => {
//                                   setSelectedInvoice(invoice);
//                                   setPrintOpen(true);
//                                 }}
//                                 className="h-8 w-8 p-0 text-gray-600 hover:text-blue-600 hover:bg-blue-50"
//                                 title="Print"
//                               >
//                                 <Printer className="w-4 h-4" />
//                               </Button>
//                               <Button
//                                 size="sm"
//                                 variant="ghost"
//                                 onClick={() => handleDelete(invoice.id!)}
//                                 className="h-8 w-8 p-0 text-gray-600 hover:text-red-600 hover:bg-red-50"
//                                 title="Delete"
//                               >
//                                 <Trash2 className="w-4 h-4" />
//                               </Button>
//                             </div>
//                           </TableCell>
//                         </TableRow>
//                       );
//                     })}
//                   </TableBody>
//                 </Table>
//               </div>
//             </Card>
//           )}

//           {/* Edit Invoice Dialog */}
//           <Dialog open={editOpen} onOpenChange={setEditOpen}>
//             {/* <DialogContent className={`bg-white border-gray-300 text-black w-full md:max-w-2xl  ${getMobileModalClass()}`}> */}

//             <DialogContent
//               className={`
//     bg-white border-gray-300 text-black w-full md:max-w-2xl
//     md:max-h-[80vh]       /* PC: Height limit */
//     md:overflow-y-auto    /* PC: Content scroll instead of cutting */
//     ${getMobileModalClass()}
//   `}
//             >
//               {/* <DialogContent
//               className={`bg-white border-gray-300 text-black w-full md:max-w-2xl
//   ${
//     isMobile
//       ? "fixed top-28 left-1/2 -translate-x-1/2 max-h-[85vh] overflow-y-auto rounded-xl shadow-lg"
//       : ""
//   }`}
//             > */}

//               <DialogHeader className="border-b border-gray-200 pb-4">
//                 <DialogTitle className="text-xl text-black">
//                   Edit Invoice
//                 </DialogTitle>
//               </DialogHeader>
//               <div className="space-y-4 mt-4">
//                 <div className="space-y-2">
//                   <label className="text-sm text-gray-700 mb-2 block">
//                     Select Customer (Optional)
//                   </label>
//                   <Select
//                     value={editSelectedCustomerId}
//                     onValueChange={setEditSelectedCustomerId}
//                   >
//                     <SelectTrigger className="bg-white border-gray-300 text-black">
//                       <SelectValue placeholder="Choose a customer" />
//                     </SelectTrigger>
//                     <SelectContent className="bg-white border-gray-300">
//                       <SelectItem value="walk-in" className="text-black">
//                         Walk-in Customer
//                       </SelectItem>
//                       {customers.length === 0 ? (
//                         <SelectItem value="no-customers" disabled>
//                           No customers available
//                         </SelectItem>
//                       ) : (
//                         customers.map((customer) => (
//                           <SelectItem
//                             key={customer.id}
//                             value={customer.id!}
//                             className="text-black"
//                           >
//                             {customer.name}{" "}
//                             {customer.phone ? `(${customer.phone})` : ""}
//                           </SelectItem>
//                         ))
//                       )}
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 <div className="space-y-2">
//                   <label className="text-sm text-gray-700 mb-2 block">
//                     Select Product
//                   </label>
//                   <Select
//                     value={editSelectedProductId}
//                     onValueChange={setEditSelectedProductId}
//                   >
//                     <SelectTrigger className="bg-white border-gray-300 text-black">
//                       <SelectValue placeholder="Choose a product" />
//                     </SelectTrigger>
//                     <SelectContent className="bg-white border-gray-300">
//                       {products.length === 0 ? (
//                         <SelectItem value="no-products" disabled>
//                           No products available
//                         </SelectItem>
//                       ) : (
//                         products
//                           .filter((p) => p.quantity > 0)
//                           .map((product) => (
//                             <SelectItem
//                               key={product.id}
//                               value={product.id!}
//                               className="text-black"
//                             >
//                               {product.name} (Stock: {product.quantity})
//                             </SelectItem>
//                           ))
//                       )}
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 <div className="flex flex-col sm:flex-row gap-2">
//                   <Input
//                     type="number"
//                     placeholder="Enter quantity"
//                     value={editSelectedQuantity}
//                     onChange={(e) => setEditSelectedQuantity(e.target.value)}
//                     className="bg-white border-gray-300 text-black flex-1"
//                     min="1"
//                   />
//                   <Button
//                     onClick={handleEditAddItem}
//                     className="bg-black hover:bg-gray-800 text-white sm:w-auto justify-center"
//                   >
//                     Add Item
//                   </Button>
//                 </div>

//                 {editItems.length > 0 && (
//                   <>
//                     <div className="border border-gray-200 rounded-lg overflow-hidden">
//                       <div className="overflow-x-auto">
//                         <Table>
//                           <TableHeader className="bg-gray-100">
//                             <TableRow>
//                               <TableHead className="text-black font-medium text-xs">
//                                 Product
//                               </TableHead>
//                               <TableHead className="text-black font-medium text-xs w-24">
//                                 Qty
//                               </TableHead>
//                               <TableHead className="text-black font-medium text-xs hidden xs:table-cell">
//                                 Price
//                               </TableHead>
//                               <TableHead className="text-black font-medium text-xs">
//                                 Total
//                               </TableHead>
//                               <TableHead className="text-black font-medium text-xs w-16">
//                                 Action
//                               </TableHead>
//                             </TableRow>
//                           </TableHeader>
//                           <TableBody>
//                             {editItems.map((item, idx) => (
//                               <TableRow
//                                 key={idx}
//                                 className="border-t border-gray-100"
//                               >
//                                 <TableCell className="text-black text-sm py-2">
//                                   <div
//                                     className="max-w-[120px] truncate"
//                                     title={item.productName}
//                                   >
//                                     {item.productName}
//                                   </div>
//                                 </TableCell>
//                                 <TableCell className="text-black text-sm py-2">
//                                   <Input
//                                     type="number"
//                                     value={item.quantity}
//                                     onChange={(e) =>
//                                       handleEditItemQuantity(
//                                         idx,
//                                         Math.max(1, Number(e.target.value))
//                                       )
//                                     }
//                                     className="w-20 bg-white border-gray-300 text-black text-xs h-7"
//                                     min={1}
//                                   />
//                                 </TableCell>
//                                 <TableCell className="text-black text-sm py-2 hidden xs:table-cell">
//                                   PKR {item.price.toLocaleString()}
//                                 </TableCell>
//                                 <TableCell className="text-black font-semibold text-sm py-2">
//                                   PKR {item.total.toLocaleString()}
//                                 </TableCell>
//                                 <TableCell className="py-2">
//                                   <Button
//                                     size="sm"
//                                     variant="destructive"
//                                     onClick={() => handleEditRemoveItem(idx)}
//                                     className="bg-red-100 hover:bg-red-200 border-0 text-red-700 h-7 w-7 p-0"
//                                   >
//                                     ×
//                                   </Button>
//                                 </TableCell>
//                               </TableRow>
//                             ))}
//                           </TableBody>
//                         </Table>
//                       </div>
//                     </div>

//                     <div className="space-y-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
//                       <div className="flex justify-between text-black text-sm">
//                         <span>Subtotal:</span>
//                         <span className="font-semibold">
//                           PKR {editSubtotal.toLocaleString()}
//                         </span>
//                       </div>
//                       <div>
//                         <label className="text-sm text-gray-700 mb-2 block">
//                           Discount (%)
//                         </label>
//                         <Input
//                           type="number"
//                           value={editDiscountPercent}
//                           onChange={(e) =>
//                             setEditDiscountPercent(
//                               Math.max(0, Number(e.target.value))
//                             )
//                           }
//                           className="bg-white border-gray-300 text-black"
//                           min="0"
//                           max="100"
//                         />
//                         <p className="text-xs text-gray-600 mt-1">
//                           Discount: - PKR {editDiscountAmount.toLocaleString()}
//                         </p>
//                       </div>
//                       <div className="flex justify-between text-lg font-bold text-black pt-3 border-t border-gray-300">
//                         <span>Total:</span>
//                         <span>PKR {editTotalAmount.toLocaleString()}</span>
//                       </div>
//                     </div>
//                   </>
//                 )}

//                 <Button
//                   onClick={handleEditSubmit}
//                   className="w-full bg-black hover:bg-gray-800 text-white"
//                   disabled={editItems.length === 0}
//                 >
//                   Update Invoice
//                 </Button>
//               </div>
//             </DialogContent>
//           </Dialog>

//           {/* Payment Dialog */}
//           <Dialog open={paymentOpen} onOpenChange={setPaymentOpen}>
//             <DialogContent
//               className={`bg-white border-gray-300 text-black w-full md:max-w-md ${getMobileModalClass()}`}
//             >
//               <DialogHeader className="border-b border-gray-200 pb-4">
//                 <DialogTitle className="text-xl text-black">
//                   Record Payment
//                 </DialogTitle>
//               </DialogHeader>
//               {selectedInvoice && (
//                 <div className="space-y-4 mt-4">
//                   <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-2">
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Invoice:</span>{" "}
//                       {selectedInvoice.invoiceNumber}
//                     </p>
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Customer:</span>{" "}
//                       {selectedInvoice.customerName || "Walk-in"}
//                     </p>
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Total Amount:</span> PKR{" "}
//                       {selectedInvoice.totalAmount.toLocaleString()}
//                     </p>
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Paid Amount:</span> PKR{" "}
//                       {(selectedInvoice.paidAmount || 0).toLocaleString()}
//                     </p>
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Remaining:</span> PKR{" "}
//                       {(
//                         selectedInvoice.remainingAmount ||
//                         selectedInvoice.totalAmount -
//                           (selectedInvoice.paidAmount || 0)
//                       ).toLocaleString()}
//                     </p>
//                   </div>

//                   <div>
//                     <label className="text-sm text-gray-700 mb-2 block">
//                       Payment Amount (PKR)
//                     </label>
//                     <Input
//                       type="number"
//                       placeholder="0"
//                       value={paymentAmount}
//                       onChange={(e) => setPaymentAmount(e.target.value)}
//                       className="bg-white border-gray-300 text-black"
//                       min="0"
//                       max={
//                         selectedInvoice.remainingAmount ||
//                         selectedInvoice.totalAmount -
//                           (selectedInvoice.paidAmount || 0)
//                       }
//                     />
//                     <p className="text-xs text-gray-500 mt-1">
//                       Maximum allowed: PKR{" "}
//                       {(
//                         selectedInvoice.remainingAmount ||
//                         selectedInvoice.totalAmount -
//                           (selectedInvoice.paidAmount || 0)
//                       ).toLocaleString()}
//                     </p>
//                   </div>

//                   <div>
//                     <label className="text-sm text-gray-700 mb-2 block">
//                       Payment Method
//                     </label>
//                     <Select
//                       value={paymentMethod}
//                       onValueChange={(value: "cash" | "card" | "bank") =>
//                         setPaymentMethod(value)
//                       }
//                     >
//                       <SelectTrigger className="bg-white border-gray-300 text-black">
//                         <SelectValue placeholder="Select payment method" />
//                       </SelectTrigger>
//                       <SelectContent className="bg-white border-gray-300">
//                         <SelectItem value="cash" className="text-black">
//                           Cash
//                         </SelectItem>
//                         <SelectItem value="card" className="text-black">
//                           Card
//                         </SelectItem>
//                         <SelectItem value="bank" className="text-black">
//                           Bank Transfer
//                         </SelectItem>
//                       </SelectContent>
//                     </Select>
//                   </div>

//                   <Button
//                     onClick={handlePayment}
//                     className="w-full bg-black hover:bg-gray-800 text-white"
//                   >
//                     Record Payment
//                   </Button>
//                 </div>
//               )}
//             </DialogContent>
//           </Dialog>

//           {/* Print Invoice Dialog */}
//           {/* <Dialog open={printOpen} onOpenChange={setPrintOpen}>
//             <DialogContent
//               className={`bg-white border-gray-300 text-black w-full max-w-4xl p-0 ${
//                 isMobile
//                   ? "fixed top-89 left-1/2 -translate-x-1/2 max-h-[85vh] overflow-y-auto rounded-xl shadow-lg w-[95vw]"
//                   : ""
//               }`}
//             >
//               <DialogHeader className="sr-only">
//                 <DialogTitle>Print Invoice</DialogTitle>
//               </DialogHeader>
//               {selectedInvoice && (
//                 <div className="p-4 lg:p-8 bg-white text-black print:p-0 min-w-0 overflow-x-auto">
//                   <div className="min-w-[600px]">
//                     <div className="mb-6 lg:mb-8 pb-4 lg:pb-6 border-b-2 border-gray-300">
//                       <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
//                         <div>
//                           <h1 className="text-2xl lg:text-3xl font-bold text-black">
//                             INVOICE
//                           </h1>
//                           <p className="text-gray-600 mt-2 text-sm lg:text-base">
//                             Professional Invoice Billing
//                           </p>
//                         </div>
//                         <div className="text-left lg:text-right">
//                           <div className="border-2 border-blue-600 rounded-lg p-3 text-center">
//                             <p className="text-base lg:text-lg font-bold text-blue-600">
//                               {storeProfile?.storeName || "Store Name"}
//                             </p>
//                             <p className="text-sm text-blue-600">
//                               {storeProfile?.phone || "0300-0000000"}
//                             </p>
//                           </div>
//                         </div>
//                       </div>
//                     </div>

//                     <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-6 lg:mb-8">
//                       <div>
//                         <h3 className="font-bold text-base lg:text-lg mb-2 text-black">
//                           Invoice Details
//                         </h3>
//                         <p className="text-xs lg:text-sm text-gray-700">
//                           <span className="font-semibold">Invoice #:</span>{" "}
//                           {selectedInvoice.invoiceNumber}
//                         </p>
//                         <p className="text-xs lg:text-sm text-gray-700">
//                           <span className="font-semibold">Date:</span>{" "}
//                           {selectedInvoice.createdAt
//                             ? new Date(
//                                 selectedInvoice.createdAt
//                               ).toLocaleDateString()
//                             : "N/A"}
//                         </p>
//                         <p className="text-xs lg:text-sm text-gray-700">
//                           <span className="font-semibold">Time:</span>{" "}
//                           {selectedInvoice.createdAt
//                             ? new Date(
//                                 selectedInvoice.createdAt
//                               ).toLocaleTimeString()
//                             : "N/A"}
//                         </p>
//                         <p className="text-xs lg:text-sm text-gray-700">
//                           <span className="font-semibold">Customer:</span>{" "}
//                           {selectedInvoice.customerName || "Walk-in Customer"}
//                         </p>
//                         <p className="text-xs lg:text-sm text-gray-700">
//                           <span className="font-semibold">Status:</span>{" "}
//                           {selectedInvoice.status.toUpperCase()}
//                         </p>
//                       </div>
//                       <div className="text-left lg:text-right">
//                         <h3 className="font-bold text-base lg:text-lg mb-2 text-black">
//                           {storeProfile?.storeName || "Store Name"}
//                         </h3>
//                         <p className="text-xs lg:text-sm text-gray-600">
//                           Premium Business Suite
//                         </p>
//                         <p className="text-xs lg:text-sm text-gray-600 mt-4">
//                           Generated on {new Date().toLocaleDateString()}
//                         </p>
//                       </div>
//                     </div>

//                     <div className="overflow-x-auto">
//                       <table className="w-full mb-6 lg:mb-8 border-collapse text-sm lg:text-base min-w-full">
//                         <thead>
//                           <tr className="bg-black text-white">
//                             <th className="text-left p-2 lg:p-3 font-bold text-sm">
//                               Product Name
//                             </th>
//                             <th className="text-center p-2 lg:p-3 font-bold text-sm">
//                               Quantity
//                             </th>
//                             <th className="text-right p-2 lg:p-3 font-bold text-sm hidden sm:table-cell">
//                               Unit Price
//                             </th>
//                             <th className="text-right p-2 lg:p-3 font-bold text-sm">
//                               Total
//                             </th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {selectedInvoice.items.map((item, idx) => (
//                             <tr
//                               key={idx}
//                               className="border-b border-gray-300 hover:bg-gray-50"
//                             >
//                               <td className="p-2 lg:p-3 text-black text-sm">
//                                 {item.productName}
//                               </td>
//                               <td className="p-2 lg:p-3 text-center text-black font-semibold text-sm">
//                                 {item.quantity}
//                               </td>
//                               <td className="p-2 lg:p-3 text-right text-black hidden sm:table-cell text-sm">
//                                 PKR {item.price.toLocaleString()}
//                               </td>
//                               <td className="p-2 lg:p-3 text-right text-black font-bold text-sm">
//                                 PKR {item.total.toLocaleString()}
//                               </td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>

//                     <div className="flex justify-end mb-6 lg:mb-8">
//                       <div className="w-full lg:w-96">
//                         <div className="flex justify-between py-2 border-t-2 border-gray-300">
//                           <span className="font-semibold text-gray-700 text-sm">
//                             Subtotal:
//                           </span>
//                           <span className="text-black text-sm">
//                             PKR{" "}
//                             {selectedInvoice.items
//                               .reduce((sum, item) => sum + item.total, 0)
//                               .toLocaleString()}
//                           </span>
//                         </div>
//                         {(selectedInvoice.discountPercent || 0) > 0 && (
//                           <div className="flex justify-between py-2 text-red-600 text-sm">
//                             <span className="font-semibold">
//                               Discount ({selectedInvoice.discountPercent}%):
//                             </span>
//                             <span>
//                               - PKR{" "}
//                               {(
//                                 (selectedInvoice.items.reduce(
//                                   (sum, item) => sum + item.total,
//                                   0
//                                 ) *
//                                   selectedInvoice.discountPercent!) /
//                                 100
//                               ).toLocaleString()}
//                             </span>
//                           </div>
//                         )}
//                         <div className="flex justify-between py-3 text-base lg:text-lg font-bold bg-gray-100 px-3 rounded border-b-2 border-gray-300">
//                           <span className="text-black">Total Amount:</span>
//                           <span className="text-black">
//                             PKR {selectedInvoice.totalAmount.toLocaleString()}
//                           </span>
//                         </div>

//                         {(selectedInvoice.paidAmount || 0) > 0 && (
//                           <>
//                             <div className="flex justify-between py-2 text-green-600 border-t border-gray-300 text-sm">
//                               <span className="font-semibold">
//                                 Paid Amount:
//                               </span>
//                               <span>
//                                 PKR{" "}
//                                 {(
//                                   selectedInvoice.paidAmount || 0
//                                 ).toLocaleString()}
//                               </span>
//                             </div>
//                             <div className="flex justify-between py-2 text-red-600 text-sm">
//                               <span className="font-semibold">
//                                 Remaining Amount:
//                               </span>
//                               <span>
//                                 PKR{" "}
//                                 {(
//                                   selectedInvoice.remainingAmount ||
//                                   selectedInvoice.totalAmount -
//                                     (selectedInvoice.paidAmount || 0)
//                                 ).toLocaleString()}
//                               </span>
//                             </div>
//                           </>
//                         )}
//                       </div>
//                     </div>

//                     <div className="flex justify-center my-6 lg:my-8">
//                       <div className="border-2 border-blue-600 px-4 lg:px-6 py-3 lg:py-4 text-center">
//                         <p className="text-base lg:text-lg font-bold text-blue-600">
//                           {storeProfile?.storeName || "STORE NAME"}
//                         </p>
//                         <p className="text-sm text-blue-600 mt-1">
//                           {storeProfile?.phone || "0300-1234567"}
//                         </p>
//                       </div>
//                     </div>

//                     <div className="border-t-2 border-gray-300 pt-4 lg:pt-6 text-center text-xs lg:text-sm text-gray-600">
//                       <p className="mb-2">Thank you for your business!</p>
//                       <p>
//                         This is a computer-generated invoice - No signature
//                         required
//                       </p>
//                     </div>

//                     <div className="flex flex-col lg:flex-row gap-3 mt-6 lg:mt-8 no-print">
//                       <Button
//                         onClick={() => window.print()}
//                         className="flex-1 bg-black hover:bg-gray-800 text-white print:hidden"
//                       >
//                         Print Invoice
//                       </Button>
//                       <Button
//                         onClick={() => setPrintOpen(false)}
//                         variant="outline"
//                         className="flex-1 border-gray-300 print:hidden"
//                       >
//                         Close
//                       </Button>
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </DialogContent>
//           </Dialog> */}

//           <Dialog open={printOpen} onOpenChange={setPrintOpen}>
//             <DialogContent
//               // 1. SCREEN RESPONSIVENESS FIX: max-w-4xl is too wide for PC screens, changed to max-w-3xl for better fit.
//               // Adjusted the mobile positioning slightly for better centering.
//               // **IMPORTANT:** Removed print-specific overrides from this main class.
//               className={`bg-white border-gray-300 text-black w-full max-w-3xl p-0 h-150 ${
//                 isMobile
//                   ? "fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-h-[90vh] overflow-y-auto rounded-xl shadow-lg w-[95vw]"
//                   : "" // Print-specific classes removed from DialogContent for better screen rendering.
//               }`}
//             >
//               <DialogHeader className="sr-only">
//                 <DialogTitle>Print Invoice</DialogTitle>
//               </DialogHeader>
//               {selectedInvoice && (
//                 // 2. SCROLL FIX: The main content wrapper. print:p-0 is kept to remove print margins.
//                 <div className="p-4 lg:p-8 bg-white text-black print:p-0 min-w-0 overflow-x-auto">
//                   <div className="w-full">
//                     {/* Invoice Header Section (Hidden in Print) */}
//                     <div className="mb-6 lg:mb-8 pb-4 lg:pb-6 border-b-2 border-gray-300">
//                       <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
//                         <div>
//                           {/* HIDE: INVOICE title and subtitle */}
//                           <h1 className="text-2xl lg:text-3xl font-bold text-black print:hidden">
//                             INVOICE
//                           </h1>
//                           <p className="text-gray-600 mt-2 text-sm lg:text-base print:hidden">
//                             Professional Invoice Billing
//                           </p>
//                         </div>
//                         {/* HIDE: Top right Store Stamp/Details */}
//                         <div className="text-left lg:text-right print:hidden">
//                           <div className="border-2 border-blue-600 rounded-lg p-3 text-center">
//                             <p className="text-base lg:text-lg font-bold text-blue-600">
//                               {storeProfile?.storeName || "Store Name"}
//                             </p>
//                             <p className="text-sm text-blue-600">
//                               {storeProfile?.phone || "0300-0000000"}
//                             </p>
//                           </div>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Invoice Details Section */}
//                     <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-6 lg:mb-8">
//                       <div>
//                         {/* KEEP: Invoice Details (Header and all items below) */}
//                         <h3 className="font-bold text-base lg:text-lg  text-black ml-2">
//                           {storeProfile?.storeName || "Store Name"}
//                         </h3>
//                         <p className="text-sm ml-2 mb-2 ">
//                           {storeProfile?.phone || "0300-0000000"}
//                         </p>
//                         <h3 className="font-bold text-base lg:text-lg mb-2 ml-2 text-black print:hidden">
//                           Invoice Details
//                         </h3>
//                         <p className="text-xs lg:text-sm text-gray-700 ml-2">
//                           <span className="font-semibold">Invoice #:</span>{" "}
//                           {selectedInvoice.invoiceNumber}
//                         </p>
//                         <p className="text-xs lg:text-sm text-gray-700 ml-2">
//                           <span className="font-semibold">Date:</span>{" "}
//                           {selectedInvoice.createdAt
//                             ? new Date(
//                                 selectedInvoice.createdAt
//                               ).toLocaleDateString()
//                             : "N/A"}
//                         </p>
//                         <p className="text-xs lg:text-sm text-gray-700 ml-2">
//                           <span className="font-semibold">Time:</span>{" "}
//                           {selectedInvoice.createdAt
//                             ? new Date(
//                                 selectedInvoice.createdAt
//                               ).toLocaleTimeString()
//                             : "N/A"}
//                         </p>
//                         <p className="text-xs lg:text-sm text-gray-700 ml-2">
//                           <span className="font-semibold">Customer:</span>{" "}
//                           {selectedInvoice.customerName || "Walk-in Customer"}
//                         </p>
//                         <p className="text-xs lg:text-sm text-gray-700 ml-2">
//                           <span className="font-semibold">Status:</span>{" "}
//                           {selectedInvoice.status.toUpperCase()}
//                         </p>
//                       </div>
//                       {/* HIDE: Right side Store/Generation Info */}
//                       <div className="text-left lg:text-right print:hidden">
//                         <h3 className="font-bold text-base lg:text-lg mb-2 text-black ml-2">
//                           {storeProfile?.storeName || "Store Name"}
//                         </h3>
//                         <p className="text-xs lg:text-sm text-gray-600 ml-2 ">
//                           Premium Business Suite
//                         </p>
//                         <p className="text-xs lg:text-sm text-gray-600 mt-2 ml-2">
//                           Generated on {new Date().toLocaleDateString()}
//                           {selectedInvoice.createdAt
//                             ? new Date(
//                                 selectedInvoice.createdAt
//                               ).toLocaleTimeString()
//                             : "N/A"}
//                         </p>
//                       </div>
//                     </div>

//                     {/* Items Table Section (KEEP in Print) */}
//                     <div className="overflow-x-auto">
//                       <table className="w-full mb-6 lg:mb-8 border-collapse text-sm lg:text-base min-w-full">
//                         <thead>
//                           <tr className="bg-black text-white">
//                             <th className="text-left p-2 lg:p-3 font-bold text-sm w-auto">
//                               Product Name
//                             </th>
//                             <th className="text-center p-2 lg:p-3 font-bold text-sm w-[15%]">
//                               Quantity
//                             </th>
//                             <th className="text-right p-2 lg:p-3 font-bold text-sm hidden sm:table-cell w-[20%]">
//                               Unit Price
//                             </th>
//                             <th className="text-right p-2 lg:p-3 font-bold text-sm w-[20%]">
//                               Total
//                             </th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {selectedInvoice.items.map((item, idx) => (
//                             <tr
//                               key={idx}
//                               className="border-b border-gray-300 hover:bg-gray-50"
//                             >
//                               <td className="p-2 lg:p-3 text-black text-sm">
//                                 {item.productName}
//                               </td>
//                               <td className="p-2 lg:p-3 text-center text-black font-semibold text-sm">
//                                 {item.quantity}
//                               </td>
//                               <td className="p-2 lg:p-3 text-right text-black hidden sm:table-cell text-sm">
//                                 PKR {item.price.toLocaleString()}
//                               </td>
//                               <td className="p-2 lg:p-3 text-right text-black font-bold text-sm">
//                                 PKR {item.total.toLocaleString()}
//                               </td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>

//                     {/* Totals Summary Section (KEEP in Print) */}
//                     <div className="flex justify-center mb-6 lg:mb-8">
//                       <div className="w-full sm:max-w-sm lg:w-96">
//                         <div className="flex justify-between py-2 border-t-2 border-gray-300 ml-2">
//                           <span className="font-semibold text-gray-700 text-sm">
//                             Subtotal:
//                           </span>
//                           <span className="text-black text-sm mr-2">
//                             PKR{" "}
//                             {selectedInvoice.items
//                               .reduce((sum, item) => sum + item.total, 0)
//                               .toLocaleString()}
//                           </span>
//                         </div>
//                         {(selectedInvoice.discountPercent || 0) > 0 && (
//                           <div className="flex justify-between py-2 text-red-600 text-sm ml-2">
//                             <span className="font-semibold">
//                               Discount ({selectedInvoice.discountPercent}%):
//                             </span>
//                             <span className="mr-2">
//                               - PKR{" "}
//                               {(
//                                 (selectedInvoice.items.reduce(
//                                   (sum, item) => sum + item.total,
//                                   0
//                                 ) *
//                                   selectedInvoice.discountPercent!) /
//                                 100
//                               ).toLocaleString()}
//                             </span>
//                           </div>
//                         )}
//                         <div className="flex justify-between py-3 text-base lg:text-lg font-bold bg-gray-100 px-3 rounded border-b-2 border-gray-300">
//                           <span className="text-black">Total Amount:</span>
//                           <span className="text-black">
//                             PKR {selectedInvoice.totalAmount.toLocaleString()}
//                           </span>
//                         </div>

//                         {(selectedInvoice.paidAmount || 0) > 0 && (
//                           <>
//                             <div className="flex justify-between py-2 text-green-600 border-t border-gray-300 text-sm ml-2">
//                               <span className="font-semibold">
//                                 Paid Amount:
//                               </span>
//                               <span className="mr-2">
//                                 PKR{" "}
//                                 {(
//                                   selectedInvoice.paidAmount || 0
//                                 ).toLocaleString()}
//                               </span>
//                             </div>
//                             <div className="flex justify-between py-2 text-red-600 text-sm ml-2">
//                               <span className="font-semibold">
//                                 Remaining Amount:
//                               </span>
//                               <span className="mr-2">
//                                 PKR{" "}
//                                 {(
//                                   selectedInvoice.remainingAmount ||
//                                   selectedInvoice.totalAmount -
//                                     (selectedInvoice.paidAmount || 0)
//                                 ).toLocaleString()}
//                               </span>
//                             </div>
//                           </>
//                         )}
//                       </div>
//                     </div>

//                     {/* Middle Store Detail Footer / Stamp (HIDE in Print) */}
//                     <div className="flex justify-center my-6 lg:my-8 print:hidden">
//                       <div className="border-2 border-blue-600 px-4 lg:px-6 py-3 lg:py-4 text-center">
//                         <p className="text-base lg:text-lg font-bold text-blue-600">
//                           {storeProfile?.storeName || "STORE NAME"}
//                         </p>
//                         <p className="text-sm text-blue-600 mt-1">
//                           {storeProfile?.phone || "0300-1234567"}
//                         </p>
//                       </div>
//                     </div>

//                     {/* Final Thank You Message (KEEP in Print) */}
//                     <div className="border-t-2 border-gray-300 pt-4 lg:pt-6 text-center text-xs lg:text-sm text-gray-600">
//                       <p className="mb-2">Thank you for your business!</p>
//                       <p>
//                         This is a computer-generated invoice - No signature
//                         required
//                       </p>
//                     </div>

//                     {/* Print/Close Buttons (Hidden ONLY during printing) */}
//                     <div className="flex flex-col lg:flex-row gap-3 mt-6 lg:mt-8 no-print print:hidden">
//                       <Button
//                         onClick={() => window.print()}
//                         className="flex-1 bg-black hover:bg-gray-800 text-white print:hidden"
//                       >
//                         Print Invoice
//                       </Button>
//                       <Button
//                         onClick={() => setPrintOpen(false)}
//                         variant="outline"
//                         className="flex-1 border-gray-300 print:hidden"
//                       >
//                         Close
//                       </Button>
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </DialogContent>
//           </Dialog>

//           {/* <Dialog open={printOpen} onOpenChange={setPrintOpen}>
//             <DialogContent className="bg-white border-0 max-h-screen overflow-y-auto">
//               <DialogHeader className="sr-only">
//                 <DialogTitle>Print Invoice</DialogTitle>
//               </DialogHeader>
//               {selectedInvoice && (
//                 <div className="p-4 md:p-8 bg-white text-black">
//                   <div className="mb-6 md:mb-8 pb-4 md:pb-6 border-b-2 border-gray-300">
//                     <div className="flex justify-between items-start">
//                       <div>
//                         <h1 className="text-3xl md:text-4xl font-bold text-black">INVOICE</h1>
//                         <p className="text-gray-600 mt-2 text-sm md:text-base">Professional Invoice Billing</p>
//                       </div>
//                       <div className="text-right">
//                         <div className="border-2 border-blue-600 rounded-lg p-3 text-center">
//                           <p className="text-lg font-bold text-blue-600">{storeProfile?.storeName || 'Store Name'}</p>
//                           <p className="text-sm text-blue-600">{storeProfile?.phone || '0300-0000000'}</p>
//                         </div>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-6 md:mb-8">
//                     <div>
//                       <h3 className="font-bold text-base md:text-lg mb-2 text-black">Invoice Details</h3>
//                       <p className="text-xs md:text-sm text-gray-700"><span className="font-semibold">Invoice #:</span> {selectedInvoice.invoiceNumber}</p>
//                       <p className="text-xs md:text-sm text-gray-700"><span className="font-semibold">Date:</span> {selectedInvoice.createdAt ? new Date(selectedInvoice.createdAt).toLocaleDateString() : 'N/A'}</p>
//                       <p className="text-xs md:text-sm text-gray-700"><span className="font-semibold">Time:</span> {selectedInvoice.createdAt ? new Date(selectedInvoice.createdAt).toLocaleTimeString() : 'N/A'}</p>
//                       <p className="text-xs md:text-sm text-gray-700"><span className="font-semibold">Customer:</span> {selectedInvoice.customerName || 'Walk-in Customer'}</p>
//                       <p className="text-xs md:text-sm text-gray-700"><span className="font-semibold">Status:</span> {selectedInvoice.status.toUpperCase()}</p>
//                       <p className="text-xs md:text-sm text-gray-700"><span className="font-semibold">Added By:</span> {selectedInvoice.userEmail}</p>
//                     </div>
//                     <div className="text-left md:text-right">
//                       <h3 className="font-bold text-base md:text-lg mb-2 text-black">{storeProfile?.storeName || 'Store Name'}</h3>
//                       <p className="text-xs md:text-sm text-gray-600">Premium Business Suite</p>
//                       <p className="text-xs md:text-sm text-gray-600 mt-4">Generated on {new Date().toLocaleDateString()}</p>
//                     </div>
//                   </div>

//                   <table className="w-full mb-6 md:mb-8 border-collapse text-sm md:text-base">
//                     <thead>
//                       <tr className="bg-black text-white">
//                         <th className="text-left p-2 md:p-3 font-bold">Product Name</th>
//                         <th className="text-center p-2 md:p-3 font-bold">Quantity</th>
//                         <th className="text-right p-2 md:p-3 font-bold hidden sm:table-cell">Unit Price</th>
//                         <th className="text-right p-2 md:p-3 font-bold">Total</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {selectedInvoice.items.map((item, idx) => (
//                         <tr key={idx} className="border-b border-gray-300 hover:bg-gray-50">
//                           <td className="p-2 md:p-3 text-black">{item.productName}</td>
//                           <td className="p-2 md:p-3 text-center text-black font-semibold">{item.quantity}</td>
//                           <td className="p-2 md:p-3 text-right text-black hidden sm:table-cell">PKR {item.price.toLocaleString()}</td>
//                           <td className="p-2 md:p-3 text-right text-black font-bold">PKR {item.total.toLocaleString()}</td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>

//                   <div className="flex justify-end mb-6 md:mb-8">
//                     <div className="w-full md:w-96">
//                       <div className="flex justify-between py-2 border-t-2 border-gray-300">
//                         <span className="font-semibold text-gray-700">Subtotal:</span>
//                         <span className="text-black">PKR {selectedInvoice.items.reduce((sum, item) => sum + item.total, 0).toLocaleString()}</span>
//                       </div>
//                       {(selectedInvoice.discountPercent || 0) > 0 && (
//                         <div className="flex justify-between py-2 text-red-600">
//                           <span className="font-semibold">Discount ({selectedInvoice.discountPercent}%):</span>
//                           <span>- PKR {(selectedInvoice.items.reduce((sum, item) => sum + item.total, 0) * selectedInvoice.discountPercent! / 100).toLocaleString()}</span>
//                         </div>
//                       )}
//                       <div className="flex justify-between py-3 text-base md:text-lg font-bold bg-gray-100 px-3 rounded border-b-2 border-gray-300">
//                         <span className="text-black">Total Amount:</span>
//                         <span className="text-black">PKR {selectedInvoice.totalAmount.toLocaleString()}</span>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="flex justify-center my-6 md:my-8">
//                     <div className="border-2 border-blue-600 px-6 py-4 text-center">
//                       <p className="text-lg md:text-xl font-bold text-blue-600">{storeProfile?.storeName || 'STORE NAME'}</p>
//                       <p className="text-sm md:text-base text-blue-600 mt-1">{storeProfile?.phone || '0300-1234567'}</p>
//                       <p className="text-xs text-blue-600 mt-3">★</p>
//                     </div>
//                   </div>

//                   <div className="border-t-2 border-gray-300 pt-4 md:pt-6 text-center text-xs md:text-sm text-gray-600">
//                     <p className="mb-2">Thank you for your business!</p>
//                     <p>This is a computer-generated invoice - No signature required</p>
//                     <p className="mt-4 text-xs text-gray-500">NEXUS ERP System © 2025 - Premium Business Solutions</p>
//                   </div>

//                   <div className="flex flex-col md:flex-row gap-3 mt-6 md:mt-8 no-print">
//                     <Button onClick={() => window.print()} className="flex-1 bg-black hover:bg-gray-900 text-white border-0 print:hidden">
//                       Print Invoice
//                     </Button>
//                     <Button onClick={() => setPrintOpen(false)} variant="outline" className="flex-1 border-gray-300 print:hidden">
//                       Close
//                     </Button>
//                   </div>
//                 </div>
//               )}
//             </DialogContent>
//           </Dialog> */}
//         </div>
//       </main>
//     </div>
//   );
// }

//deepseek last code not checked

// "use client";
// import React from "react";
// import { useEffect, useState } from "react";
// import { useAuthState } from "react-firebase-hooks/auth";
// import { auth } from "@/lib/firebase";
// import {
//   getProducts,
//   getInvoices,
//   createInvoice,
//   deleteInvoice,
//   getStoreProfile,
//   getCustomers,
//   Product,
//   Invoice,
//   InvoiceItem,
//   StoreProfile,
//   Customer,
//   updateProduct,
//   updateInvoice,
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
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Sidebar } from "@/components/sidebar";
// import {
//   Plus,
//   Trash2,
//   Printer,
//   Edit,
//   Save,
//   DollarSign,
//   CheckCircle,
//   Download,
//   Search,
//   ArrowUpDown,
//   X,
//   Eye,
//   ChevronDown,
//   ChevronUp,
// } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import Swal from "sweetalert2";

// export default function InvoicesPage() {
//   const [user] = useAuthState(auth);
//   const { toast } = useToast();
//   const [products, setProducts] = useState<Product[]>([]);
//   const [invoices, setInvoices] = useState<Invoice[]>([]);
//   const [customers, setCustomers] = useState<Customer[]>([]);
//   const [storeProfile, setStoreProfile] = useState<StoreProfile | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [open, setOpen] = useState(false);
//   const [editOpen, setEditOpen] = useState(false);
//   const [printOpen, setPrintOpen] = useState(false);
//   const [paymentOpen, setPaymentOpen] = useState(false);
//   const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
// const [editingInvoice, setEditingInvoice] = useState<Invoice | null>(null);
//   const [items, setItems] = useState<InvoiceItem[]>([]);
//   const [editItems, setEditItems] = useState<InvoiceItem[]>([]);
//   const [selectedProductId, setSelectedProductId] = useState("");
//   const [editSelectedProductId, setEditSelectedProductId] = useState("");
//   const [selectedQuantity, setSelectedQuantity] = useState("");
//   const [editSelectedQuantity, setEditSelectedQuantity] = useState("");
//   const [discountPercent, setDiscountPercent] = useState(0);
//   const [editDiscountPercent, setEditDiscountPercent] = useState(0);
//   const [selectedCustomerId, setSelectedCustomerId] = useState("");
//   const [editSelectedCustomerId, setEditSelectedCustomerId] = useState("");
//   const [paymentAmount, setPaymentAmount] = useState("");
//   const [paymentMethod, setPaymentMethod] = useState<"cash" | "card" | "bank">(
//     "cash"
//   );
//   const [searchTerm, setSearchTerm] = useState("");
//   const [sortField, setSortField] = useState<"date" | "total" | "status">(
//     "date"
//   );
//   const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
//   const [expandedInvoice, setExpandedInvoice] = useState<string | null>(null);

//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     const checkMobile = () => {
//       setIsMobile(window.innerWidth < 768);
//     };

//     checkMobile();
//     window.addEventListener("resize", checkMobile);

//     return () => {
//       window.removeEventListener("resize", checkMobile);
//     };
//   }, []);

//   const fetchData = async () => {
//     if (!user) return;
//     try {
//       const [productsData, invoicesData, customersData, profileData] =
//         await Promise.all([
//           getProducts(user.uid),
//           getInvoices(user.uid),
//           getCustomers(user.uid),
//           getStoreProfile(user.uid),
//         ]);
//       setProducts(productsData);
//       setInvoices(invoicesData);
//       setCustomers(customersData);
//       setStoreProfile(profileData);
//     } catch (error) {
//       console.error("Error loading invoice data:", error);
//       toast({
//         title: "Error",
//         description: "Failed to load data",
//         variant: "destructive",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, [user, toast]);

//   useEffect(() => {
//     if (!open) {
//       setItems([]);
//       setSelectedProductId("");
//       setSelectedQuantity("");
//       setDiscountPercent(0);
//       setSelectedCustomerId("");
//     }
//   }, [open]);

//   const sortedInvoices = [...invoices].sort((a, b) => {
//     let aValue: any, bValue: any;

//     switch (sortField) {
//       case "date":
//         aValue = a.createdAt ? new Date(a.createdAt).getTime() : 0;
//         bValue = b.createdAt ? new Date(b.createdAt).getTime() : 0;
//         break;
//       case "total":
//         aValue = a.totalAmount;
//         bValue = b.totalAmount;
//         break;
//       case "status":
//         aValue = a.status;
//         bValue = b.status;
//         break;
//       default:
//         aValue = a.createdAt ? new Date(a.createdAt).getTime() : 0;
//         bValue = b.createdAt ? new Date(b.createdAt).getTime() : 0;
//     }

//     if (sortDirection === "asc") {
//       return aValue > bValue ? 1 : -1;
//     } else {
//       return aValue < bValue ? 1 : -1;
//     }
//   });

//   const filteredInvoices = sortedInvoices.filter(
//     (invoice) =>
//       invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       (invoice.customerName &&
//         invoice.customerName
//           .toLowerCase()
//           .includes(searchTerm.toLowerCase())) ||
//       invoice.status.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const handleSort = (field: "date" | "total" | "status") => {
//     if (sortField === field) {
//       setSortDirection(sortDirection === "asc" ? "desc" : "asc");
//     } else {
//       setSortField(field);
//       setSortDirection("desc");
//     }
//   };

//   const exportToExcel = () => {
//     if (invoices.length === 0) {
//       toast({
//         title: "Error",
//         description: "No invoices to export",
//         variant: "destructive",
//       });
//       return;
//     }

//     try {
//       const headers = [
//         "Invoice #",
//         "Customer",
//         "Items",
//         "Total",
//         "Paid",
//         "Remaining",
//         "Discount",
//         "Status",
//         "Date & Time",
//       ];
//       const csvData = invoices.map((invoice) => {
//         const subtotal = invoice.items.reduce(
//           (sum, item) => sum + item.total,
//           0
//         );
//         const paidAmount = invoice.paidAmount || 0;
//         const remainingAmount =
//           invoice.remainingAmount || invoice.totalAmount - paidAmount;
//         const discountPercent = invoice.discountPercent || 0;

//         return [
//           invoice.invoiceNumber,
//           invoice.customerName || "Walk-in",
//           invoice.items.length,
//           `PKR ${invoice.totalAmount.toLocaleString()}`,
//           `PKR ${paidAmount.toLocaleString()}`,
//           `PKR ${remainingAmount.toLocaleString()}`,
//           `${discountPercent}%`,
//           invoice.status,
//           invoice.createdAt
//             ? new Date(invoice.createdAt).toLocaleString()
//             : "N/A",
//         ];
//       });

//       const csvContent = [headers, ...csvData]
//         .map((row) => row.map((field) => `"${field}"`).join(","))
//         .join("\n");

//       const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
//       const link = document.createElement("a");
//       const url = URL.createObjectURL(blob);

//       link.setAttribute("href", url);
//       link.setAttribute(
//         "download",
//         `invoices_${new Date().toISOString().split("T")[0]}.csv`
//       );
//       link.style.visibility = "hidden";

//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);

//       toast({
//         title: "Success",
//         description: "Invoices exported successfully",
//       });
//     } catch (error) {
//       console.error("Error exporting to Excel:", error);
//       toast({
//         title: "Error",
//         description: "Failed to export invoices",
//         variant: "destructive",
//       });
//     }
//   };

//   const exportDetailedExcel = async () => {
//     if (invoices.length === 0) {
//       toast({
//         title: "Error",
//         description: "No invoices to export",
//         variant: "destructive",
//       });
//       return;
//     }

//     const result = await Swal.fire({
//       title: "Export Options",
//       text: "Choose export format",
//       icon: "question",
//       showCancelButton: true,
//       confirmButtonText: "Detailed Export",
//       cancelButtonText: "Simple Export",
//       confirmButtonColor: "#000000",
//       cancelButtonColor: "#6b7280",
//     });

//     if (result.isConfirmed) {
//       exportDetailedFormat();
//     } else {
//       exportToExcel();
//     }
//   };

//   const exportDetailedFormat = () => {
//     try {
//       const headers = [
//         "Invoice #",
//         "Customer",
//         "Product Name",
//         "Quantity",
//         "Unit Price",
//         "Line Total",
//         "Subtotal",
//         "Discount %",
//         "Discount Amount",
//         "Total Amount",
//         "Paid Amount",
//         "Remaining Amount",
//         "Status",
//         "Date & Time",
//         "Payment Method",
//       ];

//       const csvData: string[][] = [];

//       invoices.forEach((invoice) => {
//         const subtotal = invoice.items.reduce(
//           (sum, item) => sum + item.total,
//           0
//         );
//         const paidAmount = invoice.paidAmount || 0;
//         const remainingAmount =
//           invoice.remainingAmount || invoice.totalAmount - paidAmount;
//         const discountPercent = invoice.discountPercent || 0;
//         const discountAmount = (subtotal * discountPercent) / 100;

//         if (invoice.items.length > 0) {
//           invoice.items.forEach((item, index) => {
//             csvData.push([
//               invoice.invoiceNumber,
//               invoice.customerName || "Walk-in",
//               item.productName,
//               item.quantity.toString(),
//               `PKR ${item.price.toLocaleString()}`,
//               `PKR ${item.total.toLocaleString()}`,
//               index === 0 ? `PKR ${subtotal.toLocaleString()}` : "",
//               index === 0 ? `${discountPercent}%` : "",
//               index === 0 ? `PKR ${discountAmount.toLocaleString()}` : "",
//               index === 0 ? `PKR ${invoice.totalAmount.toLocaleString()}` : "",
//               index === 0 ? `PKR ${paidAmount.toLocaleString()}` : "",
//               index === 0 ? `PKR ${remainingAmount.toLocaleString()}` : "",
//               index === 0 ? invoice.status : "",
//               index === 0
//                 ? invoice.createdAt
//                   ? new Date(invoice.createdAt).toLocaleString()
//                   : "N/A"
//                 : "",
//               index === 0 ? invoice.payments?.[0]?.method || "N/A" : "",
//             ]);
//           });
//         } else {
//           csvData.push([
//             invoice.invoiceNumber,
//             invoice.customerName || "Walk-in",
//             "No Items",
//             "0",
//             "PKR 0",
//             "PKR 0",
//             "PKR 0",
//             "0%",
//             "PKR 0",
//             `PKR ${invoice.totalAmount.toLocaleString()}`,
//             `PKR ${paidAmount.toLocaleString()}`,
//             `PKR ${remainingAmount.toLocaleString()}`,
//             invoice.status,
//             invoice.createdAt
//               ? new Date(invoice.createdAt).toLocaleString()
//               : "N/A",
//             invoice.payments?.[0]?.method || "N/A",
//           ]);
//         }
//       });

//       const csvContent = [headers, ...csvData]
//         .map((row) => row.map((field) => `"${field}"`).join(","))
//         .join("\n");

//       const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
//       const link = document.createElement("a");
//       const url = URL.createObjectURL(blob);

//       link.setAttribute("href", url);
//       link.setAttribute(
//         "download",
//         `detailed_invoices_${new Date().toISOString().split("T")[0]}.csv`
//       );
//       link.style.visibility = "hidden";

//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);

//       toast({
//         title: "Success",
//         description: "Detailed invoices exported successfully",
//       });
//     } catch (error) {
//       console.error("Error exporting detailed Excel:", error);
//       toast({
//         title: "Error",
//         description: "Failed to export detailed invoices",
//         variant: "destructive",
//       });
//     }
//   };

//   const handleAddItem = () => {
//     if (!selectedProductId) {
//       toast({
//         title: "Error",
//         description: "Please select a product",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!selectedQuantity || Number(selectedQuantity) < 1) {
//       toast({
//         title: "Error",
//         description: "Please enter a valid quantity",
//         variant: "destructive",
//       });
//       return;
//     }

//     const product = products.find((p) => p.id === selectedProductId);
//     if (!product) {
//       toast({
//         title: "Error",
//         description: "Product not found",
//         variant: "destructive",
//       });
//       return;
//     }

//     const quantity = Number(selectedQuantity);

//     if (product.quantity < quantity) {
//       toast({
//         title: "Error",
//         description: `Insufficient stock. Available: ${product.quantity}`,
//         variant: "destructive",
//       });
//       return;
//     }

//     const sellPrice = product.sellPrice || product.price || 0;
//     const newItem: InvoiceItem = {
//       productId: product.id!,
//       productName: product.name,
//       quantity: quantity,
//       price: sellPrice,
//       total: sellPrice * quantity,
//     };

//     setItems([...items, newItem]);
//     setSelectedProductId("");
//     setSelectedQuantity("");
//   };

//   const handleEditAddItem = () => {
//     if (!editSelectedProductId) {
//       toast({
//         title: "Error",
//         description: "Please select a product",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!editSelectedQuantity || Number(editSelectedQuantity) < 1) {
//       toast({
//         title: "Error",
//         description: "Please enter a valid quantity",
//         variant: "destructive",
//       });
//       return;
//     }

//     const product = products.find((p) => p.id === editSelectedProductId);
//     if (!product) {
//       toast({
//         title: "Error",
//         description: "Product not found",
//         variant: "destructive",
//       });
//       return;
//     }

//     const quantity = Number(editSelectedQuantity);

//     const existingItemIndex = editItems.findIndex(
//       (item) => item.productId === editSelectedProductId
//     );

//     if (existingItemIndex >= 0) {
//       const updatedItems = [...editItems];
//       const newQuantity = updatedItems[existingItemIndex].quantity + quantity;

//       if (product.quantity < newQuantity) {
//         toast({
//           title: "Error",
//           description: `Insufficient stock. Available: ${product.quantity}`,
//           variant: "destructive",
//         });
//         return;
//       }

//       updatedItems[existingItemIndex].quantity = newQuantity;
//       updatedItems[existingItemIndex].total =
//         updatedItems[existingItemIndex].price * newQuantity;
//       setEditItems(updatedItems);
//     } else {
//       if (product.quantity < quantity) {
//         toast({
//           title: "Error",
//           description: `Insufficient stock. Available: ${product.quantity}`,
//           variant: "destructive",
//         });
//         return;
//       }

//       const sellPrice = product.sellPrice || product.price || 0;
//       const newItem: InvoiceItem = {
//         productId: product.id!,
//         productName: product.name,
//         quantity: quantity,
//         price: sellPrice,
//         total: sellPrice * quantity,
//       };

//       setEditItems([...editItems, newItem]);
//     }

//     setEditSelectedProductId("");
//     setEditSelectedQuantity("");
//   };

//   const handleRemoveItem = (index: number) => {
//     setItems(items.filter((_, i) => i !== index));
//   };

//   const handleEditRemoveItem = (index: number) => {
//     setEditItems(editItems.filter((_, i) => i !== index));
//   };

//   const handleEditItemQuantity = (index: number, newQuantity: number) => {
//     if (newQuantity < 1) return;

//     const updatedItems = [...editItems];
//     const product = products.find(
//       (p) => p.id === updatedItems[index].productId
//     );

//     if (product && product.quantity < newQuantity) {
//       toast({
//         title: "Error",
//         description: `Insufficient stock. Available: ${product.quantity}`,
//         variant: "destructive",
//       });
//       return;
//     }

//     updatedItems[index].quantity = newQuantity;
//     updatedItems[index].total = updatedItems[index].price * newQuantity;
//     setEditItems(updatedItems);
//   };

//   const subtotal = items.reduce((sum, item) => sum + item.total, 0);
//   const discountAmount = (subtotal * discountPercent) / 100;
//   const totalAmount = subtotal - discountAmount;

//   const editSubtotal = editItems.reduce((sum, item) => sum + item.total, 0);
//   const editDiscountAmount = (editSubtotal * editDiscountPercent) / 100;
//   const editTotalAmount = editSubtotal - editDiscountAmount;

//   const restoreProductStock = async (invoiceItems: InvoiceItem[]) => {
//     if (!user) return;

//     try {
//       console.log(
//         "Restoring stock for deleted invoice items:",
//         invoiceItems
//       );

//       for (const item of invoiceItems) {
//         const product = products.find((p) => p.id === item.productId);
//         if (product) {
//           const currentQuantity = product.quantity || 0;
//           const newQuantity = currentQuantity + item.quantity;

//           console.log(
//             `Restoring stock for ${product.name}: ${currentQuantity} -> ${newQuantity}`
//           );

//           await updateProduct(user.uid, item.productId, {
//             ...product,
//             quantity: newQuantity,
//           });
//         }
//       }

//       console.log("Stock restored successfully");
//     } catch (error) {
//       console.error("Error restoring product stock:", error);
//       throw error;
//     }
//   };

//   const handleSaveDraft = async () => {
//     if (items.length === 0) {
//       toast({
//         title: "Error",
//         description: "Add at least one item",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!user) return;

//     try {
//       const invoiceNumber = `INV-${Date.now()}`;
//       const customerId =
//         selectedCustomerId === "walk-in" ? "" : selectedCustomerId;
//       const selectedCustomer = customerId
//         ? customers.find((c) => c.id === customerId)
//         : null;

//       await createInvoice(
//         {
//           invoiceNumber,
//           items,
//           totalAmount,
//           discountPercent,
//           status: "draft",
//           userId: user.uid,
//           customerId: customerId,
//           customerName: selectedCustomer?.name || "",
//           paidAmount: 0,
//           remainingAmount: totalAmount,
//           payments: [],
//         },
//         user.email || undefined
//       );

//       await fetchData();

//       setItems([]);
//       setDiscountPercent(0);
//       setSelectedCustomerId("");
//       setSelectedProductId("");
//       setSelectedQuantity("");
//       setOpen(false);

//       await Swal.fire({
//         title: "Success!",
//         text: "Invoice saved as draft successfully",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("Error creating draft invoice:", error);
//       Swal.fire({
//         title: "Error!",
//         text:
//           error instanceof Error
//             ? error.message
//             : "Failed to save draft invoice",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   const handleCreateInvoice = async () => {
//     if (items.length === 0) {
//       toast({
//         title: "Error",
//         description: "Add at least one item",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!user) return;

//     try {
//       const invoiceNumber = `INV-${Date.now()}`;
//       const customerId =
//         selectedCustomerId === "walk-in" ? "" : selectedCustomerId;
//       const selectedCustomer = customerId
//         ? customers.find((c) => c.id === customerId)
//         : null;

//       await createInvoice(
//         {
//           invoiceNumber,
//           items,
//           totalAmount,
//           discountPercent,
//           status: "paid",
//           userId: user.uid,
//           customerId: customerId,
//           customerName: selectedCustomer?.name || "",
//           paidAmount: totalAmount,
//           remainingAmount: 0,
//           payments: [
//             {
//               amount: totalAmount,
//               method: "cash",
//               date: new Date().toISOString(),
//               note: "Full payment received",
//             },
//           ],
//         },
//         user.email || undefined
//       );

//       await fetchData();

//       setItems([]);
//       setDiscountPercent(0);
//       setSelectedCustomerId("");
//       setSelectedProductId("");
//       setSelectedQuantity("");
//       setOpen(false);

//       await Swal.fire({
//         title: "Success!",
//         text: "Invoice created successfully with full payment",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("Error creating invoice:", error);
//       Swal.fire({
//         title: "Error!",
//         text:
//           error instanceof Error ? error.message : "Failed to create invoice",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   const handleMarkAsPaid = async (invoice: Invoice) => {
//     if (!user) return;

//     const result = await Swal.fire({
//       title: "Mark as Paid?",
//       text: "This will update the invoice status to paid and record full payment.",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#000000",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, mark as paid!",
//     });

//     if (!result.isConfirmed) return;

//     try {
//       const updatedInvoiceData = {
//         ...invoice,
//         status: "paid",
//         paidAmount: invoice.totalAmount,
//         remainingAmount: 0,
//         payments: [
//           ...(invoice.payments || []),
//           {
//             amount: invoice.totalAmount - (invoice.paidAmount || 0),
//             method: "cash",
//             date: new Date().toISOString(),
//             note: "Full payment received",
//           },
//         ],
//       };

//       const cleanInvoiceData = Object.fromEntries(
//         Object.entries(updatedInvoiceData).filter(
//           ([_, value]) => value !== undefined
//         )
//       );

//       await updateInvoice(user.uid, invoice.id!, cleanInvoiceData);

//       const updatedInvoices = await getInvoices(user.uid);
//       setInvoices(updatedInvoices);

//       await Swal.fire({
//         title: "Success!",
//         text: "Invoice marked as paid successfully",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("Error marking invoice as paid:", error);
//       Swal.fire({
//         title: "Error!",
//         text:
//           error instanceof Error
//             ? error.message
//             : "Failed to mark invoice as paid",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   const handleEditSubmit = async () => {
//     if (editItems.length === 0) {
//       toast({
//         title: "Error",
//         description: "Add at least one item",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!user || !editingInvoice) return;

//     try {
//       const customerId =
//         editSelectedCustomerId === "walk-in" ? "" : editSelectedCustomerId;
//       const selectedCustomer = customerId
//         ? customers.find((c) => c.id === customerId)
//         : null;

//       const updatedInvoiceData = {
//         ...editingInvoice,
//         items: editItems,
//         totalAmount: editTotalAmount,
//         discountPercent: editDiscountPercent,
//         customerId: customerId || "",
//         customerName: selectedCustomer?.name || "",
//         remainingAmount: editTotalAmount - (editingInvoice.paidAmount || 0),
//       };

//       const cleanInvoiceData = Object.fromEntries(
//         Object.entries(updatedInvoiceData).filter(
//           ([_, value]) => value !== undefined
//         )
//       );

//       await updateInvoice(user.uid, editingInvoice.id!, cleanInvoiceData);

//       const updatedInvoices = await getInvoices(user.uid);
//       setInvoices(updatedInvoices);

//       setEditOpen(false);
//       setEditingInvoice(null);
//       setEditItems([]);
//       setEditDiscountPercent(0);
//       setEditSelectedCustomerId("");
//       setEditSelectedProductId("");
//       setEditSelectedQuantity("");

//       await Swal.fire({
//         title: "Success!",
//         text: "Invoice updated successfully",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("Error updating invoice:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to update invoice",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   const handlePayment = async () => {
//     if (!selectedInvoice || !paymentAmount || Number(paymentAmount) <= 0) {
//       toast({
//         title: "Error",
//         description: "Please enter a valid payment amount",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!user) return;

//     const paymentValue = Number(paymentAmount);
//     const currentPaid = selectedInvoice.paidAmount || 0;
//     const remainingAmount =
//       selectedInvoice.remainingAmount ||
//       selectedInvoice.totalAmount - currentPaid;

//     if (paymentValue > remainingAmount) {
//       toast({
//         title: "Error",
//         description: `Payment amount cannot exceed remaining amount. Remaining: PKR ${remainingAmount.toLocaleString()}`,
//         variant: "destructive",
//       });
//       return;
//     }

//     try {
//       const newPaidAmount = currentPaid + paymentValue;
//       const newRemainingAmount = selectedInvoice.totalAmount - newPaidAmount;

//       const newPayment = {
//         amount: paymentValue,
//         method: paymentMethod,
//         date: new Date().toISOString(),
//         note: `Payment via ${paymentMethod}`,
//       };

//       const updatedPayments = [...(selectedInvoice.payments || []), newPayment];

//       let newStatus = selectedInvoice.status;
//       if (newRemainingAmount <= 0) {
//         newStatus = "paid";
//       } else if (newPaidAmount > 0) {
//         newStatus = "partial";
//       }

//       const updatedInvoiceData = {
//         ...selectedInvoice,
//         paidAmount: newPaidAmount,
//         remainingAmount: newRemainingAmount,
//         status: newStatus,
//         payments: updatedPayments,
//       };

//       const cleanInvoiceData = Object.fromEntries(
//         Object.entries(updatedInvoiceData).filter(
//           ([_, value]) => value !== undefined
//         )
//       );

//       await updateInvoice(user.uid, selectedInvoice.id!, cleanInvoiceData);

//       const updatedInvoices = await getInvoices(user.uid);
//       setInvoices(updatedInvoices);
//       setPaymentOpen(false);
//       setPaymentAmount("");
//       setPaymentMethod("cash");

//       await Swal.fire({
//         title: "Success!",
//         text: `Payment of PKR ${paymentValue.toLocaleString()} recorded successfully`,
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("Error recording payment:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to record payment",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   const handleEdit = (invoice: Invoice) => {
//     setEditingInvoice(invoice);
//     setEditItems([...invoice.items]);
//     setEditDiscountPercent(invoice.discountPercent || 0);
//     setEditSelectedCustomerId(invoice.customerId || "walk-in");
//     setEditOpen(true);
//   };

//   const handleDelete = async (invoiceId: string) => {
//     if (!user) return;

//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "This will delete the invoice and restore product stock.",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#000000",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, delete it!",
//     });

//     if (!result.isConfirmed) return;

//     try {
//       const invoiceToDelete = invoices.find((inv) => inv.id === invoiceId);
//       if (invoiceToDelete) {
//         await restoreProductStock(invoiceToDelete.items);
//       }

//       await deleteInvoice(user.uid, invoiceId);

//       await fetchData();

//       await Swal.fire({
//         title: "Deleted!",
//         text: "Invoice has been deleted and stock restored.",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("Error deleting invoice:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to delete invoice",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };

//   const openPaymentDialog = (invoice: Invoice) => {
//     setSelectedInvoice(invoice);
//     setPaymentAmount("");
//     setPaymentMethod("cash");
//     setPaymentOpen(true);
//   };

//   const toggleInvoiceDetails = (invoiceId: string) => {
//     if (expandedInvoice === invoiceId) {
//       setExpandedInvoice(null);
//     } else {
//       setExpandedInvoice(invoiceId);
//     }
//   };

//   const getMobileModalClass = () => {
//     return isMobile
//       ? "fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-h-[90vh] overflow-y-auto rounded-xl shadow-lg w-[95vw]"
//       : "";
//   };

//   return (
//     <div className="flex min-h-screen bg-gray-50">
//       <Sidebar />
//       <main className="flex-1 lg:ml-64 md:ml-64 md:pt-0 overflow-auto pt-16 lg:pt-0">
//         <div className="p-4 lg:p-6 max-w-7xl mx-auto w-full">
//           <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
//             <div className="w-full lg:w-auto">
//               <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
//                 Invoice Management
//               </h1>
//               <p className="text-gray-600 text-sm lg:text-base">
//                 Create and manage customer invoices
//               </p>
//             </div>
//             <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
//               <Button
//                 onClick={exportDetailedExcel}
//                 variant="outline"
//                 className="bg-white hover:bg-gray-50 text-gray-700 border-gray-300 w-full sm:w-auto justify-center"
//                 size="sm"
//               >
//                 <Download className="w-4 h-4 mr-2" />
//                 Export Excel
//               </Button>
//               <Dialog open={open} onOpenChange={setOpen}>
//                 <DialogTrigger asChild>
//                   <Button
//                     className="bg-gray-900 hover:bg-gray-800 text-white w-full sm:w-auto justify-center"
//                     size="sm"
//                   >
//                     <Plus className="w-4 h-4 mr-2" />
//                     New Invoice
//                   </Button>
//                 </DialogTrigger>
//                 <DialogContent
//                   className={`bg-white border-gray-300 text-black w-full md:max-w-2xl ${getMobileModalClass()}`}
//                 >
//                   <DialogHeader className="border-b border-gray-200 pb-4">
//                     <DialogTitle className="text-xl text-black">
//                       Create New Invoice
//                     </DialogTitle>
//                   </DialogHeader>
//                   <div className="space-y-4 mt-4">
//                     <div className="space-y-2">
//                       <label className="text-sm text-gray-700 mb-2 block">
//                         Select Customer (Optional)
//                       </label>
//                       <Select
//                         value={selectedCustomerId}
//                         onValueChange={setSelectedCustomerId}
//                       >
//                         <SelectTrigger className="bg-white border-gray-300 text-black">
//                           <SelectValue placeholder="Choose a customer" />
//                         </SelectTrigger>
//                         <SelectContent className="bg-white border-gray-300">
//                           <SelectItem value="walk-in" className="text-black">
//                             Walk-in Customer
//                           </SelectItem>
//                           {customers.length === 0 ? (
//                             <SelectItem value="no-customers" disabled>
//                               No customers available
//                             </SelectItem>
//                           ) : (
//                             customers.map((customer) => (
//                               <SelectItem
//                                 key={customer.id}
//                                 value={customer.id!}
//                                 className="text-black"
//                               >
//                                 {customer.name}{" "}
//                                 {customer.phone ? `(${customer.phone})` : ""}
//                               </SelectItem>
//                             ))
//                           )}
//                         </SelectContent>
//                       </Select>
//                     </div>

//                     <div className="space-y-2">
//                       <label className="text-sm text-gray-700 mb-2 block">
//                         Select Product
//                       </label>
//                       <Select
//                         value={selectedProductId}
//                         onValueChange={setSelectedProductId}
//                       >
//                         <SelectTrigger className="bg-white border-gray-300 text-black">
//                           <SelectValue placeholder="Choose a product" />
//                         </SelectTrigger>
//                         <SelectContent className="bg-white border-gray-300">
//                           {products.length === 0 ? (
//                             <SelectItem value="no-products" disabled>
//                               No products available
//                             </SelectItem>
//                           ) : (
//                             products
//                               .filter((p) => p.quantity > 0)
//                               .map((product) => (
//                                 <SelectItem
//                                   key={product.id}
//                                   value={product.id!}
//                                   className="text-black"
//                                 >
//                                   {product.name} (Stock: {product.quantity})
//                                 </SelectItem>
//                               ))
//                           )}
//                         </SelectContent>
//                       </Select>
//                     </div>

//                     <div className="flex flex-col sm:flex-row gap-2">
//                       <Input
//                         type="number"
//                         placeholder="Enter quantity"
//                         value={selectedQuantity}
//                         onChange={(e) => setSelectedQuantity(e.target.value)}
//                         className="bg-white border-gray-300 text-black flex-1"
//                         min="1"
//                       />
//                       <Button
//                         onClick={handleAddItem}
//                         className="bg-black hover:bg-gray-800 text-white sm:w-auto justify-center"
//                       >
//                         Add Item
//                       </Button>
//                     </div>

//                     {items.length > 0 && (
//                       <>
//                         <div className="border border-gray-200 rounded-lg overflow-hidden">
//                           <div className="overflow-x-auto">
//                             <Table>
//                               <TableHeader className="bg-gray-100">
//                                 <TableRow>
//                                   <TableHead className="text-black font-medium text-xs">
//                                     Product
//                                   </TableHead>
//                                   <TableHead className="text-black font-medium text-xs w-20">
//                                     Qty
//                                   </TableHead>
//                                   <TableHead className="text-black font-medium text-xs hidden xs:table-cell">
//                                     Price
//                                   </TableHead>
//                                   <TableHead className="text-black font-medium text-xs">
//                                     Total
//                                   </TableHead>
//                                   <TableHead className="text-black font-medium text-xs w-16">
//                                     Action
//                                   </TableHead>
//                                 </TableRow>
//                               </TableHeader>
//                               <TableBody>
//                                 {items.map((item, idx) => (
//                                   <TableRow
//                                     key={idx}
//                                     className="border-t border-gray-100"
//                                   >
//                                     <TableCell className="text-black text-sm py-2">
//                                       <div
//                                         className="max-w-[120px] truncate"
//                                         title={item.productName}
//                                       >
//                                         {item.productName}
//                                       </div>
//                                     </TableCell>
//                                     <TableCell className="text-black text-sm py-2">
//                                       {item.quantity}
//                                     </TableCell>
//                                     <TableCell className="text-black text-sm py-2 hidden xs:table-cell">
//                                       PKR {item.price.toLocaleString()}
//                                     </TableCell>
//                                     <TableCell className="text-black font-semibold text-sm py-2">
//                                       PKR {item.total.toLocaleString()}
//                                     </TableCell>
//                                     <TableCell className="py-2">
//                                       <Button
//                                         size="sm"
//                                         variant="destructive"
//                                         onClick={() => handleRemoveItem(idx)}
//                                         className="bg-red-100 hover:bg-red-200 border-0 text-red-700 h-7 w-7 p-0"
//                                       >
//                                         ×
//                                       </Button>
//                                     </TableCell>
//                                   </TableRow>
//                                 ))}
//                               </TableBody>
//                             </Table>
//                           </div>
//                         </div>

//                         <div className="space-y-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
//                           <div className="flex justify-between text-black text-sm">
//                             <span>Subtotal:</span>
//                             <span className="font-semibold">
//                               PKR {subtotal.toLocaleString()}
//                             </span>
//                           </div>
//                           <div>
//                             <label className="text-sm text-gray-700 mb-2 block">
//                               Discount (%)
//                             </label>
//                             <Input
//                               type="number"
//                               value={discountPercent}
//                               onChange={(e) =>
//                                 setDiscountPercent(
//                                   Math.max(0, Number(e.target.value))
//                                 )
//                               }
//                               className="bg-white border-gray-300 text-black"
//                               min="0"
//                               max="100"
//                             />
//                             <p className="text-xs text-gray-600 mt-1">
//                               Discount: - PKR {discountAmount.toLocaleString()}
//                             </p>
//                           </div>
//                           <div className="flex justify-between text-lg font-bold text-black pt-3 border-t border-gray-300">
//                             <span>Total:</span>
//                             <span>PKR {totalAmount.toLocaleString()}</span>
//                           </div>
//                         </div>

//                         <div className="flex flex-col sm:flex-row gap-2">
//                           <Button
//                             onClick={handleSaveDraft}
//                             className="flex-1 bg-gray-600 hover:bg-gray-700 text-white"
//                             size="sm"
//                           >
//                             Save as Draft
//                           </Button>
//                           <Button
//                             onClick={handleCreateInvoice}
//                             className="flex-1 bg-black hover:bg-gray-800 text-white"
//                             size="sm"
//                           >
//                             <Save className="w-4 h-4 mr-2" />
//                             Create Invoice
//                           </Button>
//                         </div>
//                       </>
//                     )}

//                     {items.length === 0 && (
//                       <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-lg">
//                         <p className="text-gray-500 text-sm">
//                           Add items to create invoice
//                         </p>
//                       </div>
//                     )}
//                   </div>
//                 </DialogContent>
//               </Dialog>
//             </div>
//           </div>

//           <div className="flex flex-col lg:flex-row gap-4 mb-6">
//             <div className="flex-1">
//               <div className="relative max-w-md">
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
//                 <Input
//                   placeholder="Search invoices by number, customer or status..."
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   className="pl-10 bg-white border-gray-300 text-gray-900 placeholder-gray-500"
//                 />
//               </div>
//             </div>
//             <div className="flex gap-2">
//               <Select
//                 value={sortField}
//                 onValueChange={(value: "date" | "total" | "status") =>
//                   handleSort(value)
//                 }
//               >
//                 <SelectTrigger className="bg-white border-gray-300 text-gray-900 w-40">
//                   <SelectValue placeholder="Sort by" />
//                 </SelectTrigger>
//                 <SelectContent className="bg-white border-gray-300">
//                   <SelectItem value="date" className="text-gray-900">
//                     Date
//                   </SelectItem>
//                   <SelectItem value="total" className="text-gray-900">
//                     Total Amount
//                   </SelectItem>
//                   <SelectItem value="status" className="text-gray-900">
//                     Status
//                   </SelectItem>
//                 </SelectContent>
//               </Select>
//               <Button
//                 variant="outline"
//                 onClick={() =>
//                   setSortDirection(sortDirection === "asc" ? "desc" : "asc")
//                 }
//                 className="bg-white border-gray-300 text-gray-900"
//               >
//                 <ArrowUpDown className="w-4 h-4" />
//                 {sortDirection === "asc" ? "Asc" : "Desc"}
//               </Button>
//             </div>
//           </div>

//           {loading ? (
//             <Card className="bg-white border-gray-200">
//               <CardContent className="flex justify-center items-center py-12">
//                 <div className="text-gray-600">Loading invoices...</div>
//               </CardContent>
//             </Card>
//           ) : filteredInvoices.length === 0 ? (
//             <Card className="bg-white border-gray-200">
//               <CardContent className="text-center py-12">
//                 <p className="text-gray-500 mb-4">
//                   {searchTerm
//                     ? "No invoices found matching your search"
//                     : "No invoices yet"}
//                 </p>
//                 <p className="text-gray-400 text-sm">
//                   {searchTerm
//                     ? "Try adjusting your search terms"
//                     : "Create your first invoice to get started"}
//                 </p>
//               </CardContent>
//             </Card>
//           ) : (
//             <Card className="bg-white border-gray-200 overflow-hidden">
//               <div className="overflow-x-auto">
//                 <Table>
//                   <TableHeader className="bg-gray-50 border-b border-gray-200">
//                     <TableRow>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 w-[120px]">
//                         Invoice #
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden sm:table-cell">
//                         Customer
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden xs:table-cell w-16">
//                         Items
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 w-24">
//                         Total
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden md:table-cell w-24">
//                         Paid
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden lg:table-cell w-28">
//                         Remaining
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden xl:table-cell w-20">
//                         Discount
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden md:table-cell w-24">
//                         Status
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden xl:table-cell w-40">
//                         Date
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 w-32">
//                         Actions
//                       </TableHead>
//                     </TableRow>
//                   </TableHeader>
//                   <TableBody>
//   {filteredInvoices.map((invoice) => {
//     const subtotal = invoice.items.reduce((sum, item) => sum + item.total, 0);
//     const paidAmount = invoice.paidAmount || 0;
//     const remainingAmount = invoice.remainingAmount || invoice.totalAmount - paidAmount;
//     const isExpanded = expandedInvoice === invoice.id;

//     return (
//       <React.Fragment key={invoice.id}>
//         {/* Main row */}
//         <TableRow className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
//           <TableCell className="py-3">
//             <div className="text-gray-900 font-medium text-sm">{invoice.invoiceNumber}</div>
//             {isMobile && (
//               <div className="text-xs text-gray-500 mt-1">{invoice.customerName || "Walk-in"}</div>
//             )}
//           </TableCell>
//           <TableCell className="py-3 hidden sm:table-cell">
//             <div className="text-gray-700 text-sm max-w-[120px] truncate" title={invoice.customerName || "Walk-in"}>
//               {invoice.customerName || "Walk-in"}
//             </div>
//           </TableCell>
//           <TableCell className="py-3 hidden xs:table-cell">
//             <span className="text-gray-700 text-sm bg-gray-100 px-2 py-1 rounded-full">{invoice.items.length}</span>
//           </TableCell>
//           <TableCell className="py-3">
//             <span className="text-gray-900 font-semibold text-sm">PKR {invoice.totalAmount.toLocaleString()}</span>
//           </TableCell>
//           <TableCell className="py-3 hidden md:table-cell">
//             <span className="text-green-600 font-semibold text-sm">PKR {paidAmount.toLocaleString()}</span>
//           </TableCell>
//           <TableCell className="py-3 hidden lg:table-cell">
//             <span className="text-red-600 font-semibold text-sm">PKR {remainingAmount.toLocaleString()}</span>
//           </TableCell>
//           <TableCell className="py-3 hidden xl:table-cell">
//             <span className="text-gray-700 text-sm">{invoice.discountPercent || 0}%</span>
//           </TableCell>
//           <TableCell className="py-3 hidden md:table-cell">
//             <span
//               className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
//                 invoice.status === "paid"
//                   ? "bg-green-100 text-green-800"
//                   : invoice.status === "partial"
//                   ? "bg-blue-100 text-blue-800"
//                   : invoice.status === "sent"
//                   ? "bg-yellow-100 text-yellow-800"
//                   : "bg-gray-100 text-gray-800"
//               }`}
//             >
//               {invoice.status}
//             </span>
//           </TableCell>
//           <TableCell className="py-3 hidden xl:table-cell">
//             <span className="text-gray-600 text-xs">
//               {invoice.createdAt ? new Date(invoice.createdAt).toLocaleDateString() : "N/A"}
//             </span>
//           </TableCell>
//           <TableCell className="py-3">
//             <div className="flex items-center gap-1">
//               {isMobile && (
//                 <Button
//                   size="sm"
//                   variant="ghost"
//                   onClick={() => toggleInvoiceDetails(invoice.id!)}
//                   className="h-8 w-8 p-0 text-gray-600 hover:text-gray-900 hover:bg-gray-100"
//                   title="View Details"
//                 >
//                   {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
//                 </Button>
//               )}
//               <Button
//                 size="sm"
//                 variant="ghost"
//                 onClick={() => handleEdit(invoice)}
//                 className="h-8 w-8 p-0 text-gray-600 hover:text-gray-900 hover:bg-gray-100"
//                 title="Edit"
//               >
//                 <Edit className="w-4 h-4" />
//               </Button>

//               {invoice.status !== "paid" && (
//                 <>
//                   <Button
//                     size="sm"
//                     variant="ghost"
//                     onClick={() => openPaymentDialog(invoice)}
//                     className="h-8 w-8 p-0 text-gray-600 hover:text-green-600 hover:bg-green-50"
//                     title="Add Payment"
//                   >
//                     <DollarSign className="w-4 h-4" />
//                   </Button>
//                   {invoice.remainingAmount > 0 && (
//                     <Button
//                       size="sm"
//                       variant="ghost"
//                       onClick={() => handleMarkAsPaid(invoice)}
//                       className="h-8 w-8 p-0 text-gray-600 hover:text-green-600 hover:bg-green-50"
//                       title="Mark as Paid"
//                     >
//                       <CheckCircle className="w-4 h-4" />
//                     </Button>
//                   )}
//                 </>
//               )}

//               <Button
//                 size="sm"
//                 variant="ghost"
//                 onClick={() => {
//                   setSelectedInvoice(invoice);
//                   setPrintOpen(true);
//                 }}
//                 className="h-8 w-8 p-0 text-gray-600 hover:text-blue-600 hover:bg-blue-50"
//                 title="Print"
//               >
//                 <Printer className="w-4 h-4" />
//               </Button>
//               <Button
//                 size="sm"
//                 variant="ghost"
//                 onClick={() => handleDelete(invoice.id!)}
//                 className="h-8 w-8 p-0 text-gray-600 hover:text-red-600 hover:bg-red-50"
//                 title="Delete"
//               >
//                 <Trash2 className="w-4 h-4" />
//               </Button>
//             </div>
//           </TableCell>
//         </TableRow>

//         {/* Mobile expanded details row */}
//         {isMobile && isExpanded && (
//           <TableRow className="bg-gray-50">
//             <TableCell colSpan={10} className="p-4">
//               <div className="grid grid-cols-2 gap-4 text-sm">
//                 <div className="space-y-2">
//                   <div>
//                     <p className="font-semibold text-gray-700">Items:</p>
//                     <p className="text-gray-900">{invoice.items.length}</p>
//                   </div>
//                   <div>
//                     <p className="font-semibold text-gray-700">Paid:</p>
//                     <p className="text-green-600">PKR {paidAmount.toLocaleString()}</p>
//                   </div>
//                   <div>
//                     <p className="font-semibold text-gray-700">Discount:</p>
//                     <p className="text-gray-900">{invoice.discountPercent || 0}%</p>
//                   </div>
//                 </div>
//                 <div className="space-y-2">
//                   <div>
//                     <p className="font-semibold text-gray-700">Remaining:</p>
//                     <p className="text-red-600">PKR {remainingAmount.toLocaleString()}</p>
//                   </div>
//                   <div>
//                     <p className="font-semibold text-gray-700">Status:</p>
//                     <span
//                       className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
//                         invoice.status === "paid"
//                           ? "bg-green-100 text-green-800"
//                           : invoice.status === "partial"
//                           ? "bg-blue-100 text-blue-800"
//                           : invoice.status === "sent"
//                           ? "bg-yellow-100 text-yellow-800"
//                           : "bg-gray-100 text-gray-800"
//                       }`}
//                     >
//                       {invoice.status}
//                     </span>
//                   </div>
//                   <div>
//                     <p className="font-semibold text-gray-700">Date:</p>
//                     <p className="text-gray-600 text-xs">
//                       {invoice.createdAt ? new Date(invoice.createdAt).toLocaleDateString() : "N/A"}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </TableCell>
//           </TableRow>
//         )}
//       </React.Fragment>
//     );
//   })}
// </TableBody>

//                 </Table>
//               </div>
//             </Card>
//           )}

//           <Dialog open={editOpen} onOpenChange={setEditOpen}>
//             <DialogContent
//               className={`bg-white border-gray-300 text-black w-full md:max-w-2xl ${getMobileModalClass()}`}
//             >
//               <DialogHeader className="border-b border-gray-200 pb-4">
//                 <DialogTitle className="text-xl text-black">
//                   Edit Invoice
//                 </DialogTitle>
//               </DialogHeader>
//               <div className="space-y-4 mt-4">
//                 <div className="space-y-2">
//                   <label className="text-sm text-gray-700 mb-2 block">
//                     Select Customer (Optional)
//                   </label>
//                   <Select
//                     value={editSelectedCustomerId}
//                     onValueChange={setEditSelectedCustomerId}
//                   >
//                     <SelectTrigger className="bg-white border-gray-300 text-black">
//                       <SelectValue placeholder="Choose a customer" />
//                     </SelectTrigger>
//                     <SelectContent className="bg-white border-gray-300">
//                       <SelectItem value="walk-in" className="text-black">
//                         Walk-in Customer
//                       </SelectItem>
//                       {customers.length === 0 ? (
//                         <SelectItem value="no-customers" disabled>
//                           No customers available
//                         </SelectItem>
//                       ) : (
//                         customers.map((customer) => (
//                           <SelectItem
//                             key={customer.id}
//                             value={customer.id!}
//                             className="text-black"
//                           >
//                             {customer.name}{" "}
//                             {customer.phone ? `(${customer.phone})` : ""}
//                           </SelectItem>
//                         ))
//                       )}
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 <div className="space-y-2">
//                   <label className="text-sm text-gray-700 mb-2 block">
//                     Select Product
//                   </label>
//                   <Select
//                     value={editSelectedProductId}
//                     onValueChange={setEditSelectedProductId}
//                   >
//                     <SelectTrigger className="bg-white border-gray-300 text-black">
//                       <SelectValue placeholder="Choose a product" />
//                     </SelectTrigger>
//                     <SelectContent className="bg-white border-gray-300">
//                       {products.length === 0 ? (
//                         <SelectItem value="no-products" disabled>
//                           No products available
//                         </SelectItem>
//                       ) : (
//                         products
//                           .filter((p) => p.quantity > 0)
//                           .map((product) => (
//                             <SelectItem
//                               key={product.id}
//                               value={product.id!}
//                               className="text-black"
//                             >
//                               {product.name} (Stock: {product.quantity})
//                             </SelectItem>
//                           ))
//                       )}
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 <div className="flex flex-col sm:flex-row gap-2">
//                   <Input
//                     type="number"
//                     placeholder="Enter quantity"
//                     value={editSelectedQuantity}
//                     onChange={(e) => setEditSelectedQuantity(e.target.value)}
//                     className="bg-white border-gray-300 text-black flex-1"
//                     min="1"
//                   />
//                   <Button
//                     onClick={handleEditAddItem}
//                     className="bg-black hover:bg-gray-800 text-white sm:w-auto justify-center"
//                   >
//                     Add Item
//                   </Button>
//                 </div>

//                 {editItems.length > 0 && (
//                   <>
//                     <div className="border border-gray-200 rounded-lg overflow-hidden">
//                       <div className="overflow-x-auto">
//                         <Table>
//                           <TableHeader className="bg-gray-100">
//                             <TableRow>
//                               <TableHead className="text-black font-medium text-xs">
//                                 Product
//                               </TableHead>
//                               <TableHead className="text-black font-medium text-xs w-24">
//                                 Qty
//                               </TableHead>
//                               <TableHead className="text-black font-medium text-xs hidden xs:table-cell">
//                                 Price
//                               </TableHead>
//                               <TableHead className="text-black font-medium text-xs">
//                                 Total
//                               </TableHead>
//                               <TableHead className="text-black font-medium text-xs w-16">
//                                 Action
//                               </TableHead>
//                             </TableRow>
//                           </TableHeader>
//                           <TableBody>
//                             {editItems.map((item, idx) => (
//                               <TableRow
//                                 key={idx}
//                                 className="border-t border-gray-100"
//                               >
//                                 <TableCell className="text-black text-sm py-2">
//                                   <div
//                                     className="max-w-[120px] truncate"
//                                     title={item.productName}
//                                   >
//                                     {item.productName}
//                                   </div>
//                                 </TableCell>
//                                 <TableCell className="text-black text-sm py-2">
//                                   <Input
//                                     type="number"
//                                     value={item.quantity}
//                                     onChange={(e) =>
//                                       handleEditItemQuantity(
//                                         idx,
//                                         Math.max(1, Number(e.target.value))
//                                       )
//                                     }
//                                     className="w-20 bg-white border-gray-300 text-black text-xs h-7"
//                                     min={1}
//                                   />
//                                 </TableCell>
//                                 <TableCell className="text-black text-sm py-2 hidden xs:table-cell">
//                                   PKR {item.price.toLocaleString()}
//                                 </TableCell>
//                                 <TableCell className="text-black font-semibold text-sm py-2">
//                                   PKR {item.total.toLocaleString()}
//                                 </TableCell>
//                                 <TableCell className="py-2">
//                                   <Button
//                                     size="sm"
//                                     variant="destructive"
//                                     onClick={() => handleEditRemoveItem(idx)}
//                                     className="bg-red-100 hover:bg-red-200 border-0 text-red-700 h-7 w-7 p-0"
//                                   >
//                                     ×
//                                   </Button>
//                                 </TableCell>
//                               </TableRow>
//                             ))}
//                           </TableBody>
//                         </Table>
//                       </div>
//                     </div>

//                     <div className="space-y-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
//                       <div className="flex justify-between text-black text-sm">
//                         <span>Subtotal:</span>
//                         <span className="font-semibold">
//                           PKR {editSubtotal.toLocaleString()}
//                         </span>
//                       </div>
//                       <div>
//                         <label className="text-sm text-gray-700 mb-2 block">
//                           Discount (%)
//                         </label>
//                         <Input
//                           type="number"
//                           value={editDiscountPercent}
//                           onChange={(e) =>
//                             setEditDiscountPercent(
//                               Math.max(0, Number(e.target.value))
//                             )
//                           }
//                           className="bg-white border-gray-300 text-black"
//                           min="0"
//                           max="100"
//                         />
//                         <p className="text-xs text-gray-600 mt-1">
//                           Discount: - PKR {editDiscountAmount.toLocaleString()}
//                         </p>
//                       </div>
//                       <div className="flex justify-between text-lg font-bold text-black pt-3 border-t border-gray-300">
//                         <span>Total:</span>
//                         <span>PKR {editTotalAmount.toLocaleString()}</span>
//                       </div>
//                     </div>
//                   </>
//                 )}

//                 <Button
//                   onClick={handleEditSubmit}
//                   className="w-full bg-black hover:bg-gray-800 text-white"
//                   disabled={editItems.length === 0}
//                 >
//                   Update Invoice
//                 </Button>
//               </div>
//             </DialogContent>
//           </Dialog>

//           <Dialog open={paymentOpen} onOpenChange={setPaymentOpen}>
//             <DialogContent
//               className={`bg-white border-gray-300 text-black w-full md:max-w-md ${getMobileModalClass()}`}
//             >
//               <DialogHeader className="border-b border-gray-200 pb-4">
//                 <DialogTitle className="text-xl text-black">
//                   Record Payment
//                 </DialogTitle>
//               </DialogHeader>
//               {selectedInvoice && (
//                 <div className="space-y-4 mt-4">
//                   <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-2">
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Invoice:</span>{" "}
//                       {selectedInvoice.invoiceNumber}
//                     </p>
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Customer:</span>{" "}
//                       {selectedInvoice.customerName || "Walk-in"}
//                     </p>
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Total Amount:</span> PKR{" "}
//                       {selectedInvoice.totalAmount.toLocaleString()}
//                     </p>
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Paid Amount:</span> PKR{" "}
//                       {(selectedInvoice.paidAmount || 0).toLocaleString()}
//                     </p>
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Remaining:</span> PKR{" "}
//                       {(
//                         selectedInvoice.remainingAmount ||
//                         selectedInvoice.totalAmount -
//                           (selectedInvoice.paidAmount || 0)
//                       ).toLocaleString()}
//                     </p>
//                   </div>

//                   <div>
//                     <label className="text-sm text-gray-700 mb-2 block">
//                       Payment Amount (PKR)
//                     </label>
//                     <Input
//                       type="number"
//                       placeholder="0"
//                       value={paymentAmount}
//                       onChange={(e) => setPaymentAmount(e.target.value)}
//                       className="bg-white border-gray-300 text-black"
//                       min="0"
//                       max={
//                         selectedInvoice.remainingAmount ||
//                         selectedInvoice.totalAmount -
//                           (selectedInvoice.paidAmount || 0)
//                       }
//                     />
//                     <p className="text-xs text-gray-500 mt-1">
//                       Maximum allowed: PKR{" "}
//                       {(
//                         selectedInvoice.remainingAmount ||
//                         selectedInvoice.totalAmount -
//                           (selectedInvoice.paidAmount || 0)
//                       ).toLocaleString()}
//                     </p>
//                   </div>

//                   <div>
//                     <label className="text-sm text-gray-700 mb-2 block">
//                       Payment Method
//                     </label>
//                     <Select
//                       value={paymentMethod}
//                       onValueChange={(value: "cash" | "card" | "bank") =>
//                         setPaymentMethod(value)
//                       }
//                     >
//                       <SelectTrigger className="bg-white border-gray-300 text-black">
//                         <SelectValue placeholder="Select payment method" />
//                       </SelectTrigger>
//                       <SelectContent className="bg-white border-gray-300">
//                         <SelectItem value="cash" className="text-black">
//                           Cash
//                         </SelectItem>
//                         <SelectItem value="card" className="text-black">
//                           Card
//                         </SelectItem>
//                         <SelectItem value="bank" className="text-black">
//                           Bank Transfer
//                         </SelectItem>
//                       </SelectContent>
//                     </Select>
//                   </div>

//                   <Button
//                     onClick={handlePayment}
//                     className="w-full bg-black hover:bg-gray-800 text-white"
//                   >
//                     Record Payment
//                   </Button>
//                 </div>
//               )}
//             </DialogContent>
//           </Dialog>

//           <Dialog open={printOpen} onOpenChange={setPrintOpen}>
//             <DialogContent
//               className={`bg-white border-gray-300 text-black w-full max-w-3xl p-0 ${
//                 isMobile
//                   ? "fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-h-[90vh] overflow-y-auto rounded-xl shadow-lg w-[95vw]"
//                   : ""
//               }`}
//             >
//               <DialogHeader className="sr-only">
//                 <DialogTitle>Print Invoice</DialogTitle>
//               </DialogHeader>
//               {selectedInvoice && (
//                 <div className="p-4 lg:p-8 bg-white text-black print:p-0 min-w-0 overflow-x-auto">
//                   <div className="w-full">
//                     {/* Normal screen content - hidden during print */}
//                     <div className="print:hidden">
//                       {/* Regular screen content */}
//                       <div className="mb-6 lg:mb-8 pb-4 lg:pb-6 border-b-2 border-gray-300">
//                         <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
//                           <div>
//                             <h1 className="text-2xl lg:text-3xl font-bold text-black">
//                               INVOICE
//                             </h1>
//                             <p className="text-gray-600 mt-2 text-sm lg:text-base">
//                               Professional Invoice Billing
//                             </p>
//                           </div>
//                           <div className="text-left lg:text-right">
//                             <div className="border-2 border-blue-600 rounded-lg p-3 text-center">
//                               <p className="text-base lg:text-lg font-bold text-blue-600">
//                                 {storeProfile?.storeName || "Store Name"}
//                               </p>
//                               <p className="text-sm text-blue-600">
//                                 {storeProfile?.phone || "0300-0000000"}
//                               </p>
//                             </div>
//                           </div>
//                         </div>
//                       </div>

//                       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-6 lg:mb-8">
//                         <div>
//                           <h3 className="font-bold text-base lg:text-lg mb-2 text-black">
//                             Invoice Details
//                           </h3>
//                           <p className="text-xs lg:text-sm text-gray-700">
//                             <span className="font-semibold">Invoice #:</span>{" "}
//                             {selectedInvoice.invoiceNumber}
//                           </p>
//                           <p className="text-xs lg:text-sm text-gray-700">
//                             <span className="font-semibold">Date:</span>{" "}
//                             {selectedInvoice.createdAt
//                               ? new Date(
//                                   selectedInvoice.createdAt
//                                 ).toLocaleDateString()
//                               : "N/A"}
//                           </p>
//                           <p className="text-xs lg:text-sm text-gray-700">
//                             <span className="font-semibold">Time:</span>{" "}
//                             {selectedInvoice.createdAt
//                               ? new Date(
//                                   selectedInvoice.createdAt
//                                 ).toLocaleTimeString()
//                               : "N/A"}
//                           </p>
//                           <p className="text-xs lg:text-sm text-gray-700">
//                             <span className="font-semibold">Customer:</span>{" "}
//                             {selectedInvoice.customerName || "Walk-in Customer"}
//                           </p>
//                           <p className="text-xs lg:text-sm text-gray-700">
//                             <span className="font-semibold">Status:</span>{" "}
//                             {selectedInvoice.status.toUpperCase()}
//                           </p>
//                         </div>
//                         <div className="text-left lg:text-right">
//                           <h3 className="font-bold text-base lg:text-lg mb-2 text-black">
//                             {storeProfile?.storeName || "Store Name"}
//                           </h3>
//                           <p className="text-xs lg:text-sm text-gray-600">
//                             Premium Business Suite
//                           </p>
//                           <p className="text-xs lg:text-sm text-gray-600 mt-4">
//                             Generated on {new Date().toLocaleDateString()}
//                           </p>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Print-only content - visible ONLY during printing */}
//                     <div className="hidden print:block print-only-content">
//                       {/* You can add any content here that should appear ONLY in print */}
//                       <div className="mb-6 border-b-2 border-black pb-4">
//                         <div className="flex justify-between items-center">
//                           <div>
//                             <h2 className="text-3xl font-bold">INVOICE RECEIPT</h2>
//                             <p className="text-sm">Official Document</p>
//                           </div>
//                           <div className="text-right">
//                             <p className="font-bold text-lg">{storeProfile?.storeName || "Store Name"}</p>
//                             <p className="text-sm">{storeProfile?.phone || "0300-0000000"}</p>
//                           </div>
//                         </div>
//                       </div>

//                       <div className="mb-6">
//                         <p><strong>Invoice #:</strong> {selectedInvoice.invoiceNumber}</p>
//                         <p><strong>Date:</strong> {selectedInvoice.createdAt ? new Date(selectedInvoice.createdAt).toLocaleDateString() : "N/A"}</p>
//                         <p><strong>Customer:</strong> {selectedInvoice.customerName || "Walk-in Customer"}</p>
//                       </div>
//                     </div>

//                     {/* Items table - visible both on screen and print */}
//                     <div className="overflow-x-auto">
//                       <table className="w-full mb-6 lg:mb-8 border-collapse text-sm lg:text-base min-w-full">
//                         <thead>
//                           <tr className="bg-black text-white print:bg-gray-800">
//                             <th className="text-left p-2 lg:p-3 font-bold text-sm w-auto">
//                               Product Name
//                             </th>
//                             <th className="text-center p-2 lg:p-3 font-bold text-sm w-[15%]">
//                               Quantity
//                             </th>
//                             <th className="text-right p-2 lg:p-3 font-bold text-sm hidden sm:table-cell w-[20%]">
//                               Unit Price
//                             </th>
//                             <th className="text-right p-2 lg:p-3 font-bold text-sm w-[20%]">
//                               Total
//                             </th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {selectedInvoice.items.map((item, idx) => (
//                             <tr
//                               key={idx}
//                               className="border-b border-gray-300"
//                             >
//                               <td className="p-2 lg:p-3 text-black text-sm">
//                                 {item.productName}
//                               </td>
//                               <td className="p-2 lg:p-3 text-center text-black font-semibold text-sm">
//                                 {item.quantity}
//                               </td>
//                               <td className="p-2 lg:p-3 text-right text-black hidden sm:table-cell text-sm">
//                                 PKR {item.price.toLocaleString()}
//                               </td>
//                               <td className="p-2 lg:p-3 text-right text-black font-bold text-sm">
//                                 PKR {item.total.toLocaleString()}
//                               </td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>

//                     <div className="flex justify-center mb-6 lg:mb-8">
//                       <div className="w-full sm:max-w-sm lg:w-96">
//                         <div className="flex justify-between py-2 border-t-2 border-gray-300">
//                           <span className="font-semibold text-gray-700 text-sm">
//                             Subtotal:
//                           </span>
//                           <span className="text-black text-sm">
//                             PKR{" "}
//                             {selectedInvoice.items
//                               .reduce((sum, item) => sum + item.total, 0)
//                               .toLocaleString()}
//                           </span>
//                         </div>
//                         {(selectedInvoice.discountPercent || 0) > 0 && (
//                           <div className="flex justify-between py-2 text-red-600 text-sm">
//                             <span className="font-semibold">
//                               Discount ({selectedInvoice.discountPercent}%):
//                             </span>
//                             <span>
//                               - PKR{" "}
//                               {(
//                                 (selectedInvoice.items.reduce(
//                                   (sum, item) => sum + item.total,
//                                   0
//                                 ) *
//                                   selectedInvoice.discountPercent!) /
//                                 100
//                               ).toLocaleString()}
//                             </span>
//                           </div>
//                         )}
//                         <div className="flex justify-between py-3 text-base lg:text-lg font-bold bg-gray-100 px-3 rounded border-b-2 border-gray-300">
//                           <span className="text-black">Total Amount:</span>
//                           <span className="text-black">
//                             PKR {selectedInvoice.totalAmount.toLocaleString()}
//                           </span>
//                         </div>

//                         {(selectedInvoice.paidAmount || 0) > 0 && (
//                           <>
//                             <div className="flex justify-between py-2 text-green-600 border-t border-gray-300 text-sm">
//                               <span className="font-semibold">
//                                 Paid Amount:
//                               </span>
//                               <span>
//                                 PKR{" "}
//                                 {(
//                                   selectedInvoice.paidAmount || 0
//                                 ).toLocaleString()}
//                               </span>
//                             </div>
//                             <div className="flex justify-between py-2 text-red-600 text-sm">
//                               <span className="font-semibold">
//                                 Remaining Amount:
//                               </span>
//                               <span>
//                                 PKR{" "}
//                                 {(
//                                   selectedInvoice.remainingAmount ||
//                                   selectedInvoice.totalAmount -
//                                     (selectedInvoice.paidAmount || 0)
//                                 ).toLocaleString()}
//                               </span>
//                             </div>
//                           </>
//                         )}
//                       </div>
//                     </div>

//                     <div className="border-t-2 border-gray-300 pt-4 lg:pt-6 text-center text-xs lg:text-sm text-gray-600">
//                       <p className="mb-2">Thank you for your business!</p>
//                       <p>
//                         This is a computer-generated invoice - No signature
//                         required
//                       </p>
//                     </div>

//                     <div className="flex flex-col lg:flex-row gap-3 mt-6 lg:mt-8 no-print print:hidden">
//                       <Button
//                         onClick={() => window.print()}
//                         className="flex-1 bg-black hover:bg-gray-800 text-white"
//                       >
//                         Print Invoice
//                       </Button>
//                       <Button
//                         onClick={() => setPrintOpen(false)}
//                         variant="outline"
//                         className="flex-1 border-gray-300"
//                       >
//                         Close
//                       </Button>
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </DialogContent>
//           </Dialog>
//         </div>
//       </main>
//     </div>
//   );
// }
