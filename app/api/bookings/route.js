import prisma from '@/lib/prisma'
import { verifyJWT } from '@/lib/auth'
import { NextResponse } from 'next/server'

export async function GET(request) {
    try {
        const token = request.cookies.get('token')?.value
        const user = await verifyJWT(token)

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        // Admins see all, Users see their own
        const where = user.role === 'ADMIN' ? {} : { userId: user.id }

        const bookings = await prisma.booking.findMany({
            where,
            include: { room: true, user: { select: { email: true } } },
            orderBy: { startTime: 'asc' }
        })

        return NextResponse.json(bookings)
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch bookings' }, { status: 500 })
    }
}

export async function POST(request) {
    try {
        const token = request.cookies.get('token')?.value
        const user = await verifyJWT(token)

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const { roomId, startTime, endTime } = await request.json()
        const start = new Date(startTime)
        const end = new Date(endTime)

        if (start >= end) {
            return NextResponse.json({ error: 'Invalid time range' }, { status: 400 })
        }

        // CONFLICT DETECTION
        // Check if any booking for this room overlaps with the requested time
        // (ExistingStart < NewEnd) AND (ExistingEnd > NewStart)
        const conflict = await prisma.booking.findFirst({
            where: {
                roomId,
                status: { not: 'CANCELLED' },
                AND: [
                    { startTime: { lt: end } },
                    { endTime: { gt: start } }
                ]
            }
        })

        if (conflict) {
            return NextResponse.json({ error: 'Room is already booked for this time slot' }, { status: 409 })
        }

        const booking = await prisma.booking.create({
            data: {
                userId: user.id,
                roomId,
                startTime: start,
                endTime: end,
                status: 'CONFIRMED' // Auto-confirm for now, can add approval logic later
            }
        })

        return NextResponse.json(booking)

    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}
