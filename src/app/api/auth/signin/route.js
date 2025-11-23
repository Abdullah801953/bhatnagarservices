import clientPromise from '@/lib/mongodb'
import bcrypt from 'bcryptjs'

export async function POST(request) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return Response.json({ error: 'Email and password are required' }, { status: 400 })
    }

    const client = await clientPromise
    const db = client.db('taxi_booking')
    const usersCollection = db.collection('users')

    // Find user
    const user = await usersCollection.findOne({ email })

    if (!user) {
      return Response.json({ error: 'Invalid email or password' }, { status: 400 })
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
      return Response.json({ error: 'Invalid email or password' }, { status: 400 })
    }

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user

    return Response.json({
      message: 'Login successful',
      user: userWithoutPassword
    })

  } catch (error) {
    console.error('Signin error:', error)
    return Response.json({ error: 'Internal server error' }, { status: 500 })
  }
}