import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Create ewedinvite templates
  const templates = [
    {
      id: 'ewedinvite-xanhla',
      name: 'Xanh Lá Ewedinvite',
      description: 'Mẫu thiệp xanh lá sang trọng từ ewedinvite',
      category: 'Thiên nhiên',
      tier: 'free',
      thumbnail: 'https://picsum.photos/seed/xanhla/400/300',
      preview: '/templates/THIEPMAUXANHLA/THIEPMAUXANHLA.html',
      blocks: [],
      status: 'approved',
    },
    {
      id: 'ewedinvite-vang',
      name: 'Vàng Ewedinvite',
      description: 'Mẫu thiệp vàng sang trọng từ ewedinvite',
      category: 'Cổ điển',
      tier: 'free',
      thumbnail: 'https://picsum.photos/seed/vang/400/300',
      preview: '/templates/THIEPMAUVANG/THIEPMAUVANG.html',
      blocks: [],
      status: 'approved',
    },
    {
      id: 'ewedinvite-hong',
      name: 'Hồng Ewedinvite',
      description: 'Mẫu thiệp hồng lãng mạn từ ewedinvite',
      category: 'Lãng mạn',
      tier: 'free',
      thumbnail: 'https://picsum.photos/seed/hong/400/300',
      preview: '/templates/THIEPMAUHONG/THIEPMAUHONG.html',
      blocks: [],
      status: 'approved',
    },
    {
      id: 'ewedinvite-xanhduong',
      name: 'Xanh Dương Ewedinvite',
      description: 'Mẫu thiệp xanh dương hiện đại từ ewedinvite',
      category: 'Hiện đại',
      tier: 'free',
      thumbnail: 'https://picsum.photos/seed/xanhduong/400/300',
      preview: '/templates/THIEPMAUXANHDUONG/THIEPMAUXANHDUONG.html',
      blocks: [],
      status: 'approved',
    },
    {
      id: 'ewedinvite-dokhongan',
      name: 'Đỏ Khổng Anh Ewedinvite',
      description: 'Mẫu thiệp đỏ khổng anh từ ewedinvite',
      category: 'Cổ điển',
      tier: 'free',
      thumbnail: 'https://picsum.photos/seed/dokhongan/400/300',
      preview: '/templates/THIEPMAUDOKHONGANH/THIEPMAUDOKHONGANH.html',
      blocks: [],
      status: 'approved',
    },
  ]

  for (const template of templates) {
    await prisma.template.upsert({
      where: { id: template.id },
      update: template,
      create: template,
    })
  }

  console.log('Templates seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
