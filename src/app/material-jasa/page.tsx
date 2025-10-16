'use client'

import { useState, useEffect } from 'react'
import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Package,
  Filter,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import { toast } from '@/hooks/use-toast'
import { MaterialSuggestion } from '@/components/material-suggestion'
import { MaterialValidation } from '@/components/material-validation'

interface MaterialJasa {
  id: string
  nama: string
  jenis: 'MATERIAL' | 'JASA'
  satuan: string
  createdAt: string
  updatedAt: string
}

export default function MaterialJasaPage() {
  const [data, setData] = useState<MaterialJasa[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterJenis, setFilterJenis] = useState<string>('all')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<MaterialJasa | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(10)
  const [showSuggestion, setShowSuggestion] = useState(true)
  const [isExactDuplicate, setIsExactDuplicate] = useState(false)
  const [formData, setFormData] = useState({
    nama: '',
    jenis: 'MATERIAL' as 'MATERIAL' | 'JASA',
    satuan: ''
  })

  const fetchData = async () => {
    try {
      const response = await fetch('/api/material-jasa')
      if (response.ok) {
        const result = await response.json()
        setData(result)
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Gagal memuat data Material & Jasa",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Check for exact duplicate before submitting
    if (isExactDuplicate) {
      toast({
        title: "Tidak Dapat Menyimpan",
        description: "Nama Barang / Jasa sudah diinput. Silakan gunakan nama yang berbeda.",
        variant: "destructive"
      })
      return
    }
    
    try {
      const url = editingItem ? `/api/material-jasa/${editingItem.id}` : '/api/material-jasa'
      const method = editingItem ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.status === 409) {
        const errorData = await response.json()
        toast({
          title: "Duplikat Ditemukan",
          description: errorData.error,
          variant: "destructive"
        })
        // Show suggestion again
        setShowSuggestion(true)
        return
      }

      if (response.ok) {
        toast({
          title: "Success",
          description: editingItem ? "Data berhasil diperbarui" : "Data berhasil ditambahkan"
        })
        setIsDialogOpen(false)
        setEditingItem(null)
        setFormData({ nama: '', jenis: 'MATERIAL', satuan: '' })
        setShowSuggestion(true)
        setIsExactDuplicate(false)
        fetchData()
      } else {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to save data')
      }
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Gagal menyimpan data",
        variant: "destructive"
      })
    }
  }

  const handleEdit = (item: MaterialJasa) => {
    setEditingItem(item)
    setFormData({
      nama: item.nama,
      jenis: item.jenis,
      satuan: item.satuan
    })
    setShowSuggestion(false) // Hide suggestion for edit mode
    setIsExactDuplicate(false) // Reset duplicate state for edit mode
    setIsDialogOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus data ini?')) return

    try {
      const response = await fetch(`/api/material-jasa/${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "Data berhasil dihapus"
        })
        fetchData()
      } else {
        throw new Error('Failed to delete data')
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Gagal menghapus data",
        variant: "destructive"
      })
    }
  }

  const openAddDialog = () => {
    setEditingItem(null)
    setFormData({ nama: '', jenis: 'MATERIAL', satuan: '' })
    setShowSuggestion(true)
    setIsExactDuplicate(false)
    setIsDialogOpen(true)
  }

  const handleSuggestionSelect = (item: MaterialJasa) => {
    setFormData({
      nama: item.nama,
      jenis: item.jenis as 'MATERIAL' | 'JASA',
      satuan: item.satuan
    })
    setShowSuggestion(false)
    setIsExactDuplicate(true) // Set to true since we're selecting existing item
    toast({
      title: "Suggestion Applied",
      description: `Data "${item.nama}" telah diisi ke form. Anda dapat mengeditnya jika diperlukan.`
    })
  }

  const filteredData = data.filter(item => {
    const matchesSearch = item.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.satuan.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterJenis === 'all' || item.jenis === filterJenis
    return matchesSearch && matchesFilter
  })

  // Pagination logic
  const totalPages = Math.ceil(filteredData.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedData = filteredData.slice(startIndex, endIndex)

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  const handlePreviousPage = () => {
    setCurrentPage(prev => Math.max(prev - 1, 1))
  }

  const handleNextPage = () => {
    setCurrentPage(prev => Math.min(prev + 1, totalPages))
  }

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm, filterJenis])

  if (loading) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <Package className="w-12 h-12 text-blue-600 mx-auto mb-4 animate-pulse" />
            <p className="text-slate-600">Memuat data...</p>
          </div>
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Material & Jasa</h1>
            <p className="text-slate-600 mt-1">Kelola master data Material dan Jasa</p>
          </div>
          <Button onClick={openAddDialog} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            Tambah Data
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-slate-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                Total Data
              </CardTitle>
              <Package className="w-4 h-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{data.length}</div>
            </CardContent>
          </Card>
          
          <Card className="border-slate-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                Material
              </CardTitle>
              <Package className="w-4 h-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">
                {data.filter(item => item.jenis === 'MATERIAL').length}
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-slate-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                Jasa
              </CardTitle>
              <Package className="w-4 h-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">
                {data.filter(item => item.jenis === 'JASA').length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-900">
              Filter & Pencarian
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <Input
                    placeholder="Cari nama material/jasa atau satuan..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="w-full sm:w-48">
                <Select value={filterJenis} onValueChange={setFilterJenis}>
                  <SelectTrigger>
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Filter Jenis" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua Jenis</SelectItem>
                    <SelectItem value="MATERIAL">Material</SelectItem>
                    <SelectItem value="JASA">Jasa</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Data Table */}
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-900">
              Data Material & Jasa
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50">
                    <TableHead className="w-[250px]">Nama</TableHead>
                    <TableHead className="w-[120px]">Jenis</TableHead>
                    <TableHead className="w-[100px]">Satuan</TableHead>
                    <TableHead className="w-[150px]">Tanggal Dibuat</TableHead>
                    <TableHead className="w-[150px]">Terakhir Diubah</TableHead>
                    <TableHead className="w-[120px] text-right">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedData.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-slate-500">
                        {searchTerm || filterJenis !== 'all' 
                          ? 'Tidak ada data yang sesuai dengan filter' 
                          : 'Belum ada data Material & Jasa'}
                      </TableCell>
                    </TableRow>
                  ) : (
                    paginatedData.map((item) => (
                      <TableRow key={item.id} className="hover:bg-slate-50">
                        <TableCell className="font-medium text-slate-900">
                          {item.nama}
                        </TableCell>
                        <TableCell>
                          <Badge variant={item.jenis === 'MATERIAL' ? 'default' : 'secondary'}>
                            {item.jenis}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-slate-600">
                          {item.satuan}
                        </TableCell>
                        <TableCell className="text-slate-600">
                          {new Date(item.createdAt).toLocaleDateString('id-ID')}
                        </TableCell>
                        <TableCell className="text-slate-600">
                          {new Date(item.updatedAt).toLocaleDateString('id-ID')}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEdit(item)}
                              className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDelete(item.id)}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
            
            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between px-2 py-4">
                <div className="text-sm text-slate-600">
                  Menampilkan {startIndex + 1} hingga {Math.min(endIndex, filteredData.length)} dari {filteredData.length} data
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handlePreviousPage}
                    disabled={currentPage === 1}
                    className="h-8 w-8 p-0"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  
                  <div className="flex items-center space-x-1">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNumber
                      if (totalPages <= 5) {
                        pageNumber = i + 1
                      } else if (currentPage <= 3) {
                        pageNumber = i + 1
                      } else if (currentPage >= totalPages - 2) {
                        pageNumber = totalPages - 4 + i
                      } else {
                        pageNumber = currentPage - 2 + i
                      }
                      
                      return (
                        <Button
                          key={pageNumber}
                          variant={currentPage === pageNumber ? "default" : "outline"}
                          size="sm"
                          onClick={() => handlePageChange(pageNumber)}
                          className="h-8 w-8 p-0"
                        >
                          {pageNumber}
                        </Button>
                      )
                    })}
                  </div>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleNextPage}
                    disabled={currentPage === totalPages}
                    className="h-8 w-8 p-0"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Add/Edit Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>
                {editingItem ? 'Edit Material & Jasa' : 'Tambah Material & Jasa'}
              </DialogTitle>
              <DialogDescription>
                {editingItem 
                  ? 'Perbarui data Material & Jasa yang sudah ada.' 
                  : 'Tambahkan data Material & Jasa baru.'}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit}>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="nama">Nama Material/Jasa</Label>
                  <Input
                    id="nama"
                    value={formData.nama}
                    onChange={(e) => {
                      setFormData({ ...formData, nama: e.target.value })
                      setShowSuggestion(true) // Show suggestion when typing
                    }}
                    placeholder="Masukkan nama material atau jasa"
                    required
                    className={isExactDuplicate ? 'border-red-300 focus:border-red-500' : ''}
                  />
                  <MaterialValidation
                    nama={formData.nama}
                    jenis={formData.jenis}
                    excludeId={editingItem?.id}
                  />
                </div>
                
                {/* Material Suggestion Component */}
                {showSuggestion && (
                  <MaterialSuggestion
                    nama={formData.nama}
                    jenis={formData.jenis}
                    excludeId={editingItem?.id}
                    onSuggestionSelect={handleSuggestionSelect}
                    className="mt-2"
                  />
                )}
                
                <div className="grid gap-2">
                  <Label htmlFor="jenis">Jenis</Label>
                  <Select 
                    value={formData.jenis} 
                    onValueChange={(value: 'MATERIAL' | 'JASA') => {
                      setFormData({ ...formData, jenis: value })
                      setShowSuggestion(true) // Show suggestion when jenis changes
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih jenis" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="MATERIAL">Material</SelectItem>
                      <SelectItem value="JASA">Jasa</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="satuan">Satuan</Label>
                  <Input
                    id="satuan"
                    value={formData.satuan}
                    onChange={(e) => setFormData({ ...formData, satuan: e.target.value })}
                    placeholder="Masukkan satuan (cont: Sak, Kg, Jam, dll)"
                    required
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Batal
                </Button>
                <Button 
                  type="submit" 
                  className="bg-blue-600 hover:bg-blue-700"
                  disabled={isExactDuplicate}
                >
                  {editingItem ? 'Perbarui' : 'Simpan'}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </MainLayout>
  )
}