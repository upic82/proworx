import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const customers = await db.customer.findMany({
      include: {
        projects: true
      },
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json(customers)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch customers' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { nama, groupCustomer } = body

    if (!nama || !groupCustomer) {
      return NextResponse.json(
        { error: 'Nama dan group customer are required' },
        { status: 400 }
      )
    }

    const customer = await db.customer.create({
      data: {
        nama,
        groupCustomer
      },
      include: {
        projects: true
      }
    })

    return NextResponse.json(customer, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create customer' },
      { status: 500 }
    )
  }
}