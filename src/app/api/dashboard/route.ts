import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const [
      totalMaterialJasa,
      totalVendor,
      totalCustomer,
      totalProject,
      recentProjects,
      recentDKMJ
    ] = await Promise.all([
      db.materialJasa.count(),
      db.vendor.count(),
      db.customer.count(),
      db.project.count(),
      db.project.findMany({
        take: 5,
        include: {
          customer: true
        },
        orderBy: { createdAt: 'desc' }
      }),
      db.dKMJ.findMany({
        take: 5,
        include: {
          workOrder: {
            include: {
              project: {
                include: {
                  customer: true
                }
              }
            }
          },
          items: true
        },
        orderBy: { createdAt: 'desc' }
      })
    ])

    const stats = {
      totalMaterialJasa,
      totalVendor,
      totalCustomer,
      totalProject,
      recentProjects: recentProjects.map(project => ({
        id: `PRJ${project.id.slice(-6).toUpperCase()}`,
        name: project.nama,
        customer: project.customer.nama,
        status: project.status.replace('_', ' '),
        nilai: `Rp ${project.nilaiProject}M`
      })),
      recentDKMJ: recentDKMJ.map(dkmj => ({
        id: `DKMJ${dkmj.id.slice(-6).toUpperCase()}`,
        project: dkmj.workOrder.project.nama,
        tanggal: dkmj.tanggal.toISOString().split('T')[0],
        items: dkmj.items.length
      }))
    }

    return NextResponse.json(stats)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch dashboard statistics' },
      { status: 500 }
    )
  }
}