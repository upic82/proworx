# Modul CRUD Material & Jasa

## Overview
Modul lengkap untuk mengelola master data Material dan Jasa dalam Sistem Supply Chain Management.

## Fitur Utama

### 1. **Halaman Material & Jasa** (`/material-jasa`)
- **Dashboard Statistics**: Menampilkan total data, jumlah material, dan jumlah jasa
- **Tabel Data**: Menampilkan semua data Material & Jasa dengan kolom:
  - Nama
  - Jenis (Material/Jasa dengan badge warna)
  - Satuan
  - Tanggal Dibuat
  - Terakhir Diubah
  - Aksi (Edit/Delete)

### 2. **Fitur Pencarian & Filter**
- **Search**: Pencarian berdasarkan nama atau satuan
- **Filter**: Filter berdasarkan jenis (Semua/Material/Jasa)
- **Real-time**: Filter dan search bekerja secara real-time

### 3. **CRUD Operations**
- **Create**: Tambah data Material & Jasa baru
- **Read**: Lihat semua data dengan pagination
- **Update**: Edit data yang sudah ada
- **Delete**: Hapus data dengan validasi

### 4. **Form Input**
- **Nama Material/Jasa**: Text input wajib
- **Jenis**: Dropdown select (Material/Jasa)
- **Satuan**: Text input wajib (cont: Sak, Kg, Jam, dll)

### 5. **Pagination**
- **10 data per halaman**: Default pagination
- **Smart pagination**: Menampilkan maksimal 5 halaman
- **Responsive**: Bekerja dengan baik di mobile dan desktop
- **Info**: Menampilkan informasi range data yang ditampilkan

### 6. **Validasi & Error Handling**
- **Required fields**: Validasi input wajib
- **Delete protection**: Tidak bisa hapus data yang sudah digunakan di DKMJ
- **Toast notifications**: Feedback untuk setiap aksi
- **Error messages**: Pesan error yang jelas dan informatif

## API Endpoints

### GET `/api/material-jasa`
- **Method**: GET
- **Description**: Mendapatkan semua data Material & Jasa
- **Response**: Array of MaterialJasa objects

### POST `/api/material-jasa`
- **Method**: POST
- **Description**: Menambah data Material & Jasa baru
- **Body**:
  ```json
  {
    "nama": "Semen Portland",
    "jenis": "MATERIAL",
    "satuan": "Sak"
  }
  ```
- **Response**: Created MaterialJasa object

### PUT `/api/material-jasa/[id]`
- **Method**: PUT
- **Description**: Update data Material & Jasa
- **Body**: Same as POST
- **Response**: Updated MaterialJasa object

### DELETE `/api/material-jasa/[id]`
- **Method**: DELETE
- **Description**: Hapus data Material & Jasa
- **Validation**: Cek apakah data digunakan di DKMJ
- **Response**: Success message

## Data Structure

### MaterialJasa Interface
```typescript
interface MaterialJasa {
  id: string
  nama: string
  jenis: 'MATERIAL' | 'JASA'
  satuan: string
  createdAt: string
  updatedAt: string
}
```

## UI/UX Features

### 1. **Responsive Design**
- Mobile-first approach
- Adaptive layout untuk berbagai ukuran layar
- Touch-friendly buttons dan controls

### 2. **Visual Feedback**
- Loading states dengan skeleton animation
- Hover effects pada tabel dan buttons
- Color-coded badges untuk jenis
- Smooth transitions dan animations

### 3. **Professional Design**
- Blue premium dan white color scheme
- Clean typography dengan proper hierarchy
- Consistent spacing dan padding
- Rounded corners dan soft shadows

### 4. **Accessibility**
- Semantic HTML structure
- Proper ARIA labels
- Keyboard navigation support
- Screen reader friendly

## State Management

### React State
- `data`: Array of MaterialJasa items
- `loading`: Loading state indicator
- `searchTerm`: Search query string
- `filterJenis`: Filter by jenis
- `isDialogOpen`: Dialog visibility
- `editingItem`: Currently editing item
- `currentPage`: Current pagination page
- `formData`: Form data state

### Effects
- `fetchData()`: Load data dari API
- Reset pagination saat filter berubah
- Auto-refresh setelah CRUD operations

## Error Handling

### Client-side
- Form validation
- Network error handling
- User feedback dengan toast notifications

### Server-side
- Required field validation
- Database error handling
- Referential integrity checks

## Performance Optimizations

### Frontend
- Debounced search (dapat ditambahkan)
- Memoized components
- Efficient re-rendering

### Backend
- Database indexing pada id dan jenis
- Optimized queries dengan Prisma
- Proper error handling

## Security Considerations

### Input Validation
- Server-side validation
- SQL injection prevention dengan Prisma
- XSS prevention

### Access Control
- (Dapat ditambahkan) Authentication middleware
- (Dapat ditambahkan) Authorization checks
- (Dapat ditambahkan) Rate limiting

## Testing

### Manual Testing Checklist
- [ ] Load halaman dengan data kosong
- [ ] Load halaman dengan data ada
- [ ] Search functionality
- [ ] Filter functionality
- [ ] Pagination navigation
- [ ] Add new data
- [ ] Edit existing data
- [ ] Delete data (unused)
- [ ] Delete data (used in DKMJ) - should fail
- [ ] Form validation
- [ ] Responsive design
- [ ] Error handling

### API Testing
```bash
# GET all data
curl http://localhost:3000/api/material-jasa

# POST new data
curl -X POST http://localhost:3000/api/material-jasa \
  -H "Content-Type: application/json" \
  -d '{"nama": "Test Material", "jenis": "MATERIAL", "satuan": "Unit"}'

# PUT update data
curl -X PUT http://localhost:3000/api/material-jasa/[id] \
  -H "Content-Type: application/json" \
  -d '{"nama": "Updated Material", "jenis": "MATERIAL", "satuan": "Unit"}'

# DELETE data
curl -X DELETE http://localhost:3000/api/material-jasa/[id]
```

## Future Enhancements

### Potential Improvements
1. **Advanced Search**: Search dengan multiple criteria
2. **Bulk Operations**: Multiple selection dan bulk actions
3. **Export/Import**: Excel/CSV export dan import
4. **Audit Trail**: Log semua perubahan data
5. **File Upload**: Attach images atau documents
6. **Advanced Filtering**: Date range, numeric ranges
7. **Sorting**: Multi-column sorting
8. **Data Visualization**: Charts dan graphs
9. **Offline Support**: Service worker untuk offline mode
10. **Real-time Updates**: WebSocket untuk live updates

### Technical Improvements
1. **Caching**: React Query atau SWR untuk data caching
2. **Virtual Scrolling**: Untuk data yang sangat besar
3. **Lazy Loading**: Load data on demand
4. **Optimistic Updates**: Immediate UI updates
5. **Error Boundaries**: Better error handling
6. **Performance Monitoring**: Analytics dan monitoring

## Usage Instructions

### Access Module
1. Buka aplikasi di browser
2. Klik menu "Material & Jasa" di sidebar
3. Halaman akan menampilkan semua data Material & Jasa

### Add New Data
1. Klik tombol "Tambah Data" (biru)
2. Isi form:
   - Nama Material/Jasa
   - Pilih Jenis (Material/Jasa)
   - Masukkan Satuan
3. Klik "Simpan"

### Edit Data
1. Klik icon edit (pensil) pada baris data
2. Edit form yang muncul
3. Klik "Perbarui"

### Delete Data
1. Klik icon delete (trash) pada baris data
2. Konfirmasi delete dialog
3. Klik "OK" untuk konfirmasi

### Search & Filter
1. Ketik di search box untuk mencari
2. Pilih filter jenis untuk menyaring data
3. Hasil akan update secara real-time

### Navigate Pages
1. Gunakan pagination controls di bawah tabel
2. Klik nomor halaman atau panah next/previous
3. Info range data ditampilkan di kiri bawah

## Troubleshooting

### Common Issues
1. **Data tidak muncul**: Check API connection dan database
2. **Delete gagal**: Pastikan data tidak digunakan di DKMJ
3. **Search tidak bekerja**: Check searchTerm state
4. **Pagination error**: Pastikan filteredData terupdate

### Debug Steps
1. Buka browser developer tools
2. Check network tab untuk API calls
3. Check console untuk error messages
4. Verify database connection
5. Check API responses

---

Modul ini menyediakan solusi lengkap untuk manajemen Material & Jasa dengan UI yang modern, fitur lengkap, dan performa yang optimal.