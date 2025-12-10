// 'use client'

// import { useEffect, useState } from 'react'
// import { useAuthState } from 'react-firebase-hooks/auth'
// import { auth } from '@/lib/firebase'
// import { addCustomer, getCustomers, updateCustomer, deleteCustomer, Customer } from '@/lib/firebase-service'
// import { Button } from '@/components/ui/button'
// import { Input } from '@/components/ui/input'
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
// import { Sidebar } from '@/components/sidebar'
// import { Plus, Edit2, Trash2, Users } from 'lucide-react'
// import { useToast } from '@/hooks/use-toast'

// export default function CustomersPage() {
//   const [user] = useAuthState(auth)
//   const { toast } = useToast()
//   const [customers, setCustomers] = useState<Customer[]>([])
//   const [loading, setLoading] = useState(true)
//   const [open, setOpen] = useState(false)
//   const [editingId, setEditingId] = useState<string | null>(null)
//   const [formData, setFormData] = useState({
//     name: '',
//     phone: '',
//     location: '',
//     area: '',
//     zipCode: ''
//   })

//   useEffect(() => {
//     const fetchCustomers = async () => {
//       if (!user) return
//       try {
//         const data = await getCustomers(user.uid)
//         setCustomers(data)
//       } catch (error) {
//         console.error('[v0] Error fetching customers:', error)
//         toast({ title: 'Error', description: 'Failed to load customers', variant: 'destructive' })
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchCustomers()
//   }, [user, toast])

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     if (!user) return

//     if (!formData.name) {
//       toast({ title: 'Error', description: 'Customer name is required', variant: 'destructive' })
//       return
//     }

//     try {
//       const customerData = {
//         name: formData.name,
//         phone: formData.phone,
//         location: formData.location,
//         area: formData.area,
//         zipCode: formData.zipCode,
//         userId: user.uid
//       }

//       if (editingId) {
//         await updateCustomer(user.uid, editingId, customerData)
//         setCustomers(customers.map(c => c.id === editingId ? { ...c, ...customerData } : c))
//         toast({ title: 'Success', description: 'Customer updated' })
//       } else {
//         const newCustomer = await addCustomer(customerData)
//         setCustomers([...customers, newCustomer as Customer])
//         toast({ title: 'Success', description: 'Customer added successfully' })
//       }
      
//       resetForm()
//     } catch (error) {
//       console.error('[v0] Error saving customer:', error)
//       toast({ title: 'Error', description: 'Failed to save customer', variant: 'destructive' })
//     }
//   }

//   const resetForm = () => {
//     setFormData({ name: '', phone: '', location: '', area: '', zipCode: '' })
//     setEditingId(null)
//     setOpen(false)
//   }

//   const handleEdit = (customer: Customer) => {
//     setFormData({
//       name: customer.name,
//       phone: customer.phone || '',
//       location: customer.location || '',
//       area: customer.area || '',
//       zipCode: customer.zipCode || ''
//     })
//     setEditingId(customer.id || null)
//     setOpen(true)
//   }

//   const handleDelete = async (customerId: string) => {
//     if (!user) return
//     try {
//       await deleteCustomer(user.uid, customerId)
//       setCustomers(customers.filter(c => c.id !== customerId))
//       toast({ title: 'Success', description: 'Customer deleted' })
//     } catch (error) {
//       console.error('[v0] Error deleting customer:', error)
//       toast({ title: 'Error', description: 'Failed to delete customer', variant: 'destructive' })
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
//                 Customer Management
//               </h1>
//               <p className="text-gray-600 text-sm md:text-base">Manage your customers</p>
//             </div>
//             <Dialog open={open} onOpenChange={setOpen}>
//               <DialogTrigger asChild>
//                 <Button onClick={resetForm} className="bg-black hover:bg-gray-900 text-white border-0 w-full md:w-auto">
//                   <Plus className="w-5 h-5 mr-2" />
//                   Add Customer
//                 </Button>
//               </DialogTrigger>
//               <DialogContent className="bg-white border-gray-300 text-black w-full md:max-w-md">
//                 <DialogHeader>
//                   <DialogTitle className="text-xl text-black">{editingId ? 'Edit Customer' : 'Add New Customer'}</DialogTitle>
//                 </DialogHeader>
//                 <form onSubmit={handleSubmit} className="space-y-4">
//                   <div>
//                     <label className="text-sm text-gray-700 mb-1 block">Customer Name *</label>
//                     <Input 
//                       placeholder="e.g., Ahmad Ali" 
//                       value={formData.name} 
//                       onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                       required 
//                     />
//                   </div>
//                   <div>
//                     <label className="text-sm text-gray-700 mb-1 block">Phone Number</label>
//                     <Input 
//                       placeholder="0300-1234567" 
//                       value={formData.phone} 
//                       onChange={(e) => setFormData({ ...formData, phone: e.target.value })} 
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                     />
//                   </div>
//                   <div>
//                     <label className="text-sm text-gray-700 mb-1 block">Location</label>
//                     <Input 
//                       placeholder="e.g., Karachi" 
//                       value={formData.location} 
//                       onChange={(e) => setFormData({ ...formData, location: e.target.value })} 
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                     />
//                   </div>
//                   <div>
//                     <label className="text-sm text-gray-700 mb-1 block">Nearest Area</label>
//                     <Input 
//                       placeholder="e.g., North Nazimabad" 
//                       value={formData.area} 
//                       onChange={(e) => setFormData({ ...formData, area: e.target.value })} 
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                     />
//                   </div>
//                   <div>
//                     <label className="text-sm text-gray-700 mb-1 block">Zip Code</label>
//                     <Input 
//                       placeholder="e.g., 75600" 
//                       value={formData.zipCode} 
//                       onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })} 
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                     />
//                   </div>
//                   <Button type="submit" className="w-full bg-black hover:bg-gray-900 text-white border-0">
//                     {editingId ? 'Update Customer' : 'Create Customer'}
//                   </Button>
//                 </form>
//               </DialogContent>
//             </Dialog>
//           </div>

//           {loading ? (
//             <div className="flex justify-center items-center h-64">
//               <div className="text-gray-600">Loading customers...</div>
//             </div>
//           ) : customers.length === 0 ? (
//             <Card className="bg-gray-50 border-gray-200">
//               <CardContent className="pt-12 text-center">
//                 <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
//                 <p className="text-gray-600">No customers yet. Add your first customer.</p>
//               </CardContent>
//             </Card>
//           ) : (
//             <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
//               <Table>
//                 <TableHeader className="bg-gray-100 border-b border-gray-200">
//                   <TableRow>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">Name</TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden sm:table-cell">Phone</TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden md:table-cell">Location</TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden lg:table-cell">Area</TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden xl:table-cell">Zip Code</TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">Actions</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {customers.map((customer) => (
//                     <TableRow key={customer.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
//                       <TableCell className="text-black font-medium text-xs md:text-sm">{customer.name}</TableCell>
//                       <TableCell className="text-gray-600 text-xs md:text-sm hidden sm:table-cell">{customer.phone || '-'}</TableCell>
//                       <TableCell className="text-gray-600 text-xs md:text-sm hidden md:table-cell">{customer.location || '-'}</TableCell>
//                       <TableCell className="text-gray-600 text-xs md:text-sm hidden lg:table-cell">{customer.area || '-'}</TableCell>
//                       <TableCell className="text-gray-600 text-xs md:text-sm hidden xl:table-cell">{customer.zipCode || '-'}</TableCell>
//                       <TableCell>
//                         <div className="flex gap-2">
//                           <Button size="sm" variant="outline" onClick={() => handleEdit(customer)} className="border-gray-300 hover:bg-gray-100 p-1 h-8 w-8">
//                             <Edit2 className="w-4 h-4" />
//                           </Button>
//                           <Button size="sm" variant="destructive" onClick={() => handleDelete(customer.id!)} className="bg-red-50 hover:bg-red-100 border-0 text-red-600 p-1 h-8 w-8">
//                             <Trash2 className="w-4 h-4" />
//                           </Button>
//                         </div>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </div>
//           )}
//         </div>
//       </main>
//     </div>
//   )
// }






'use client'

import { useEffect, useState } from 'react'
import { useAuthState } from 'react-firebase-hooks/auth'
import { auth } from '@/lib/firebase'
import { addCustomer, getCustomers, updateCustomer, deleteCustomer, Customer } from '@/lib/firebase-service'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Sidebar } from '@/components/sidebar'
import { Plus, Edit2, Trash2, Users } from 'lucide-react'
import Swal from 'sweetalert2'

export default function CustomersPage() {
  const [user] = useAuthState(auth)
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading] = useState(true)
  const [open, setOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    area: '',
    zipCode: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1000)
    }

    checkMobile()
    window.addEventListener('resize', checkMobile)

    return () => {
      window.removeEventListener('resize', checkMobile)
    }
  }, [])

  useEffect(() => {
    const fetchCustomers = async () => {
      if (!user) return
      try {
        const data = await getCustomers(user.uid)
        setCustomers(data)
      } catch (error) {
        console.error('[v0] Error fetching customers:', error)
        showAutoCloseAlert('error', 'Failed to load customers')
      } finally {
        setLoading(false)
      }
    }

    fetchCustomers()
  }, [user])

  // SweetAlert2 function that auto-closes after 2 seconds
  const showAutoCloseAlert = async (type: 'success' | 'error' | 'info', message: string, title?: string) => {
    const config: any = {
      title: title || (type === 'success' ? 'Success!' : type === 'error' ? 'Error!' : 'Info'),
      text: message,
      icon: type,
      confirmButtonColor: '#000000',
      background: '#ffffff',
      color: '#000000',
      customClass: {
        popup: 'rounded-xl shadow-lg',
        confirmButton: 'rounded-lg px-4 py-2 font-medium',
        title: 'text-lg font-semibold',
        htmlContainer: 'text-gray-700'
      },
      buttonsStyling: false,
      showConfirmButton: false,
      timer: 2000, // Auto close after 2 seconds
      timerProgressBar: true,
    }

    return await Swal.fire(config)
  }

  // Special function for delete confirmation
  const showDeleteConfirmation = async () => {
    return await Swal.fire({
      title: 'Are you sure?',
      text: "This customer will be deleted permanently!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#000000',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel',
      background: '#ffffff',
      color: '#000000',
      customClass: {
        popup: 'rounded-xl shadow-lg',
        confirmButton: 'rounded-lg px-4 py-2 font-medium bg-black hover:bg-gray-800 text-white',
        cancelButton: 'rounded-lg px-4 py-2 font-medium border border-gray-300 hover:bg-gray-100 text-gray-700',
        title: 'text-lg font-semibold',
        htmlContainer: 'text-gray-700'
      },
      buttonsStyling: false,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (isSubmitting) return
    
    if (!user) return

    if (!formData.name.trim()) {
      showAutoCloseAlert('error', 'Customer name is required')
      return
    }

    setIsSubmitting(true)

    try {
      const customerData = {
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        location: formData.location.trim(),
        area: formData.area.trim(),
        zipCode: formData.zipCode.trim(),
        userId: user.uid
      }

      if (editingId) {
        await updateCustomer(user.uid, editingId, customerData)
        setCustomers(customers.map(c => c.id === editingId ? { ...c, ...customerData } : c))
        
        // Show success alert (auto-close in 2 seconds)
        await showAutoCloseAlert('success', 'Customer updated successfully')
        
        // Close modal immediately
        resetForm()
      } else {
        const newCustomer = await addCustomer(customerData)
        setCustomers([...customers, newCustomer as Customer])
        
        // Show success alert (auto-close in 2 seconds)
        await showAutoCloseAlert('success', 'Customer added successfully')
        
        // Close modal immediately
        resetForm()
      }
    } catch (error) {
      console.error('[v0] Error saving customer:', error)
      await showAutoCloseAlert('error', 'Failed to save customer')
      setIsSubmitting(false)
    }
  }

  const resetForm = () => {
    setFormData({ name: '', phone: '', location: '', area: '', zipCode: '' })
    setEditingId(null)
    setOpen(false)
    setIsSubmitting(false)
  }

  const handleEdit = (customer: Customer) => {
    setFormData({
      name: customer.name || '',
      phone: customer.phone || '',
      location: customer.location || '',
      area: customer.area || '',
      zipCode: customer.zipCode || ''
    })
    setEditingId(customer.id || null)
    setOpen(true)
  }

  const handleDelete = async (customerId: string) => {
    if (!user) return
    
    // Show custom delete confirmation dialog
    const result = await showDeleteConfirmation()
    
    if (!result.isConfirmed) return

    try {
      await deleteCustomer(user.uid, customerId)
      setCustomers(customers.filter(c => c.id !== customerId))
      
      // Show success alert (auto-close in 2 seconds)
      await showAutoCloseAlert('success', 'Customer deleted successfully')
    } catch (error) {
      console.error('[v0] Error deleting customer:', error)
      await showAutoCloseAlert('error', 'Failed to delete customer')
    }
  }

  // Dialog positioning
  const getMobileDialogClass = () => {
    return isMobile ? 'fixed top-20 mt-42 left-1/2 -translate-x-1/2 max-h-[80vh] overflow-y-auto rounded-xl shadow-lg w-[95vw] z-50' : ''
  }

  return (
    <div className="flex h-screen bg-white">
      <Sidebar />
      
      <main className="flex-1 md:ml-64 overflow-auto pt-16 md:pt-0 min-h-screen">
        <div className="p-4 md:p-8 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h1 className="text-2xl md:text-4xl font-bold text-black mb-2">
                Customer Management
              </h1>
              <p className="text-gray-600 text-sm md:text-base">Manage your customers</p>
            </div>
            <Dialog open={open} onOpenChange={(openState) => {
              setOpen(openState)
              if (!openState) {
                resetForm()
              }
            }}>
              <DialogTrigger asChild>
                <Button 
                  onClick={() => {
                    resetForm()
                    setOpen(true)
                  }} 
                  className="bg-black hover:bg-gray-900 text-white border-0 w-full md:w-auto"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Add Customer
                </Button>
              </DialogTrigger>
              <DialogContent className={`bg-white border-gray-300 text-black w-full md:max-w-md ${getMobileDialogClass()}`}>
                <DialogHeader>
                  <DialogTitle className="text-xl text-black">{editingId ? 'Edit Customer' : 'Add New Customer'}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-sm text-gray-700 mb-1 block">
                      Customer Name <span className="text-red-500">*</span>
                    </label>
                    <Input 
                      placeholder="e.g., Ahmad Ali" 
                      value={formData.name} 
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                      className="bg-white border-gray-300 text-black placeholder-gray-400 focus:border-black"
                      required 
                      disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-700 mb-1 block">Phone Number</label>
                    <Input 
                      placeholder="0300-1234567" 
                      value={formData.phone} 
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })} 
                      className="bg-white border-gray-300 text-black placeholder-gray-400 focus:border-black"
                      disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-700 mb-1 block">Location</label>
                    <Input 
                      placeholder="e.g., Karachi" 
                      value={formData.location} 
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })} 
                      className="bg-white border-gray-300 text-black placeholder-gray-400 focus:border-black"
                      disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-700 mb-1 block">Nearest Area</label>
                    <Input 
                      placeholder="e.g., North Nazimabad" 
                      value={formData.area} 
                      onChange={(e) => setFormData({ ...formData, area: e.target.value })} 
                      className="bg-white border-gray-300 text-black placeholder-gray-400 focus:border-black"
                      disabled={isSubmitting}
                    />
                  </div>
                  {/* <div>
                    <label className="text-sm text-gray-700 mb-1 block">Zip Code</label>
                    <Input 
                      placeholder="e.g., 75600" 
                      value={formData.zipCode} 
                      onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })} 
                      className="bg-white border-gray-300 text-black placeholder-gray-400 focus:border-black"
                      disabled={isSubmitting}
                    />
                  </div> */}
                  <div className="flex gap-2 pt-2">
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={resetForm}
                      className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400"
                      disabled={isSubmitting}
                    >
                      Cancel
                    </Button>
                    <Button 
                      type="submit" 
                      className="flex-1 bg-black hover:bg-gray-900 text-white border-0"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <span className="flex items-center justify-center">
                          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          {editingId ? 'Updating...' : 'Creating...'}
                        </span>
                      ) : (
                        editingId ? 'Update Customer' : 'Create Customer'
                      )}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="text-gray-600">Loading customers...</div>
            </div>
          ) : customers.length === 0 ? (
            <Card className="bg-gray-50 border-gray-200">
              <CardContent className="pt-12 text-center">
                <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-4">No customers yet. Add your first customer.</p>
                <Button 
                  onClick={() => setOpen(true)} 
                  className="bg-black hover:bg-gray-900 text-white border-0"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Customer
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
              <Table>
                <TableHeader className="bg-gray-100 border-b border-gray-200">
                  <TableRow>
                    <TableHead className="text-black font-semibold text-xs md:text-sm py-3">Name</TableHead>
                    <TableHead className="text-black font-semibold text-xs md:text-sm py-3 hidden sm:table-cell">Phone</TableHead>
                    <TableHead className="text-black font-semibold text-xs md:text-sm py-3 hidden md:table-cell">Location</TableHead>
                    <TableHead className="text-black font-semibold text-xs md:text-sm py-3 hidden lg:table-cell">Area</TableHead>
                    <TableHead className="text-black font-semibold text-xs md:text-sm py-3 hidden xl:table-cell">Zip Code</TableHead>
                    <TableHead className="text-black font-semibold text-xs md:text-sm py-3">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customers.map((customer) => (
                    <TableRow key={customer.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                      <TableCell className="py-3">
                        <div className="font-medium text-gray-900 text-sm">{customer.name}</div>
                        {isMobile && customer.phone && (
                          <div className="text-xs text-gray-600 mt-1">{customer.phone}</div>
                        )}
                        {isMobile && (customer.location || customer.area) && (
                          <div className="text-xs text-gray-500 mt-1 truncate max-w-[200px]">
                            {customer.location} {customer.area ? `, ${customer.area}` : ''}
                          </div>
                        )}
                      </TableCell>
                      <TableCell className="text-gray-600 text-sm hidden sm:table-cell py-3">{customer.phone || '-'}</TableCell>
                      <TableCell className="text-gray-600 text-sm hidden md:table-cell py-3">{customer.location || '-'}</TableCell>
                      <TableCell className="text-gray-600 text-sm hidden lg:table-cell py-3">{customer.area || '-'}</TableCell>
                      <TableCell className="text-gray-600 text-sm hidden xl:table-cell py-3">{customer.zipCode || '-'}</TableCell>
                      <TableCell className="py-3">
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            onClick={() => handleEdit(customer)} 
                            className="border-gray-300 hover:bg-gray-100 p-1 h-8 w-8"
                            title="Edit Customer"
                          >
                            <Edit2 className="w-4 h-4 text-gray-600" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="destructive" 
                            onClick={() => handleDelete(customer.id!)} 
                            className="bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 p-1 h-8 w-8"
                            title="Delete Customer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}