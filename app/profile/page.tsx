'use client'

import { useEffect, useState } from 'react'
import { useAuthState } from 'react-firebase-hooks/auth'
import { auth } from '@/lib/firebase'
import { getStoreProfile, updateStoreProfile, StoreProfile } from '@/lib/firebase-service'
import { updatePassword, reauthenticateWithCredential, EmailAuthProvider } from 'firebase/auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Sidebar } from '@/components/sidebar'
import { useToast } from '@/hooks/use-toast'
import { Save } from 'lucide-react'
import Swal from 'sweetalert2'

export default function ProfilePage() {
  const [user] = useAuthState(auth)
  const { toast } = useToast()
  const [loading, setLoading] = useState(true)
  const [profile, setProfile] = useState<StoreProfile | null>(null)
  const [formData, setFormData] = useState({
    storeName: '',
    phone: '',
  })
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })
  const [changingPassword, setChangingPassword] = useState(false)

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) return
      try {
        let existingProfile = await getStoreProfile(user.uid)
        
        if (!existingProfile) {
          existingProfile = {
            userId: user.uid,
            storeName: 'My Store',
            email: user.email || '',
            phone: ''
          }
          await updateStoreProfile(user.uid, existingProfile)
        }
        
        setProfile(existingProfile)
        setFormData({
          storeName: existingProfile.storeName,
          phone: existingProfile.phone || ''
        })
      } catch (error) {
        console.error('[v0] Error fetching profile:', error)
        toast({ title: 'Error', description: 'Failed to load profile', variant: 'destructive' })
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [user, toast])

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return

    try {
      Swal.fire({
        title: 'Saving...',
        html: 'Please wait',
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading()
        }
      })

      await updateStoreProfile(user.uid, {
        storeName: formData.storeName,
        phone: formData.phone
      })
      
      // Wait 2 seconds then close and show success
      await new Promise(resolve => setTimeout(resolve, 2000))
      Swal.close()
      
      await Swal.fire({
        title: 'Success!',
        text: 'Store profile updated successfully',
        icon: 'success',
        confirmButtonColor: '#000000'
      })
    } catch (error) {
      console.error('[v0] Error updating profile:', error)
      Swal.close()
      Swal.fire({
        title: 'Error!',
        text: 'Failed to update profile',
        icon: 'error',
        confirmButtonColor: '#000000'
      })
    }
  }

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user || !user.email) return

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast({ title: 'Error', description: 'Passwords do not match', variant: 'destructive' })
      return
    }

    if (passwordData.newPassword.length < 6) {
      toast({ title: 'Error', description: 'Password must be at least 6 characters', variant: 'destructive' })
      return
    }

    try {
      setChangingPassword(true)
      
      // Reauthenticate user
      const credential = EmailAuthProvider.credential(user.email, passwordData.currentPassword)
      await reauthenticateWithCredential(user, credential)
      
      // Update password
      await updatePassword(user, passwordData.newPassword)
      
      toast({ title: 'Success', description: 'Password changed successfully' })
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' })
    } catch (error: any) {
      console.error('[v0] Error changing password:', error)
      if (error.code === 'auth/wrong-password') {
        toast({ title: 'Error', description: 'Current password is incorrect', variant: 'destructive' })
      } else {
        toast({ title: 'Error', description: 'Failed to change password', variant: 'destructive' })
      }
    } finally {
      setChangingPassword(false)
    }
  }

  if (loading) {
    return (
      <div className="flex h-screen bg-white">
        <Sidebar />
        <main className="flex-1 md:ml-64 overflow-auto pt-16 md:pt-0 min-h-screen">
          <div className="p-4 md:p-8 flex justify-center items-center h-64 text-gray-600">Loading profile...</div>
        </main>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-white">
      <Sidebar />
      <main className="flex-1 md:ml-64 overflow-auto pt-16 md:pt-0 min-h-screen">
        <div className="p-4 md:p-8 max-w-2xl mx-auto">
          <h1 className="text-2xl md:text-4xl font-bold text-black mb-8">Store Profile</h1>

          {/* Store Information */}
          <Card className="bg-white border-gray-200 mb-6">
            <CardHeader>
              <CardTitle className="text-lg md:text-xl text-black">Store Information</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleUpdateProfile} className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Store Name</label>
                  <Input 
                    value={formData.storeName}
                    onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
                    className="bg-white border-gray-300 text-black placeholder-gray-400"
                    placeholder="Enter store name"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Phone Number</label>
                  <Input 
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-white border-gray-300 text-black placeholder-gray-400"
                    placeholder="0300-1234567"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Email</label>
                  <Input 
                    value={user?.email || ''}
                    disabled
                    className="bg-gray-100 border-gray-300 text-gray-700 cursor-not-allowed"
                  />
                  <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
                </div>

                <Button type="submit" className="w-full bg-black hover:bg-gray-900 text-white border-0 mt-6">
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Change Password */}
          <Card className="bg-white border-gray-200">
            <CardHeader>
              <CardTitle className="text-lg md:text-xl text-black">Change Password</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleChangePassword} className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Current Password</label>
                  <Input 
                    type="password"
                    value={passwordData.currentPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                    className="bg-white border-gray-300 text-black placeholder-gray-400"
                    placeholder="Enter current password"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">New Password</label>
                  <Input 
                    type="password"
                    value={passwordData.newPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                    className="bg-white border-gray-300 text-black placeholder-gray-400"
                    placeholder="Enter new password"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Confirm Password</label>
                  <Input 
                    type="password"
                    value={passwordData.confirmPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                    className="bg-white border-gray-300 text-black placeholder-gray-400"
                    placeholder="Confirm new password"
                  />
                </div>

                <Button type="submit" disabled={changingPassword} className="w-full bg-black hover:bg-gray-900 text-white border-0 mt-6">
                  {changingPassword ? 'Changing...' : 'Change Password'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
