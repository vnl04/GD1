import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const users = await prisma.user.findMany()
  console.log('Users in database:', users.length)
  if (users.length > 0) {
    console.log('First user:', JSON.stringify(users[0], null, 2))
  }
  
  const templates = await prisma.template.findMany()
  console.log('Templates in database:', templates.length)
  if (templates.length > 0) {
    console.log('First template:', JSON.stringify(templates[0], null, 2))
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
