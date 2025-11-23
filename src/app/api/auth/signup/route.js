import clientPromise from '@/lib/mongodb'
import bcrypt from 'bcryptjs'

export async function POST(request) {
  try {
    const { fullName, phoneNumber, email, address, city, state, zipCode, password } = await request.json()

    // Validation
    if (!fullName || !phoneNumber || !email || !password) {
      return Response.json({ error: 'Required fields missing' }, { status: 400 })
    }

    if (password.length < 6) {
      return Response.json({ error: 'Password must be at least 6 characters' }, { status: 400 })
    }

    const client = await clientPromise
    const db = client.db('taxi_booking')
    const usersCollection = db.collection('users')

    // Check if user already exists
    const existingUser = await usersCollection.findOne({
      $or: [{ email }, { phoneNumber }]
    })

    if (existingUser) {
      return Response.json({ error: 'User already exists with this email or phone' }, { status: 400 })
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12)

    // Create user
    const user = {
      fullName,
      phoneNumber,
      email,
      address: address || '',
      city: city || '',
      state: state || '',
      zipCode: zipCode || '',
      password: hashedPassword,
      createdAt: new Date(),
      updatedAt: new Date()
    }

    const result = await usersCollection.insertOne(user)

    return Response.json({
      message: 'User created successfully',
      userId: result.insertedId
    }, { status: 201 })

  } catch (error) {
    console.error('Signup error:', error)
    return Response.json({ error: 'Internal server error' }, { status: 500 })
  }
}