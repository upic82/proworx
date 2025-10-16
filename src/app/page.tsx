'use client'

import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  Users, 
  Building2, 
  FolderOpen, 
  TrendingUp, 
  TrendingDown,
  FileText,
  ShoppingCart
} from 'lucide-react'

export default function Home() {
  const statsCards = [
    {
      title: 'Total Material & Jasa',
      value: '156',
      change: '+12%',
      trend: 'up',
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Total Vendor',
      value: '48',
      change: '+5%',
      trend: 'up',
      icon: Building2,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Total Customer',
      value: '92',
      change: '-2%',
      trend: 'down',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Total Project',
      value: '24',
      change: '+8%',
      trend: 'up',
      icon: FolderOpen,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ]

  const recentProjects = [
    { id: 'PRJ001', name: 'Project A', customer: 'PT. Maju Bersama', status: 'On Progress', nilai: 'Rp 2.5M' },
    { id: 'PRJ002', name: 'Project B', customer: 'PT. Sukses Mandiri', status: 'Not Started', nilai: 'Rp 1.8M' },
    { id: 'PRJ003', name: 'Project C', customer: 'PT. Jaya Abadi', status: 'BAPP', nilai: 'Rp 3.2M' },
  ]

  const recentDKMJ = [
    { id: 'DKMJ001', project: 'Project A', tanggal: '2024-01-15', items: 12 },
    { id: 'DKMJ002', project: 'Project B', tanggal: '2024-01-14', items: 8 },
    { id: 'DKMJ003', project: 'Project C', tanggal: '2024-01-13', items: 15 },
  ]

  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-600 mt-1">Sistem Informasi Supply Chain</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsCards.map((stat, index) => {
            const Icon = stat.icon
            const TrendIcon = stat.trend === 'up' ? TrendingUp : TrendingDown
            
            return (
              <Card key={index} className="border-slate-200 hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-slate-600">
                    {stat.title}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                    <Icon className={`w-4 h-4 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                  <div className="flex items-center gap-1 mt-2">
                    <TrendIcon className={`w-4 h-4 ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`} />
                    <span className={`text-sm ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                      {stat.change}
                    </span>
                    <span className="text-sm text-slate-500">dari bulan lalu</span>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Projects */}
          <Card className="border-slate-200">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold text-slate-900">
                  Project Terbaru
                </CardTitle>
                <FileText className="w-5 h-5 text-slate-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentProjects.map((project, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-slate-900">{project.name}</span>
                        <Badge variant={
                          project.status === 'On Progress' ? 'default' :
                          project.status === 'BAPP' ? 'secondary' : 'outline'
                        }>
                          {project.status}
                        </Badge>
                      </div>
                      <div className="text-sm text-slate-600 mt-1">
                        {project.customer} • {project.nilai}
                      </div>
                    </div>
                    <div className="text-xs text-slate-500">
                      {project.id}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent DKMJ */}
          <Card className="border-slate-200">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold text-slate-900">
                  DKMJ Terbaru
                </CardTitle>
                <ShoppingCart className="w-5 h-5 text-slate-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentDKMJ.map((dkmj, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium text-slate-900">{dkmj.project}</div>
                      <div className="text-sm text-slate-600 mt-1">
                        {dkmj.tanggal} • {dkmj.items} items
                      </div>
                    </div>
                    <div className="text-xs text-slate-500">
                      {dkmj.id}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-900">
              Aksi Cepat
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <button className="p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
                <Package className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                <span className="text-sm font-medium text-slate-900">Tambah Material</span>
              </button>
              <button className="p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
                <Building2 className="w-6 h-6 text-green-600 mx-auto mb-2" />
                <span className="text-sm font-medium text-slate-900">Tambah Vendor</span>
              </button>
              <button className="p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
                <Users className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                <span className="text-sm font-medium text-slate-900">Tambah Customer</span>
              </button>
              <button className="p-4 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors">
                <FolderOpen className="w-6 h-6 text-orange-600 mx-auto mb-2" />
                <span className="text-sm font-medium text-slate-900">Buat Project</span>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}