import bcrypt from 'bcryptjs';
import { prisma } from './prisma.js';
import { required } from '../config.js';

const email = required('ADMIN_EMAIL').toLowerCase();
const passwordHash = await bcrypt.hash(required('ADMIN_PASSWORD'), 12);

await prisma.user.upsert({
  where: { email },
  update: { passwordHash, role: 'admin', employeeId: null },
  create: {
    email,
    passwordHash,
    role: 'admin',
  },
});

console.log('Admin user ready:', email);
await prisma.$disconnect();