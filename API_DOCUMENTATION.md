# Supply Chain Management System - API Documentation

## Overview
Sistem Supply Chain Management yang dibangun dengan Next.js 15, TypeScript, Prisma ORM, dan SQLite database.

## Database Schema
Terdapat 7 tabel utama dalam sistem:

### 1. MaterialJasa
- **id**: String (Primary Key)
- **nama**: String
- **jenis**: Enum (MATERIAL | JASA)
- **satuan**: String
- **createdAt**: DateTime
- **updatedAt**: DateTime

### 2. Vendor
- **id**: String (Primary Key)
- **nama**: String
- **alamat**: String
- **createdAt**: DateTime
- **updatedAt**: DateTime

### 3. Customer
- **id**: String (Primary Key)
- **nama**: String
- **groupCustomer**: Enum (IP | NP | HOLDING | AP | NON_GROUP)
- **createdAt**: DateTime
- **updatedAt**: DateTime
- **projects**: Relation to Project

### 4. Project
- **id**: String (Primary Key)
- **nama**: String
- **customerId**: String (Foreign Key)
- **nilaiProject**: Float
- **status**: Enum (NOT_STARTED | ON_PROGRESS | BAPP)
- **createdAt**: DateTime
- **updatedAt**: DateTime
- **customer**: Relation to Customer
- **workOrder**: Relation to WorkOrder (One-to-One)

### 5. WorkOrder
- **id**: String (Primary Key)
- **projectId**: String (Foreign Key, Unique)
- **kebutuhan**: String
- **createdAt**: DateTime
- **updatedAt**: DateTime
- **project**: Relation to Project
- **dkmjs**: Relation to DKMJ

### 6. DKMJ (Daftar Kebutuhan Material Jasa)
- **id**: String (Primary Key)
- **workOrderId**: String (Foreign Key)
- **tanggal**: DateTime
- **createdAt**: DateTime
- **updatedAt**: DateTime
- **workOrder**: Relation to WorkOrder
- **items**: Relation to DKMJItem

### 7. DKMJItem
- **id**: String (Primary Key)
- **dkmjId**: String (Foreign Key)
- **materialId**: String (Foreign Key)
- **qty**: Float
- **keterangan**: String (Optional)
- **createdAt**: DateTime
- **updatedAt**: DateTime
- **dkmj**: Relation to DKMJ
- **material**: Relation to MaterialJasa

## API Endpoints

### Material & Jasa
- `GET /api/material-jasa` - Get all material & jasa
- `POST /api/material-jasa` - Create new material & jasa
  ```json
  {
    "nama": "Semen Portland",
    "jenis": "MATERIAL",
    "satuan": "Sak"
  }
  ```

### Vendor
- `GET /api/vendor` - Get all vendors
- `POST /api/vendor` - Create new vendor
  ```json
  {
    "nama": "PT. Semen Indonesia",
    "alamat": "Jakarta Selatan"
  }
  ```

### Customer
- `GET /api/customer` - Get all customers (with projects)
- `POST /api/customer` - Create new customer
  ```json
  {
    "nama": "PT. Maju Bersama",
    "groupCustomer": "IP"
  }
  ```

### Project
- `GET /api/project` - Get all projects (with customer and work order)
- `POST /api/project` - Create new project
  ```json
  {
    "nama": "Pembangunan Gedung A",
    "customerId": "customer_id_here",
    "nilaiProject": 2.5,
    "status": "ON_PROGRESS"
  }
  ```

### Work Order
- `GET /api/work-order` - Get all work orders (with project and DKMJ)
- `POST /api/work-order` - Create new work order
  ```json
  {
    "projectId": "project_id_here",
    "kebutuhan": "Material dan jasa untuk struktur bangunan"
  }
  ```

### DKMJ
- `GET /api/dkmj` - Get all DKMJ (with work order and items)
- `POST /api/dkmj` - Create new DKMJ
  ```json
  {
    "workOrderId": "work_order_id_here",
    "tanggal": "2024-01-15"
  }
  ```

### DKMJ Items
- `GET /api/dkmj-items` - Get all DKMJ items (with relations)
- `POST /api/dkmj-items` - Create new DKMJ item
  ```json
  {
    "dkmjId": "dkmj_id_here",
    "materialId": "material_id_here",
    "qty": 100,
    "keterangan": "Semen untuk pondasi"
  }
  ```

### Dashboard
- `GET /api/dashboard` - Get dashboard statistics
  ```json
  {
    "totalMaterialJasa": 156,
    "totalVendor": 48,
    "totalCustomer": 92,
    "totalProject": 24,
    "recentProjects": [...],
    "recentDKMJ": [...]
  }
  ```

### Seed Data
- `POST /api/seed` - Populate database with sample data

## Frontend Features

### Dashboard
- Statistics cards with trend indicators
- Recent projects list
- Recent DKMJ list
- Quick action buttons

### Layout
- Responsive sidebar navigation
- Professional header with search and notifications
- Clean design with blue premium and white color scheme

### UI Components
- Built with shadcn/ui components
- Tailwind CSS for styling
- Lucide icons for visual elements
- Responsive design for mobile and desktop

## Technology Stack
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript 5
- **Database**: SQLite with Prisma ORM
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui (New York style)
- **Icons**: Lucide React
- **State Management**: Zustand (client), TanStack Query (server)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Push database schema:
   ```bash
   npm run db:push
   ```

3. Seed sample data (optional):
   ```bash
   curl -X POST http://localhost:3000/api/seed
   ```

4. Start development server:
   ```bash
   npm run dev
   ```

5. Open http://localhost:3000 in your browser

## Project Structure
```
src/
├── app/
│   ├── api/           # API routes
│   └── page.tsx       # Dashboard page
├── components/
│   ├── layout/        # Layout components
│   └── ui/           # shadcn/ui components
├── lib/
│   └── db.ts         # Database connection
└── hooks/
    └── use-toast.ts  # Toast hook
```

## Notes
- Database uses SQLite for development
- All API endpoints include proper error handling
- Frontend is fully responsive
- Design follows professional UI/UX principles
- Code follows TypeScript best practices