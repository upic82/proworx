# Validasi Duplikat Spesifik - "Nama Barang / Jasa sudah diinput"

## 🎯 **Overview**
Fitur validasi duplikat yang memberikan notifikasi spesifik "Nama Barang / Jasa sudah diinput" ketika user mencoba menginputkan material atau jasa dengan nama yang persis sama.

## ✅ **Fitur Utama**

### 1. **Notifikasi Spesifik**
- **Pesan Error**: "Nama Barang / Jasa sudah diinput"
- **Backend Validation**: HTTP 409 Conflict response
- **Frontend Validation**: Real-time checking saat user mengetik
- **Toast Notification**: Feedback yang jelas dan informatif

### 2. **Real-time Validation**
- **MaterialValidation Component**: Validasi langsung di bawah input field
- **300ms Debounce**: Responsive tanpa mengganggu user experience
- **Visual Feedback**: 
  - 🔴 **Red Alert**: "Nama Barang / Jasa sudah diinput"
  - ✅ **Green Check**: "Nama tersedia"
  - ⏳ **Loading**: "Memeriksa ketersediaan nama..."

### 3. **Multi-layer Validation**
- **Frontend Real-time**: Saat user mengetik
- **Form Submit Validation**: Sebelum mengirim ke backend
- **Backend Validation**: Double check sebelum save ke database
- **Database Constraint**: Unique index pada (nama, jenis)

### 4. **User Experience Enhancement**
- **Disabled Submit Button**: Tombol submit disabled saat ada duplikat
- **Red Border Input**: Visual indicator pada input field
- **Clear Error Messages**: Pesan yang mudah dipahami
- **Prevention Focus**: Mencegah user melakukan kesalahan

## 🔧 **Technical Implementation**

### Backend Changes
```typescript
// POST /api/material-jasa
if (existingItem) {
  return NextResponse.json({
    error: 'Nama Barang / Jasa sudah diinput',
    existingItem: existingItem,
    isExactDuplicate: true
  }, { status: 409 })
}

// PUT /api/material-jasa/[id]
if (existingItem) {
  return NextResponse.json({
    error: 'Nama Barang / Jasa sudah diinput',
    existingItem: existingItem,
    isExactDuplicate: true
  }, { status: 409 })
}
```

### Frontend Components

#### MaterialValidation Component
```typescript
<MaterialValidation
  nama={formData.nama}
  jenis={formData.jenis}
  excludeId={editingItem?.id}
/>
```

**Features:**
- Real-time checking dengan 300ms debounce
- Visual feedback dengan icon dan warna
- Case insensitive validation
- Exclude current item saat edit mode

#### Form Integration
```typescript
<Input
  value={formData.nama}
  onChange={(e) => {
    setFormData({ ...formData, nama: e.target.value })
    setShowSuggestion(true)
  }}
  className={isExactDuplicate ? 'border-red-300 focus:border-red-500' : ''}
/>

<MaterialValidation
  nama={formData.nama}
  jenis={formData.jenis}
  excludeId={editingItem?.id}
/>

<Button
  type="submit"
  disabled={isExactDuplicate}
>
  Simpan
</Button>
```

## 🎨 **UI/UX Design**

### Visual Hierarchy
1. **Input Field**: Red border saat ada duplikat
2. **Validation Message**: Alert di bawah input field
3. **Submit Button**: Disabled state saat ada duplikat
4. **Toast Notification**: Error message saat submit dicegah

### Color Coding
```css
/* Error State */
.border-red-300, .focus:border-red-500
.bg-red-50, .text-red-700, .border-red-200

/* Success State */
.text-green-600

/* Loading State */
.text-slate-500
```

### Icon Usage
- 🔺 **AlertTriangle**: Error/Warning state
- ✅ **CheckCircle**: Success/Available state
- ⏳ **Loading**: Processing state

## 📱 **User Experience Flow**

### Scenario 1: User Mengetik Nama Duplikat
1. User mengetik "Semen Portland"
2. System menampilkan loading: "Memeriksa ketersediaan nama..."
3. Setelah 300ms, system menampilkan alert: "Nama Barang / Jasa sudah diinput"
4. Input field berubah border menjadi merah
5. Tombol "Simpan" menjadi disabled
6. User tidak bisa submit form

### Scenario 2: User Mengetik Nama Baru
1. User mengetik "Batu Bata Merah"
2. System menampilkan loading: "Memeriksa ketersediaan nama..."
3. Setelah 300ms, system menampilkan: "✅ Nama tersedia"
4. Input field tetap normal (border biru)
5. Tombol "Simpan" aktif dan bisa diklik

### Scenario 3: User Submit Duplikat (Bypass)
1. User berhasil submit duplikat (rare case)
2. Backend mengembalikan HTTP 409
3. Frontend menampilkan toast: "Nama Barang / Jasa sudah diinput"
4. Form tetap terbuka untuk perbaikan

## 🔒 **Validation Layers**

### 1. Frontend Real-time
```typescript
// MaterialValidation Component
const checkExactDuplicate = async () => {
  const response = await fetch('/api/material-jasa/check', {
    method: 'POST',
    body: JSON.stringify({ nama, jenis, excludeId })
  })
  
  const result = await response.json()
  setIsExactDuplicate(!!result.exactMatch)
}
```

### 2. Form Submit Validation
```typescript
const handleSubmit = async (e) => {
  e.preventDefault()
  
  if (isExactDuplicate) {
    toast({
      title: "Tidak Dapat Menyimpan",
      description: "Nama Barang / Jasa sudah diinput. Silakan gunakan nama yang berbeda."
    })
    return
  }
  
  // Continue with submit...
}
```

### 3. Backend Validation
```typescript
// Check for exact duplicate (case insensitive)
const existingItem = await db.materialJasa.findFirst({
  where: {
    nama: { equals: nama, mode: 'insensitive' },
    jenis: jenis,
    id: { not: excludeId } // For update
  }
})

if (existingItem) {
  return NextResponse.json({
    error: 'Nama Barang / Jasa sudah diinput'
  }, { status: 409 })
}
```

### 4. Database Constraint
```sql
-- Prisma akan otomatis menangani constraint violation
-- Unique index pada (nama, jenis) combination
```

## 🧪 **Testing Scenarios**

### Test Cases
1. **Exact Match**: "Semen Portland" vs "Semen Portland" → ❌ Error
2. **Case Insensitive**: "semen portland" vs "Semen Portland" → ❌ Error
3. **Different Jenis**: "Semen Portland" (Material) vs "Semen Portland" (Jasa) → ✅ OK
4. **Partial Match**: "Semen" vs "Semen Portland" → ✅ OK
5. **Edit Mode**: Edit existing item dengan nama yang sama → ✅ OK

### Expected Responses
```json
// Exact Duplicate
{
  "error": "Nama Barang / Jasa sudah diinput",
  "existingItem": { "id": "...", "nama": "Semen Portland", ... },
  "isExactDuplicate": true
}

// No Duplicate
{
  "exactMatch": null,
  "similarItems": [...],
  "partialMatches": [...]
}
```

## 🚀 **Performance Optimizations**

### Frontend
- **Debouncing**: 300ms delay untuk reduce API calls
- **State Management**: Efficient React state updates
- **Conditional Rendering**: Hanya render saat ada perubahan

### Backend
- **Database Indexing**: Index pada (nama, jenis)
- **Selective Queries**: Hanya select field yang diperlukan
- **Connection Pooling**: Efficient database connections

### Algorithm
- **Early Termination**: Stop setelah menemukan exact match
- **Case Insensitive**: Single query dengan mode: 'insensitive'
- **Optimized Response**: Minimal data transfer

## 📈 **Benefits**

### 1. **Data Quality**
- ✅ Mencegah duplikasi data 100%
- ✅ Konsistensi penamaan material/jasa
- ✅ Mengurangi human error

### 2. **User Experience**
- ✅ Real-time feedback
- ✅ Clear error messages
- ✅ Preventive validation
- ✅ Intuitive interface

### 3. **System Performance**
- ✅ Reduce database queries
- ✅ Efficient validation logic
- ✅ Optimized API responses

### 4. **Business Impact**
- ✅ Accurate reporting
- ✅ Better inventory management
- ✅ Reduced confusion in procurement

## 🔧 **Configuration**

### Customizable Settings
```typescript
const VALIDATION_CONFIG = {
  debounceDelay: 300, // ms
  minLength: 2,       // Minimum characters to start validation
  caseSensitive: false,
  checkSameJenis: true
}
```

### Environment Variables
```env
# Optional: Enable/disable validation
MATERIAL_VALIDATION_ENABLED=true

# Optional: Adjust debounce delay
VALIDATION_DEBOUNCE_MS=300
```

## 🐛 **Troubleshooting**

### Common Issues
1. **Validation Not Working**: Check API connection
2. **False Positives**: Verify case sensitivity settings
3. **Performance Issues**: Increase debounce delay
4. **UI Not Updating**: Check React state management

### Debug Steps
1. **Browser DevTools**: Network tab untuk API calls
2. **Console Logs**: Debug validation logic
3. **Database Logs**: Check query performance
4. **React DevTools**: Inspect component state

---

Fitur ini memastikan **100% tidak ada duplikasi** dengan notifikasi yang sangat spesifik dan user-friendly! 🎯✨