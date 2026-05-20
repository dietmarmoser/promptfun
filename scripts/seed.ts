
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create the default test user
  const hashedPassword = await bcrypt.hash('johndoe123', 12)
  
  const testUser = await prisma.user.upsert({
    where: { email: 'john@doe.com' },
    update: {},
    create: {
      email: 'john@doe.com',
      password: hashedPassword,
      name: 'John Doe',
      isAdmin: false
    }
  })

  console.log('✅ Test user created:', testUser.email)

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 12)
  
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@promptfun.com' },
    update: {},
    create: {
      email: 'admin@promptfun.com',
      password: adminPassword,
      name: 'Admin',
      isAdmin: true
    }
  })

  console.log('✅ Admin user created:', adminUser.email)

  // Create default categories
  const categories = [
    'Landschaftsfotografie',
    'Logo Design',
    'Produktbeschreibung',
    'Social Media Content',
    'Code-Generierung',
    'Texterstellung',
    'Bilderstellung',
    'Video-Skripte'
  ]

  const createdCategories = []
  for (const categoryName of categories) {
    const category = await prisma.category.upsert({
      where: { name: categoryName },
      update: {},
      create: { name: categoryName }
    })
    createdCategories.push(category)
    console.log('✅ Category created:', category.name)
  }

  // Create default platforms
  const platforms = [
    'ChatGPT',
    'Midjourney',
    'DALL-E',
    'Claude',
    'Stable Diffusion',
    'GitHub Copilot',
    'Gemini',
    'Leonardo AI'
  ]

  const createdPlatforms = []
  for (const platformName of platforms) {
    const platform = await prisma.platform.upsert({
      where: { name: platformName },
      update: {},
      create: { name: platformName }
    })
    createdPlatforms.push(platform)
    console.log('✅ Platform created:', platform.name)
  }

  // Create some sample prompts
  const samplePrompts = [
    {
      categoryName: 'Landschaftsfotografie',
      promptDe: 'Erstelle ein Bild einer atemberaubenden Berglandschaft bei Sonnenaufgang mit dramatischen Wolken und warmen Farbtönen.',
      promptEn: 'Create an image of a breathtaking mountain landscape at sunrise with dramatic clouds and warm color tones.',
      platformName: 'Midjourney',
      creatorId: testUser.id,
      results: [
        {
          typ: 'IMAGE',
          description: 'Berglandschaft bei Sonnenaufgang',
          url: 'https://images.unsplash.com/photo-1506880648420-aafaa650d147?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bW91bnRhaW4lMjBzdW5yaXNlfGVufDB8fDB8fHww'
        }
      ]
    },
    {
      categoryName: 'Logo Design',
      promptDe: 'Entwirf ein modernes, minimalistisches Logo für ein Tech-Startup, das sich auf KI-Lösungen spezialisiert.',
      promptEn: 'Design a modern, minimalist logo for a tech startup specializing in AI solutions.',
      platformName: 'ChatGPT',
      creatorId: testUser.id,
      results: [
        {
          typ: 'IMAGE',
          description: 'Tech-Startup Logo Konzept',
          url: 'https://i.pinimg.com/736x/e2/9d/ac/e29dacc5e00ad86d59273a1ccf678536.jpg'
        },
        {
          typ: 'DOCUMENT',
          description: 'Logo Design Guidelines',
          url: 'https://example.com/logo-guidelines.pdf'
        }
      ]
    },
    {
      categoryName: 'Produktbeschreibung',
      promptDe: 'Schreibe eine überzeugende Produktbeschreibung für eine smarte Uhr mit Fitness-Tracking.',
      promptEn: 'Write a compelling product description for a smart watch with fitness tracking.',
      platformName: 'ChatGPT',
      creatorId: testUser.id,
      results: [
        {
          typ: 'DOCUMENT',
          description: 'Produktbeschreibung Smart Watch',
          url: 'https://example.com/smartwatch-description.txt'
        }
      ]
    }
  ]

  for (const promptData of samplePrompts) {
    const { results, categoryName, platformName, ...prompt } = promptData
    
    const category = createdCategories.find(c => c.name === categoryName)
    const platform = createdPlatforms.find(p => p.name === platformName)

    if (!category || !platform) {
      console.log('⚠️  Skipping prompt - category or platform not found')
      continue
    }
    
    const createdPrompt = await prisma.prompt.create({
      data: {
        ...prompt,
        categoryId: category.id,
        platformId: platform.id
      }
    })

    // Create results for this prompt
    for (const resultData of results) {
      await prisma.result.create({
        data: {
          ...resultData,
          typ: resultData.typ as any,
          promptId: createdPrompt.id
        }
      })
    }

    console.log('✅ Sample prompt created for category:', categoryName)
  }

  console.log('🎉 Seeding completed!')
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
