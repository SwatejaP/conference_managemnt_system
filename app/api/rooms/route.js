import prisma from '@/lib/prisma'
import { verifyJWT } from '@/lib/auth'
import { NextResponse } from 'next/server'

export async function GET(request) {
    try {
        const rooms = await prisma.room.findMany()
        return NextResponse.json(rooms)
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch rooms' }, { status: 500 })
    }
}

export async function POST(request) {
    try {
        const token = request.cookies.get('token')?.value
        const user = await verifyJWT(token)

        if (!user || user.role !== 'ADMIN') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
        }

        const { name, capacity, location, facilities } = await request.json()
        const room = await prisma.room.create({
            data: {
                name,
                capacity: parseInt(capacity),
                location,
                facilities: facilities || []
            }
        })
        return NextResponse.json(room)
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}
