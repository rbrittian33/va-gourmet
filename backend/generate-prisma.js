const { execSync } = require('child_process');

try {
  console.log('Generating Prisma Client...');
  execSync('PRISMA_ENGINES_CHECKSUM_IGNORE_MISSING=1 npx prisma generate', {
    stdio: 'inherit',
    env: { ...process.env, PRISMA_ENGINES_CHECKSUM_IGNORE_MISSING: '1' }
  });
  console.log('✅ Prisma Client generated successfully!');
} catch (error) {
  console.error('❌ Error generating Prisma Client:', error.message);
  process.exit(1);
}
