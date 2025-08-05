import React from 'react'

const AdminDashboardLayout = ({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>) => {
    
  return (
    <div className='bg-green-600 p-4'>
        <div>ダッシュボードレイアウト</div>
        {children}
    </div>
  )
}

export default AdminDashboardLayout