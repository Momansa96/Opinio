import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import 'dotenv/config';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Créer un admin par défaut
  const hashedPassword = await bcrypt.hash('admin123', 10);

  const admin = await prisma.admin.upsert({
    where: { email: 'admin@opino.com' },
    update: {},
    create: {
      email: 'admin@opino.com',
      password: hashedPassword,
    },
  });

  console.log('✅ Admin créé:', admin.email);
  console.log('📧 Email: admin@opino.com');
  console.log('🔑 Mot de passe: admin123');
  console.log('⚠️  Pensez à changer ce mot de passe en production !');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
