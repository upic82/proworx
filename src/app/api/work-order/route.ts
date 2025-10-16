import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const workOrders = await db.workOrder.findMany({
      include: {
        project: {
          include: {
            customer: true
          }
        },
        dkmjs: {
          include: {
            items: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json(workOrders)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch work orders' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { projectId, kebutuhan } = body

    if (!projectId || !kebutuhan) {
      return NextResponse.json(
        { error: 'Project ID dan kebutuhan are required' },
        { status: 400 }
      )
    }

    const workOrder = await db.workOrder.create({
      data: {
        projectId,
        kebutuhan
      },
      include: {
        project: {
          include: {
            customer: true
          }
        },
        dkmjs: true
      }
    })

    return NextResponse.json(workOrder, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create work order' },
      { status: 500 }
    )
  }
}