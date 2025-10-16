import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST() {
  try {
    // Clear existing data
    await db.dKMJItem.deleteMany()
    await db.dKMJ.deleteMany()
    await db.workOrder.deleteMany()
    await db.project.deleteMany()
    await db.customer.deleteMany()
    await db.vendor.deleteMany()
    await db.materialJasa.deleteMany()

    // Create sample Material & Jasa
    const materialJasa = await Promise.all([
      db.materialJasa.create({
        data: { nama: 'Semen Portland', jenis: 'MATERIAL', satuan: 'Sak' }
      }),
      db.materialJasa.create({
        data: { nama: 'Besi Beton', jenis: 'MATERIAL', satuan: 'Batang' }
      }),
      db.materialJasa.create({
        data: { nama: 'Pasir', jenis: 'MATERIAL', satuan: 'M3' }
      }),
      db.materialJasa.create({
        data: { nama: 'Jasa Excavator', jenis: 'JASA', satuan: 'Jam' }
      }),
      db.materialJasa.create({
        data: { nama: 'Jasa Tukang', jenis: 'JASA', satuan: 'Orang/Hari' }
      })
    ])

    // Create sample Vendors
    const vendors = await Promise.all([
      db.vendor.create({
        data: { nama: 'PT. Semen Indonesia', alamat: 'Jakarta Selatan' }
      }),
      db.vendor.create({
        data: { nama: 'PT. Krakatau Steel', alamat: 'Jakarta Utara' }
      }),
      db.vendor.create({
        data: { nama: 'PT. Alat Berat Indonesia', alamat: 'Bekasi' }
      })
    ])

    // Create sample Customers
    const customers = await Promise.all([
      db.customer.create({
        data: { nama: 'PT. Maju Bersama', groupCustomer: 'IP' }
      }),
      db.customer.create({
        data: { nama: 'PT. Sukses Mandiri', groupCustomer: 'NP' }
      }),
      db.customer.create({
        data: { nama: 'PT. Jaya Abadi', groupCustomer: 'HOLDING' }
      })
    ])

    // Create sample Projects
    const projects = await Promise.all([
      db.project.create({
        data: {
          nama: 'Pembangunan Gedung A',
          customerId: customers[0].id,
          nilaiProject: 2.5,
          status: 'ON_PROGRESS'
        },
        include: { customer: true }
      }),
      db.project.create({
        data: {
          nama: 'Renovasi Kantor B',
          customerId: customers[1].id,
          nilaiProject: 1.8,
          status: 'NOT_STARTED'
        },
        include: { customer: true }
      }),
      db.project.create({
        data: {
          nama: 'Proyek Infrastruktur C',
          customerId: customers[2].id,
          nilaiProject: 3.2,
          status: 'BAPP'
        },
        include: { customer: true }
      })
    ])

    // Create sample Work Orders
    const workOrders = await Promise.all([
      db.workOrder.create({
        data: {
          projectId: projects[0].id,
          kebutuhan: 'Material dan jasa untuk struktur bangunan'
        },
        include: { project: { include: { customer: true } } }
      }),
      db.workOrder.create({
        data: {
          projectId: projects[1].id,
          kebutuhan: 'Material untuk renovasi interior'
        },
        include: { project: { include: { customer: true } } }
      })
    ])

    // Create sample DKMJ
    const dkmjs = await Promise.all([
      db.dKMJ.create({
        data: {
          workOrderId: workOrders[0].id,
          tanggal: new Date('2024-01-15')
        },
        include: {
          workOrder: {
            include: {
              project: {
                include: {
                  customer: true
                }
              }
            }
          }
        }
      }),
      db.dKMJ.create({
        data: {
          workOrderId: workOrders[1].id,
          tanggal: new Date('2024-01-14')
        },
        include: {
          workOrder: {
            include: {
              project: {
                include: {
                  customer: true
                }
              }
            }
          }
        }
      })
    ])

    // Create sample DKMJ Items
    await Promise.all([
      db.dKMJItem.create({
        data: {
          dkmjId: dkmjs[0].id,
          materialId: materialJasa[0].id,
          qty: 100,
          keterangan: 'Semen untuk pondasi'
        }
      }),
      db.dKMJItem.create({
        data: {
          dkmjId: dkmjs[0].id,
          materialId: materialJasa[1].id,
          qty: 50,
          keterangan: 'Besi untuk kolom'
        }
      }),
      db.dKMJItem.create({
        data: {
          dkmjId: dkmjs[1].id,
          materialId: materialJasa[2].id,
          qty: 10,
          keterangan: 'Pasir untuk plester'
        }
      })
    ])

    return NextResponse.json({ 
      message: 'Sample data created successfully',
      data: {
        materialJasa: materialJasa.length,
        vendors: vendors.length,
        customers: customers.length,
        projects: projects.length,
        workOrders: workOrders.length,
        dkmjs: dkmjs.length
      }
    })
  } catch (error) {
    console.error('Seed error:', error)
    return NextResponse.json(
      { error: 'Failed to seed data' },
      { status: 500 }
    )
  }
}