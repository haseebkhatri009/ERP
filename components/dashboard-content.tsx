// 'use client'

// import { useEffect, useState } from 'react'
// import { useAuthState } from 'react-firebase-hooks/auth'
// import { auth } from '@/lib/firebase'
// import { getProducts, getInvoices, getCustomers, getStoreProfile, Product, Invoice, StoreProfile, Customer } from '@/lib/firebase-service'
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
// import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts'

// export function DashboardContent() {
//   const [user] = useAuthState(auth)
//   const [products, setProducts] = useState<Product[]>([])
//   const [invoices, setInvoices] = useState<Invoice[]>([])
//   const [customers, setCustomers] = useState<Customer[]>([])
//   const [storeProfile, setStoreProfile] = useState<StoreProfile | null>(null)
//   const [loading, setLoading] = useState(true)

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
//         console.error('Error fetching data:', error)
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchData()
//   }, [user])

//   const getTopCustomersByAmount = () => {
//     const customerAmounts: { [key: string]: number } = {}
//     invoices.forEach(inv => {
//       const customerName = inv.customerName || 'Unknown Customer'
//       customerAmounts[customerName] = (customerAmounts[customerName] || 0) + inv.totalAmount
//     })
//     return Object.entries(customerAmounts)
//       .sort(([, a], [, b]) => b - a)
//       .slice(0, 5)
//       .map(([name, amount]) => ({ name, amount }))
//   }

//   const getTopCustomersByCount = () => {
//     const customerCounts: { [key: string]: number } = {}
//     invoices.forEach(inv => {
//       const customerName = inv.customerName || 'Unknown Customer'
//       customerCounts[customerName] = (customerCounts[customerName] || 0) + 1
//     })
//     return Object.entries(customerCounts)
//       .sort(([, a], [, b]) => b - a)
//       .slice(0, 5)
//       .map(([name, count]) => ({ name, count }))
//   }

//   const getChartData = () => {
//     const invoicesByDate: { [key: string]: number } = {}
    
//     invoices.forEach(inv => {
//       const date = inv.createdAt ? new Date(inv.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'Unknown'
//       invoicesByDate[date] = (invoicesByDate[date] || 0) + 1
//     })

//     return Object.entries(invoicesByDate).map(([date, count]) => ({
//       name: date,
//       invoices: count
//     }))
//   }

//   const totalProducts = products.length
//   const totalValue = products.reduce((sum, p) => sum + (p.price || 0) * p.quantity, 0)
//   const totalInvoices = invoices.length
//   const totalInvoiced = invoices.reduce((sum, inv) => sum + inv.totalAmount, 0)

//   const totalProfit = products.reduce((sum, p) => {
//     const sellPrice = p.sellPrice || p.price || 0
//     const buyPrice = p.buyPrice || 0
//     const profitPerUnit = sellPrice - buyPrice
//     return sum + (profitPerUnit * p.quantity)
//   }, 0)

//   const invoiceProfit = invoices.reduce((sum, inv) => {
//     let invProfit = 0
//     inv.items.forEach(item => {
//       const product = products.find(p => p.id === item.productId)
//       if (product) {
//         const buyPrice = product.buyPrice || 0
//         const profit = (item.price - buyPrice) * item.quantity
//         invProfit += profit
//       }
//     })
//     const discountPercent = inv.discountPercent || 0
//     const discountedProfit = invProfit * ((100 - discountPercent) / 100)
//     return sum + discountedProfit
//   }, 0)

//   const profitChartData = [
//     { name: 'Stock Profit', value: totalProfit, fill: '#000000' },
//     { name: 'Invoice Profit', value: invoiceProfit, fill: '#666666' }
//   ]

//   const chartData = getChartData()
//   const topByAmount = getTopCustomersByAmount()
//   const topByCount = getTopCustomersByCount()

//   if (loading) {
//     return <div className="p-4 md:p-8 text-black">Loading dashboard...</div>
//   }

//   return (
//     <div className="p-4 md:p-8 space-y-6 md:space-y-8 max-w-7xl mx-auto">
//       <div>
//         <h1 className="text-2xl md:text-3xl font-bold text-black">Dashboard</h1>
//         {storeProfile && <p className="text-gray-600 text-sm md:text-base mt-2">Welcome to {storeProfile.storeName}</p>}
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//         <Card className="bg-white border-gray-200">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Total Products</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl md:text-3xl font-bold text-black">{totalProducts}</div>
//           </CardContent>
//         </Card>

//         <Card className="bg-white border-gray-200">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Inventory Value</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl md:text-3xl font-bold text-black">PKR {totalValue.toLocaleString()}</div>
//           </CardContent>
//         </Card>

//         <Card className="bg-white border-gray-200">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Total Invoices</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl md:text-3xl font-bold text-black">{totalInvoices}</div>
//           </CardContent>
//         </Card>

//         <Card className="bg-white border-gray-200">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Total Invoiced</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl md:text-3xl font-bold text-black">PKR {totalInvoiced.toLocaleString()}</div>
//           </CardContent>
//         </Card>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//         <Card className="bg-white border-gray-200">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Stock Profit</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl md:text-3xl font-bold text-green-600">PKR {totalProfit.toLocaleString()}</div>
//             <p className="text-xs text-gray-600 mt-1">From existing inventory</p>
//           </CardContent>
//         </Card>

//         <Card className="bg-white border-gray-200">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Invoice Profit</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl md:text-3xl font-bold text-blue-600">PKR {invoiceProfit.toLocaleString()}</div>
//             <p className="text-xs text-gray-600 mt-1">After discounts applied</p>
//           </CardContent>
//         </Card>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
//         <Card className="bg-white border-gray-200">
//           <CardHeader>
//             <CardTitle className="text-lg md:text-xl text-black">Top Customers by Amount</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-3">
//               {topByAmount.length === 0 ? (
//                 <p className="text-gray-600 text-sm">No customer data yet</p>
//               ) : (
//                 topByAmount.map((customer, idx) => (
//                   <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
//                     <div>
//                       <p className="font-semibold text-black text-sm md:text-base">{idx + 1}. {customer.name}</p>
//                     </div>
//                     <p className="font-bold text-black text-sm md:text-base">PKR {customer.amount.toLocaleString()}</p>
//                   </div>
//                 ))
//               )}
//             </div>
//           </CardContent>
//         </Card>

//         <Card className="bg-white border-gray-200">
//           <CardHeader>
//             <CardTitle className="text-lg md:text-xl text-black">Most Frequent Customers</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-3">
//               {topByCount.length === 0 ? (
//                 <p className="text-gray-600 text-sm">No customer data yet</p>
//               ) : (
//                 topByCount.map((customer, idx) => (
//                   <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
//                     <div>
//                       <p className="font-semibold text-black text-sm md:text-base">{idx + 1}. {customer.name}</p>
//                     </div>
//                     <p className="font-bold text-black text-sm md:text-base">{customer.count} orders</p>
//                   </div>
//                 ))
//               )}
//             </div>
//           </CardContent>
//         </Card>
//       </div>

//       <Card className="bg-white border-gray-200">
//         <CardHeader>
//           <CardTitle className="text-lg md:text-xl text-black">Profit Distribution</CardTitle>
//         </CardHeader>
//         <CardContent className="h-64 md:h-80 flex items-center justify-center">
//           <ResponsiveContainer width="100%" height="100%">
//             <PieChart>
//               <Pie
//                 data={profitChartData}
//                 cx="50%"
//                 cy="50%"
//                 labelLine={false}
//                 label={({ name, value }) => `${name}: PKR ${value.toLocaleString()}`}
//                 outerRadius={80}
//                 fill="#8884d8"
//                 dataKey="value"
//                 animationDuration={800}
//                 animationBegin={0}
//               >
//                 {profitChartData.map((entry, index) => (
//                   <Cell key={`cell-${index}`} fill={entry.fill} />
//                 ))}
//               </Pie>
//               <Tooltip formatter={(value) => `PKR ${value.toLocaleString()}`} />
//             </PieChart>
//           </ResponsiveContainer>
//         </CardContent>
//       </Card>

//       <Card className="bg-white border-gray-200">
//         <CardHeader>
//           <CardTitle className="text-lg md:text-xl text-black">Invoices Trend</CardTitle>
//         </CardHeader>
//         <CardContent className="h-64 md:h-80">
//           <ResponsiveContainer width="100%" height="100%">
//             <LineChart data={chartData}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
//               <XAxis dataKey="name" stroke="#666" />
//               <YAxis stroke="#666" />
//               <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #ddd' }} />
//               <Line type="monotone" dataKey="invoices" stroke="#000" strokeWidth={2} />
//             </LineChart>
//           </ResponsiveContainer>
//         </CardContent>
//       </Card>
//     </div>
//   )
// }







//correct code but INVENTORY VALUE problem

// 'use client'

// import { useEffect, useState } from 'react'
// import { useAuthState } from 'react-firebase-hooks/auth'
// import { auth } from '@/lib/firebase'
// import { getProducts, getInvoices, getCustomers, getStoreProfile, Product, Invoice, StoreProfile, Customer } from '@/lib/firebase-service'
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
// import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

// export function DashboardContent() {
//   const [user] = useAuthState(auth)
//   const [products, setProducts] = useState<Product[]>([])
//   const [invoices, setInvoices] = useState<Invoice[]>([])
//   const [customers, setCustomers] = useState<Customer[]>([])
//   const [storeProfile, setStoreProfile] = useState<StoreProfile | null>(null)
//   const [loading, setLoading] = useState(true)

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
//         console.error('Error fetching data:', error)
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchData()
//   }, [user])

//   const getTopCustomersByAmount = () => {
//     const customerAmounts: { [key: string]: number } = {}
//     invoices.forEach(inv => {
//       const customerName = inv.customerName || 'Unknown Customer'
//       customerAmounts[customerName] = (customerAmounts[customerName] || 0) + inv.totalAmount
//     })
//     return Object.entries(customerAmounts)
//       .sort(([, a], [, b]) => b - a)
//       .slice(0, 5)
//       .map(([name, amount]) => ({ name, amount }))
//   }

//   const getTopCustomersByCount = () => {
//     const customerCounts: { [key: string]: number } = {}
//     invoices.forEach(inv => {
//       const customerName = inv.customerName || 'Unknown Customer'
//       customerCounts[customerName] = (customerCounts[customerName] || 0) + 1
//     })
//     return Object.entries(customerCounts)
//       .sort(([, a], [, b]) => b - a)
//       .slice(0, 5)
//       .map(([name, count]) => ({ name, count }))
//   }

//   // --- Chart helpers with zero handling ---
//   const getChartData = () => {
//     if (invoices.length === 0) return [{ name: 'No Data', invoices: 0 }]

//     const invoicesByDate: { [key: string]: number } = {}
//     invoices.forEach(inv => {
//       const date = inv.createdAt
//         ? new Date(inv.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
//         : 'Unknown'
//       invoicesByDate[date] = (invoicesByDate[date] || 0) + 1
//     })

//     const data = Object.entries(invoicesByDate).map(([date, count]) => ({ name: date, invoices: count }))
//     if (data.length === 0) data.push({ name: 'No Data', invoices: 0 })
//     return data
//   }

//   const totalProducts = products.length
//   const totalValue = products.reduce((sum, p) => sum + (p.price || 0) * p.quantity, 0)
//   const totalInvoices = invoices.length
//   const totalInvoiced = invoices.reduce((sum, inv) => sum + inv.totalAmount, 0)

//   const totalProfit = products.reduce((sum, p) => {
//     const sellPrice = p.sellPrice || p.price || 0
//     const buyPrice = p.buyPrice || 0
//     return sum + (sellPrice - buyPrice) * p.quantity
//   }, 0)

//   const invoiceProfit = invoices.reduce((sum, inv) => {
//     let invProfit = 0
//     inv.items.forEach(item => {
//       const product = products.find(p => p.id === item.productId)
//       if (product) {
//         const buyPrice = product.buyPrice || 0
//         invProfit += (item.price - buyPrice) * item.quantity
//       }
//     })
//     const discountPercent = inv.discountPercent || 0
//     return sum + invProfit * ((100 - discountPercent) / 100)
//   }, 0)

//   const profitChartData = [
//     { name: 'Stock Profit', value: totalProfit || 1, fill: '#000000' },
//     { name: 'Invoice Profit', value: invoiceProfit || 1, fill: '#666666' }
//   ]

//   const chartData = getChartData()
//   const topByAmount = getTopCustomersByAmount()
//   const topByCount = getTopCustomersByCount()

//   if (loading) return <div className="p-4 md:p-8 text-black">Loading dashboard...</div>

//   return (
//     <div className="p-4 md:p-8 space-y-6 md:space-y-8 max-w-7xl mx-auto">
//       <div>
//         <h1 className="text-2xl md:text-3xl font-bold text-black">Dashboard</h1>
//         {storeProfile && <p className="text-gray-600 text-sm md:text-base mt-2">Welcome to {storeProfile.storeName}</p>}
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//         <Card className="bg-white border-gray-200">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Total Products</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl md:text-3xl font-bold text-black">{totalProducts}</div>
//           </CardContent>
//         </Card>

//         <Card className="bg-white border-gray-200">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Inventory Value</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl md:text-3xl font-bold text-black">PKR {totalValue.toLocaleString()}</div>
//           </CardContent>
//         </Card>

//         <Card className="bg-white border-gray-200">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Total Invoices</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl md:text-3xl font-bold text-black">{totalInvoices}</div>
//           </CardContent>
//         </Card>

//         <Card className="bg-white border-gray-200">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Total Invoiced</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl md:text-3xl font-bold text-black">PKR {totalInvoiced.toLocaleString()}</div>
//           </CardContent>
//         </Card>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//         <Card className="bg-white border-gray-200">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Stock Profit</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl md:text-3xl font-bold text-green-600">PKR {totalProfit.toLocaleString()}</div>
//             <p className="text-xs text-gray-600 mt-1">From existing inventory</p>
//           </CardContent>
//         </Card>

//         <Card className="bg-white border-gray-200">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Invoice Profit</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl md:text-3xl font-bold text-blue-600">PKR {invoiceProfit.toLocaleString()}</div>
//             <p className="text-xs text-gray-600 mt-1">After discounts applied</p>
//           </CardContent>
//         </Card>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
//         <Card className="bg-white border-gray-200">
//           <CardHeader>
//             <CardTitle className="text-lg md:text-xl text-black">Top Customers by Amount</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-3">
//               {topByAmount.length === 0 ? (
//                 <p className="text-gray-600 text-sm">No customer data yet</p>
//               ) : (
//                 topByAmount.map((customer, idx) => (
//                   <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
//                     <div>
//                       <p className="font-semibold text-black text-sm md:text-base">{idx + 1}. {customer.name}</p>
//                     </div>
//                     <p className="font-bold text-black text-sm md:text-base">PKR {customer.amount.toLocaleString()}</p>
//                   </div>
//                 ))
//               )}
//             </div>
//           </CardContent>
//         </Card>

//         <Card className="bg-white border-gray-200">
//           <CardHeader>
//             <CardTitle className="text-lg md:text-xl text-black">Most Frequent Customers</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-3">
//               {topByCount.length === 0 ? (
//                 <p className="text-gray-600 text-sm">No customer data yet</p>
//               ) : (
//                 topByCount.map((customer, idx) => (
//                   <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
//                     <div>
//                       <p className="font-semibold text-black text-sm md:text-base">{idx + 1}. {customer.name}</p>
//                     </div>
//                     <p className="font-bold text-black text-sm md:text-base">{customer.count} orders</p>
//                   </div>
//                 ))
//               )}
//             </div>
//           </CardContent>
//         </Card>
//       </div>

//       <Card className="bg-white border-gray-200">
//         <CardHeader>
//           <CardTitle className="text-lg md:text-xl text-black">Profit Distribution</CardTitle>
//         </CardHeader>
//         <CardContent className="h-64 md:h-80 flex items-center justify-center">
//           <ResponsiveContainer width="100%" height="100%">
//             <PieChart>
//               <Pie
//                 data={profitChartData}
//                 cx="50%"
//                 cy="50%"
//                 labelLine={false}
//                 label={({ name, value }) => `${name}: PKR ${value.toLocaleString()}`}
//                 outerRadius={80}
//                 fill="#8884d8"
//                 dataKey="value"
//               >
//                 {profitChartData.map((entry, index) => (
//                   <Cell key={`cell-${index}`} fill={entry.fill} />
//                 ))}
//               </Pie>
//               <Tooltip formatter={(value) => `PKR ${value.toLocaleString()}`} />
//             </PieChart>
//           </ResponsiveContainer>
//         </CardContent>
//       </Card>

//       <Card className="bg-white border-gray-200">
//         <CardHeader>
//           <CardTitle className="text-lg md:text-xl text-black">Invoices Trend</CardTitle>
//         </CardHeader>
//         <CardContent className="h-64 md:h-80">
//           <ResponsiveContainer width="100%" height="100%">
//             <LineChart data={chartData}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
//               <XAxis dataKey="name" stroke="#666" />
//               <YAxis stroke="#666" />
//               <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #ddd' }} />
//               <Line type="monotone" dataKey="invoices" stroke="#000" strokeWidth={2} isAnimationActive />
//             </LineChart>
//           </ResponsiveContainer>
//         </CardContent>
//       </Card>
//     </div>
//   )
// }














// 'use client'

// import { useEffect, useState } from 'react'
// import { useAuthState } from 'react-firebase-hooks/auth'
// import { auth } from '@/lib/firebase'
// import { getProducts, getInvoices, getCustomers, getStoreProfile, Product, Invoice, StoreProfile, Customer } from '@/lib/firebase-service'
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
// import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

// export function DashboardContent() {
//   const [user] = useAuthState(auth)
//   const [products, setProducts] = useState<Product[]>([])
//   const [invoices, setInvoices] = useState<Invoice[]>([])
//   const [customers, setCustomers] = useState<Customer[]>([])
//   const [storeProfile, setStoreProfile] = useState<StoreProfile | null>(null)
//   const [loading, setLoading] = useState(true)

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
//         console.error('Error fetching data:', error)
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchData()
//   }, [user])

//   const getTopCustomersByAmount = () => {
//     const customerAmounts: { [key: string]: number } = {}
//     invoices.forEach(inv => {
//       const customerName = inv.customerName || 'Unknown Customer'
//       customerAmounts[customerName] = (customerAmounts[customerName] || 0) + inv.totalAmount
//     })
//     return Object.entries(customerAmounts)
//       .sort(([, a], [, b]) => b - a)
//       .slice(0, 5)
//       .map(([name, amount]) => ({ name, amount }))
//   }

//   const getTopCustomersByCount = () => {
//     const customerCounts: { [key: string]: number } = {}
//     invoices.forEach(inv => {
//       const customerName = inv.customerName || 'Unknown Customer'
//       customerCounts[customerName] = (customerCounts[customerName] || 0) + 1
//     })
//     return Object.entries(customerCounts)
//       .sort(([, a], [, b]) => b - a)
//       .slice(0, 5)
//       .map(([name, count]) => ({ name, count }))
//   }

//   // --- Chart helpers with zero handling ---
//   const getChartData = () => {
//     if (invoices.length === 0) return [{ name: 'No Data', invoices: 0 }]

//     const invoicesByDate: { [key: string]: number } = {}
//     invoices.forEach(inv => {
//       const date = inv.createdAt
//         ? new Date(inv.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
//         : 'Unknown'
//       invoicesByDate[date] = (invoicesByDate[date] || 0) + 1
//     })

//     const data = Object.entries(invoicesByDate).map(([date, count]) => ({ name: date, invoices: count }))
//     if (data.length === 0) data.push({ name: 'No Data', invoices: 0 })
//     return data
//   }

//   const totalProducts = products.length

//   // --- Fixed Inventory Value Calculation ---
//   const totalValue = products.reduce((sum, p) => {
//     const price = Number(p.price) || 0
//     const quantity = Number(p.quantity) || 0
//     return sum + price * quantity
//   }, 0)

//   const totalInvoices = invoices.length
//   const totalInvoiced = invoices.reduce((sum, inv) => sum + inv.totalAmount, 0)

//   const totalProfit = products.reduce((sum, p) => {
//     const sellPrice = Number(p.sellPrice) || Number(p.price) || 0
//     const buyPrice = Number(p.buyPrice) || 0
//     return sum + (sellPrice - buyPrice) * (Number(p.quantity) || 0)
//   }, 0)

//   const invoiceProfit = invoices.reduce((sum, inv) => {
//     let invProfit = 0
//     inv.items.forEach(item => {
//       const product = products.find(p => p.id === item.productId)
//       if (product) {
//         const buyPrice = Number(product.buyPrice) || 0
//         invProfit += (Number(item.price) - buyPrice) * (Number(item.quantity) || 0)
//       }
//     })
//     const discountPercent = inv.discountPercent || 0
//     return sum + invProfit * ((100 - discountPercent) / 100)
//   }, 0)

//   const profitChartData = [
//     { name: 'Stock Profit', value: totalProfit || 1, fill: '#000000' },
//     { name: 'Invoice Profit', value: invoiceProfit || 1, fill: '#666666' }
//   ]

//   const chartData = getChartData()
//   const topByAmount = getTopCustomersByAmount()
//   const topByCount = getTopCustomersByCount()

//   if (loading) return <div className="p-4 md:p-8 text-black">Loading dashboard...</div>

//   return (
//     <div className="p-4 md:p-8 space-y-6 md:space-y-8 max-w-7xl mx-auto">
//       <div>
//         <h1 className="text-2xl md:text-3xl font-bold text-black">Dashboard</h1>
//         {storeProfile && <p className="text-gray-600 text-sm md:text-base mt-2">Welcome to {storeProfile.storeName}</p>}
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//         <Card className="bg-white border-gray-200">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Total Products</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl md:text-3xl font-bold text-black">{totalProducts}</div>
//           </CardContent>
//         </Card>

//         <Card className="bg-white border-gray-200">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Inventory Value</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl md:text-3xl font-bold text-black">PKR {totalValue.toLocaleString()}</div>
//           </CardContent>
//         </Card>

//         <Card className="bg-white border-gray-200">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Total Invoices</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl md:text-3xl font-bold text-black">{totalInvoices}</div>
//           </CardContent>
//         </Card>

//         <Card className="bg-white border-gray-200">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Total Invoiced</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl md:text-3xl font-bold text-black">PKR {totalInvoiced.toLocaleString()}</div>
//           </CardContent>
//         </Card>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//         <Card className="bg-white border-gray-200">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Stock Profit</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl md:text-3xl font-bold text-green-600">PKR {totalProfit.toLocaleString()}</div>
//             <p className="text-xs text-gray-600 mt-1">From existing inventory</p>
//           </CardContent>
//         </Card>

//         <Card className="bg-white border-gray-200">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Invoice Profit</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl md:text-3xl font-bold text-blue-600">PKR {invoiceProfit.toLocaleString()}</div>
//             <p className="text-xs text-gray-600 mt-1">After discounts applied</p>
//           </CardContent>
//         </Card>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
//         <Card className="bg-white border-gray-200">
//           <CardHeader>
//             <CardTitle className="text-lg md:text-xl text-black">Top Customers by Amount</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-3">
//               {topByAmount.length === 0 ? (
//                 <p className="text-gray-600 text-sm">No customer data yet</p>
//               ) : (
//                 topByAmount.map((customer, idx) => (
//                   <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
//                     <div>
//                       <p className="font-semibold text-black text-sm md:text-base">{idx + 1}. {customer.name}</p>
//                     </div>
//                     <p className="font-bold text-black text-sm md:text-base">PKR {customer.amount.toLocaleString()}</p>
//                   </div>
//                 ))
//               )}
//             </div>
//           </CardContent>
//         </Card>

//         <Card className="bg-white border-gray-200">
//           <CardHeader>
//             <CardTitle className="text-lg md:text-xl text-black">Most Frequent Customers</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-3">
//               {topByCount.length === 0 ? (
//                 <p className="text-gray-600 text-sm">No customer data yet</p>
//               ) : (
//                 topByCount.map((customer, idx) => (
//                   <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
//                     <div>
//                       <p className="font-semibold text-black text-sm md:text-base">{idx + 1}. {customer.name}</p>
//                     </div>
//                     <p className="font-bold text-black text-sm md:text-base">{customer.count} orders</p>
//                   </div>
//                 ))
//               )}
//             </div>
//           </CardContent>
//         </Card>
//       </div>

//       <Card className="bg-white border-gray-200">
//         <CardHeader>
//           <CardTitle className="text-lg md:text-xl text-black">Profit Distribution</CardTitle>
//         </CardHeader>
//         <CardContent className="h-64 md:h-80 flex items-center justify-center">
//           <ResponsiveContainer width="100%" height="100%">
//             <PieChart>
//               <Pie
//                 data={profitChartData}
//                 cx="50%"
//                 cy="50%"
//                 labelLine={false}
//                 label={({ name, value }) => `${name}: PKR ${value.toLocaleString()}`}
//                 outerRadius={80}
//                 fill="#8884d8"
//                 dataKey="value"
//               >
//                 {profitChartData.map((entry, index) => (
//                   <Cell key={`cell-${index}`} fill={entry.fill} />
//                 ))}
//               </Pie>
//               <Tooltip formatter={(value) => `PKR ${value.toLocaleString()}`} />
//             </PieChart>
//           </ResponsiveContainer>
//         </CardContent>
//       </Card>

//       <Card className="bg-white border-gray-200">
//         <CardHeader>
//           <CardTitle className="text-lg md:text-xl text-black">Invoices Trend</CardTitle>
//         </CardHeader>
//         <CardContent className="h-64 md:h-80">
//           <ResponsiveContainer width="100%" height="100%">
//             <LineChart data={chartData}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
//               <XAxis dataKey="name" stroke="#666" />
//               <YAxis stroke="#666" />
//               <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #ddd' }} />
//               <Line type="monotone" dataKey="invoices" stroke="#000" strokeWidth={2} isAnimationActive />
//             </LineChart>
//           </ResponsiveContainer>
//         </CardContent>
//       </Card>
//     </div>
//   )
// }











//correct code without relaod on products page issue

// 'use client'

// import { useEffect, useState } from 'react'
// import { useAuthState } from 'react-firebase-hooks/auth'
// import { auth } from '@/lib/firebase'
// import { getProducts, getInvoices, getCustomers, getStoreProfile, Product, Invoice, StoreProfile, Customer } from '@/lib/firebase-service'
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
// import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

// export function DashboardContent() {
//   const [user] = useAuthState(auth)
//   const [products, setProducts] = useState<Product[]>([])
//   const [invoices, setInvoices] = useState<Invoice[]>([])
//   const [customers, setCustomers] = useState<Customer[]>([])
//   const [storeProfile, setStoreProfile] = useState<StoreProfile | null>(null)
//   const [loading, setLoading] = useState(true)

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
//         console.error('Error fetching data:', error)
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchData()
//   }, [user])

//   const getTopCustomersByAmount = () => {
//     const customerAmounts: { [key: string]: number } = {}
//     invoices.forEach(inv => {
//       const customerName = inv.customerName || 'Unknown Customer'
//       customerAmounts[customerName] = (customerAmounts[customerName] || 0) + inv.totalAmount
//     })
//     return Object.entries(customerAmounts)
//       .sort(([, a], [, b]) => b - a)
//       .slice(0, 5)
//       .map(([name, amount]) => ({ name, amount }))
//   }

//   const getTopCustomersByCount = () => {
//     const customerCounts: { [key: string]: number } = {}
//     invoices.forEach(inv => {
//       const customerName = inv.customerName || 'Unknown Customer'
//       customerCounts[customerName] = (customerCounts[customerName] || 0) + 1
//     })
//     return Object.entries(customerCounts)
//       .sort(([, a], [, b]) => b - a)
//       .slice(0, 5)
//       .map(([name, count]) => ({ name, count }))
//   }

//   // --- Chart helpers with zero handling ---
//   const getChartData = () => {
//     if (invoices.length === 0) return [{ name: 'No Data', invoices: 0 }]

//     const invoicesByDate: { [key: string]: number } = {}
//     invoices.forEach(inv => {
//       const date = inv.createdAt
//         ? new Date(inv.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
//         : 'Unknown'
//       invoicesByDate[date] = (invoicesByDate[date] || 0) + 1
//     })

//     const data = Object.entries(invoicesByDate).map(([date, count]) => ({ name: date, invoices: count }))
//     if (data.length === 0) data.push({ name: 'No Data', invoices: 0 })
//     return data
//   }

//   const totalProducts = products.length
//   const totalCustomers = customers.length

//   // --- Fixed Inventory Value Calculation ---
//   const totalValue = products.reduce((sum, p) => {
//     const price = Number(p.price) || 0
//     const quantity = Number(p.quantity) || 0
//     return sum + price * quantity
//   }, 0)

//   const totalInvoices = invoices.length
//   const totalInvoiced = invoices.reduce((sum, inv) => sum + inv.totalAmount, 0)

//   const totalProfit = products.reduce((sum, p) => {
//     const sellPrice = Number(p.sellPrice) || Number(p.price) || 0
//     const buyPrice = Number(p.buyPrice) || 0
//     return sum + (sellPrice - buyPrice) * (Number(p.quantity) || 0)
//   }, 0)

//   const invoiceProfit = invoices.reduce((sum, inv) => {
//     let invProfit = 0
//     inv.items.forEach(item => {
//       const product = products.find(p => p.id === item.productId)
//       if (product) {
//         const buyPrice = Number(product.buyPrice) || 0
//         invProfit += (Number(item.price) - buyPrice) * (Number(item.quantity) || 0)
//       }
//     })
//     const discountPercent = inv.discountPercent || 0
//     return sum + invProfit * ((100 - discountPercent) / 100)
//   }, 0)

//   const profitChartData = [
//     { name: 'Stock Profit', value: totalProfit || 1, fill: '#000000' },
//     { name: 'Invoice Profit', value: invoiceProfit || 1, fill: '#666666' }
//   ]

//   const chartData = getChartData()
//   const topByAmount = getTopCustomersByAmount()
//   const topByCount = getTopCustomersByCount()

//   // Get total buy value and total sell value from storeProfile
//   const totalBuyValue = storeProfile?.totalBuyValue || 0
//   const totalSellValue = storeProfile?.totalSellValue || 0

//   if (loading) return <div className="p-4 md:p-8 text-black">Loading dashboard...</div>

//   return (
//     <div className="p-4 md:p-8 space-y-6 md:space-y-8 max-w-7xl mx-auto">
//       <div>
//         <h1 className="text-2xl md:text-3xl font-bold text-black">Dashboard</h1>
//         {storeProfile && <p className="text-gray-600 text-sm md:text-base mt-2">Welcome to {storeProfile.storeName}</p>}
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
//         <Card className="bg-white border-gray-200">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Total Products</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl md:text-3xl font-bold text-black">{totalProducts}</div>
//           </CardContent>
//         </Card>

//         <Card className="bg-white border-gray-200">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Total Customers</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl md:text-3xl font-bold text-purple-600">{totalCustomers}</div>
//           </CardContent>
//         </Card>

//         <Card className="bg-white border-gray-200">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Total Buy Value</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl md:text-3xl font-bold text-blue-600">PKR {totalBuyValue.toLocaleString()}</div>
//             <p className="text-xs text-gray-600 mt-1">Total inventory purchase cost</p>
//           </CardContent>
//         </Card>

//         <Card className="bg-white border-gray-200">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Total Sell Value</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl md:text-3xl font-bold text-green-600">PKR {totalSellValue.toLocaleString()}</div>
//             <p className="text-xs text-gray-600 mt-1">Total inventory sales value</p>
//           </CardContent>
//         </Card>

//         <Card className="bg-white border-gray-200">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Total Invoices</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl md:text-3xl font-bold text-black">{totalInvoices}</div>
//           </CardContent>
//         </Card>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//         <Card className="bg-white border-gray-200">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Total Invoiced</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl md:text-3xl font-bold text-purple-600">PKR {totalInvoiced.toLocaleString()}</div>
//             <p className="text-xs text-gray-600 mt-1">Total sales amount</p>
//           </CardContent>
//         </Card>

//         <Card className="bg-white border-gray-200">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Stock Profit</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl md:text-3xl font-bold text-green-600">PKR {totalProfit.toLocaleString()}</div>
//             <p className="text-xs text-gray-600 mt-1">From existing inventory</p>
//           </CardContent>
//         </Card>

//         <Card className="bg-white border-gray-200">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Invoice Profit</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl md:text-3xl font-bold text-blue-600">PKR {invoiceProfit.toLocaleString()}</div>
//             <p className="text-xs text-gray-600 mt-1">After discounts applied</p>
//           </CardContent>
//         </Card>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
//         <Card className="bg-white border-gray-200">
//           <CardHeader>
//             <CardTitle className="text-lg md:text-xl text-black">Top Customers by Amount</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-3">
//               {topByAmount.length === 0 ? (
//                 <p className="text-gray-600 text-sm">No customer data yet</p>
//               ) : (
//                 topByAmount.map((customer, idx) => (
//                   <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
//                     <div>
//                       <p className="font-semibold text-black text-sm md:text-base">{idx + 1}. {customer.name}</p>
//                     </div>
//                     <p className="font-bold text-black text-sm md:text-base">PKR {customer.amount.toLocaleString()}</p>
//                   </div>
//                 ))
//               )}
//             </div>
//           </CardContent>
//         </Card>

//         <Card className="bg-white border-gray-200">
//           <CardHeader>
//             <CardTitle className="text-lg md:text-xl text-black">Most Frequent Customers</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-3">
//               {topByCount.length === 0 ? (
//                 <p className="text-gray-600 text-sm">No customer data yet</p>
//               ) : (
//                 topByCount.map((customer, idx) => (
//                   <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
//                     <div>
//                       <p className="font-semibold text-black text-sm md:text-base">{idx + 1}. {customer.name}</p>
//                     </div>
//                     <p className="font-bold text-black text-sm md:text-base">{customer.count} orders</p>
//                   </div>
//                 ))
//               )}
//             </div>
//           </CardContent>
//         </Card>
//       </div>

//       <Card className="bg-white border-gray-200">
//         <CardHeader>
//           <CardTitle className="text-lg md:text-xl text-black">Profit Distribution</CardTitle>
//         </CardHeader>
//         <CardContent className="h-64 md:h-80 flex items-center justify-center">
//           <ResponsiveContainer width="100%" height="100%">
//             <PieChart>
//               <Pie
//                 data={profitChartData}
//                 cx="50%"
//                 cy="50%"
//                 labelLine={false}
//                 label={({ name, value }) => `${name}: PKR ${value.toLocaleString()}`}
//                 outerRadius={80}
//                 fill="#8884d8"
//                 dataKey="value"
//               >
//                 {profitChartData.map((entry, index) => (
//                   <Cell key={`cell-${index}`} fill={entry.fill} />
//                 ))}
//               </Pie>
//               <Tooltip formatter={(value) => `PKR ${value.toLocaleString()}`} />
//             </PieChart>
//           </ResponsiveContainer>
//         </CardContent>
//       </Card>

//       <Card className="bg-white border-gray-200">
//         <CardHeader>
//           <CardTitle className="text-lg md:text-xl text-black">Invoices Trend</CardTitle>
//         </CardHeader>
//         <CardContent className="h-64 md:h-80">
//           <ResponsiveContainer width="100%" height="100%">
//             <LineChart data={chartData}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
//               <XAxis dataKey="name" stroke="#666" />
//               <YAxis stroke="#666" />
//               <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #ddd' }} />
//               <Line type="monotone" dataKey="invoices" stroke="#000" strokeWidth={2} isAnimationActive />
//             </LineChart>
//           </ResponsiveContainer>
//         </CardContent>
//       </Card>
//     </div>
//   )
// }












'use client'

import { useEffect, useState } from 'react'
import { useAuthState } from 'react-firebase-hooks/auth'
import { auth } from '@/lib/firebase'
import { getProducts, getInvoices, getCustomers, getStoreProfile, Product, Invoice, StoreProfile, Customer } from '@/lib/firebase-service'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

export function DashboardContent() {
  const [user] = useAuthState(auth)
  const [products, setProducts] = useState<Product[]>([])
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [customers, setCustomers] = useState<Customer[]>([])
  const [storeProfile, setStoreProfile] = useState<StoreProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date())

  const fetchData = async () => {
    if (!user) return
    try {
      console.log('[Dashboard] Fetching fresh data...')
      const [productsData, invoicesData, customersData, profileData] = await Promise.all([
        getProducts(user.uid),
        getInvoices(user.uid),
        getCustomers(user.uid),
        getStoreProfile(user.uid)
      ])
      setProducts(productsData)
      setInvoices(invoicesData)
      setCustomers(customersData)
      setStoreProfile(profileData)
      setLastUpdated(new Date())
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [user])

  // Refresh data when page becomes visible
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        console.log('[Dashboard] Page visible, refreshing data...')
        fetchData()
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [])

  // Refresh data every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      console.log('[Dashboard] Auto-refreshing data...')
      fetchData()
    }, 30000) // 30 seconds

    return () => clearInterval(interval)
  }, [])

  // Calculate real-time values from products instead of storeProfile
  const calculateRealTimeValues = () => {
    // Total Buy Value - Sum of (buyPrice * quantity) for all products
    const totalBuyValue = products.reduce((sum, product) => {
      const buyPrice = Number(product.buyPrice) || 0
      const quantity = Number(product.quantity) || 0
      return sum + (buyPrice * quantity)
    }, 0)

    // Total Sell Value - Sum of (sellPrice * quantity) for all products
    const totalSellValue = products.reduce((sum, product) => {
      const sellPrice = Number(product.sellPrice) || Number(product.price) || 0
      const quantity = Number(product.quantity) || 0
      return sum + (sellPrice * quantity)
    }, 0)

    return { totalBuyValue, totalSellValue }
  }

  const getTopCustomersByAmount = () => {
    const customerAmounts: { [key: string]: number } = {}
    invoices.forEach(inv => {
      const customerName = inv.customerName || 'Unknown Customer'
      customerAmounts[customerName] = (customerAmounts[customerName] || 0) + inv.totalAmount
    })
    return Object.entries(customerAmounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([name, amount]) => ({ name, amount }))
  }

  const getTopCustomersByCount = () => {
    const customerCounts: { [key: string]: number } = {}
    invoices.forEach(inv => {
      const customerName = inv.customerName || 'Unknown Customer'
      customerCounts[customerName] = (customerCounts[customerName] || 0) + 1
    })
    return Object.entries(customerCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([name, count]) => ({ name, count }))
  }

  // --- Chart helpers with zero handling ---
  const getChartData = () => {
    if (invoices.length === 0) return [{ name: 'No Data', invoices: 0 }]

    const invoicesByDate: { [key: string]: number } = {}
    invoices.forEach(inv => {
      const date = inv.createdAt
        ? new Date(inv.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
        : 'Unknown'
      invoicesByDate[date] = (invoicesByDate[date] || 0) + 1
    })

    const data = Object.entries(invoicesByDate).map(([date, count]) => ({ name: date, invoices: count }))
    if (data.length === 0) data.push({ name: 'No Data', invoices: 0 })
    return data
  }

  const totalProducts = products.length
  const totalCustomers = customers.length

  // --- Use real-time calculated values ---
  const { totalBuyValue, totalSellValue } = calculateRealTimeValues()

  const totalInvoices = invoices.length
  const totalInvoiced = invoices.reduce((sum, inv) => sum + inv.totalAmount, 0)

  const totalProfit = products.reduce((sum, p) => {
    const sellPrice = Number(p.sellPrice) || Number(p.price) || 0
    const buyPrice = Number(p.buyPrice) || 0
    return sum + (sellPrice - buyPrice) * (Number(p.quantity) || 0)
  }, 0)

  const invoiceProfit = invoices.reduce((sum, inv) => {
    let invProfit = 0
    inv.items.forEach(item => {
      const product = products.find(p => p.id === item.productId)
      if (product) {
        const buyPrice = Number(product.buyPrice) || 0
        invProfit += (Number(item.price) - buyPrice) * (Number(item.quantity) || 0)
      }
    })
    const discountPercent = inv.discountPercent || 0
    return sum + invProfit * ((100 - discountPercent) / 100)
  }, 0)

  const profitChartData = [
    { name: 'Stock Profit', value: totalProfit || 1, fill: '#000000' },
    { name: 'Invoice Profit', value: invoiceProfit || 1, fill: '#666666' }
  ]

  const chartData = getChartData()
  const topByAmount = getTopCustomersByAmount()
  const topByCount = getTopCustomersByCount()

  if (loading) return <div className="p-4 md:p-8 text-black">Loading dashboard...</div>

  return (
    <div className="p-4 md:p-8 space-y-6 md:space-y-8 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-black">Dashboard</h1>
        {storeProfile && <p className="text-gray-600 text-sm md:text-base mt-2">Welcome to {storeProfile.storeName}</p>}
        <p className="text-gray-500 text-xs mt-1">Last updated: {lastUpdated.toLocaleTimeString()}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="bg-white border-gray-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Total Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl md:text-3xl font-bold text-black">{totalProducts}</div>
          </CardContent>
        </Card>

        <Card className="bg-white border-gray-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Total Customers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl md:text-3xl font-bold text-purple-600">{totalCustomers}</div>
          </CardContent>
        </Card>

        <Card className="bg-white border-gray-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Total Buy Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl md:text-3xl font-bold text-blue-600">PKR {totalBuyValue.toLocaleString()}</div>
            <p className="text-xs text-gray-600 mt-1">Real-time calculation</p>
          </CardContent>
        </Card>

        <Card className="bg-white border-gray-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Total Sell Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl md:text-3xl font-bold text-green-600">PKR {totalSellValue.toLocaleString()}</div>
            <p className="text-xs text-gray-600 mt-1">Real-time calculation</p>
          </CardContent>
        </Card>

        <Card className="bg-white border-gray-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Total Invoices</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl md:text-3xl font-bold text-black">{totalInvoices}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="bg-white border-gray-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Total Invoiced</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl md:text-3xl font-bold text-purple-600">PKR {totalInvoiced.toLocaleString()}</div>
            <p className="text-xs text-gray-600 mt-1">Total sales amount</p>
          </CardContent>
        </Card>

        <Card className="bg-white border-gray-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Stock Profit</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl md:text-3xl font-bold text-green-600">PKR {totalProfit.toLocaleString()}</div>
            <p className="text-xs text-gray-600 mt-1">From existing inventory</p>
          </CardContent>
        </Card>

        <Card className="bg-white border-gray-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs md:text-sm font-medium text-gray-700">Invoice Profit</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl md:text-3xl font-bold text-blue-600">PKR {invoiceProfit.toLocaleString()}</div>
            <p className="text-xs text-gray-600 mt-1">After discounts applied</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="bg-white border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg md:text-xl text-black">Top Customers by Amount</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topByAmount.length === 0 ? (
                <p className="text-gray-600 text-sm">No customer data yet</p>
              ) : (
                topByAmount.map((customer, idx) => (
                  <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <div>
                      <p className="font-semibold text-black text-sm md:text-base">{idx + 1}. {customer.name}</p>
                    </div>
                    <p className="font-bold text-black text-sm md:text-base">PKR {customer.amount.toLocaleString()}</p>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg md:text-xl text-black">Most Frequent Customers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topByCount.length === 0 ? (
                <p className="text-gray-600 text-sm">No customer data yet</p>
              ) : (
                topByCount.map((customer, idx) => (
                  <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <div>
                      <p className="font-semibold text-black text-sm md:text-base">{idx + 1}. {customer.name}</p>
                    </div>
                    <p className="font-bold text-black text-sm md:text-base">{customer.count} orders</p>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg md:text-xl text-black">Profit Distribution</CardTitle>
        </CardHeader>
        <CardContent className="h-64 md:h-80 flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={profitChartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: PKR ${value.toLocaleString()}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {profitChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `PKR ${value.toLocaleString()}`} />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="bg-white border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg md:text-xl text-black">Invoices Trend</CardTitle>
        </CardHeader>
        <CardContent className="h-64 md:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #ddd' }} />
              <Line type="monotone" dataKey="invoices" stroke="#000" strokeWidth={2} isAnimationActive />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}