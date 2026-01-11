import prisma from '@/lib/prisma'
import { signJWT } from '@/lib/auth'
import bcrypt from 'bcryptjs'
import { NextResponse } from 'next/server'

export async function POST(request) {
    try {
        const { email, password, role } = await request.json()

        if (!email || !password) {
            return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
        }

        const existingUser = await prisma.user.findUnique({ where: { email } })
        if (existingUser) {
            return NextResponse.json({ error: 'User already exists' }, { status: 400 })
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                role: role || 'EMPLOYEE',
            },
        })

        const token = await signJWT({ id: user.id, email: user.email, role: user.role })

        const response = NextResponse.json({ success: true, user: { id: user.id, email: user.email, role: user.role } })
        response.cookies.set('token', token, { httpOnly: true, path: '/' })

        return response

    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}
