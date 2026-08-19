import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const cards = await prisma.card.findMany({
    orderBy: { createdAt: 'desc' },
    take: 5,
  })
  
  console.log('Recent cards:', cards.length)
  cards.forEach(card => {
    console.log({
      id: card.id,
      name: card.name,
      templateId: card.templateId,
      userId: card.userId,
      published: card.published,
      createdAt: card.createdAt,
    })
  })
  
  const templates = await prisma.template.findMany()
  console.log('\nTemplates in database:', templates.length)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
