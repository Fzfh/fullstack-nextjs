'use server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/db'
import { redirect } from 'next/navigation'
import { signUpSchema } from '@/schemas/auth/sign-up.schema'

interface SignUpActionState {
  errors: {
    name?: string[]
    email?: string[]
    password?: string[]
    termsAccepted?: string[]
    _form?: string[]
  }
}

export async function signUpAction(
  _prevState: SignUpActionState,
  formData: FormData
): Promise<SignUpActionState> {
  console.log("signUpAction DIPANGGIL")
  const result = signUpSchema.safeParse({
    name: formData.get('name') as string,
    email: formData.get('email') as string,
    password: formData.get('password') as string,
    termsAccepted: formData.get('termsAccepted') === 'on' || formData.get('termsAccepted') === 'true',
  })

  if (!result.success) {
    console.log("Validasi gagal")
    return { errors: result.error.flatten().fieldErrors }
  }

  console.log("Validasi sukses, email:", result.data.email)

    try {
    console.log("Mencoba hash password dengan bcrypt...")
    const hashedPassword = await bcrypt.hash(result.data.password, 10)
    console.log("Hash panjang:", hashedPassword.length)

    const newUser = await prisma.user.create({
        data: {
        name: result.data.name,
        email: result.data.email.toLowerCase(),
        password: hashedPassword,
        CreatedAt: new Date(),
        },
    })
    console.log("User created ID:", newUser.id)
    redirect('/sign-in')
    } catch (error: any) {
    console.error("Error detail:", error)
    if (error?.digest?.startsWith('NEXT_REDIRECT')) throw error
    if (error?.code === 'P2002') {
      return { errors: { email: ['Email already registered'] } }
    }
    return { errors: { _form: ['Registration failed: ' + error.message] } }
  }
}