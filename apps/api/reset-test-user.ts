import { PrismaClient } from '@prisma/client'
import * as bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  // Reset test user password
  const password = await bcrypt.hash('123456', 10)
  
  const user = await prisma.user.upsert({
    where: { email: 'test@example.com' },
    update: { password },
    create: {
      email: 'test@example.com',
      name: 'Test User',
      password,
      role: 'USER',
    },
  })
  
  console.log('Test user password reset:', user.email)
  console.log('Password: 123456')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
