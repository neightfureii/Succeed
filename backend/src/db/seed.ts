import bcrypt from 'bcryptjs';
import { prisma } from './prisma.js';
import { required } from '../config.js';

const email = required('ADMIN_EMAIL').toLowerCase();
const passwordHash = await bcrypt.hash(required('ADMIN_PASSWORD'), 12);

await prisma.user.upsert({
  where: { email },
  update: {},
  create: {
    email,
    username: (process.env.ADMIN_USERNAME ?? 'admin').toLowerCase(),
    displayName: 'Admin',
    passwordHash,
    role: 'admin',
    phone: '0703384743',
  },
});

console.log('Admin user ready:', email);
await prisma.$disconnect();