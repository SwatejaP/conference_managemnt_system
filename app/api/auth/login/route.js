import prisma from '@/lib/prisma'
import { signJWT } from '@/lib/auth'
import bcrypt from 'bcryptjs'
import { NextResponse } from 'next/server'

export async function POST(request) {
    try {
        const { email, password } = await request.json()

        if (!email || !password) {
            return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
        }

        const user = await prisma.user.findUnique({ where: { email } })
        if (!user) {
            return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
        }

        const isValid = await bcrypt.compare(password, user.password)
        if (!isValid) {
            return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
        }

        const token = await signJWT({ id: user.id, email: user.email, role: user.role })

        const response = NextResponse.json({ success: true, user: { id: user.id, email: user.email, role: user.role } })
        response.cookies.set('token', token, { httpOnly: true, path: '/' })

        return response

    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}
