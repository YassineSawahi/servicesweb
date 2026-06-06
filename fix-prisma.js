const fs = require('fs');
const path = require('path');

const services = ['auth-service', 'incident-service', 'notification-service', 'traffic-service', 'vehicle-service'];

for (const service of services) {
  const prismaServicePath = path.join(__dirname, service, 'src', 'app', 'prisma', 'prisma.service.ts');
  const webpackConfigPath = path.join(__dirname, service, 'webpack.config.js');

  if (fs.existsSync(prismaServicePath)) {
    let content = fs.readFileSync(prismaServicePath, 'utf8');
    
    // Update imports
    if (!content.includes('import { Pool } from \'pg\';')) {
      content = content.replace(
        `import { PrismaClient } from '@prisma/client';`,
        `import { PrismaClient } from '@prisma/client';\nimport { Pool } from 'pg';\nimport { PrismaPg } from '@prisma/adapter-pg';`
      );
    }

    // Update constructor
    const constructorRegex = /constructor\s*\(\)\s*\{\s*super\(\{\}\);\s*\}/;
    if (constructorRegex.test(content)) {
      content = content.replace(
        constructorRegex,
        `constructor() {
    const connectionString = process.env.DATABASE_URL;
    const pool = new Pool({ connectionString });
    const adapter = new PrismaPg(pool);
    super({ adapter });
  }`
      );
      fs.writeFileSync(prismaServicePath, content);
      console.log(`Updated ${prismaServicePath}`);
    } else {
      console.log(`Constructor pattern not found in ${prismaServicePath}`);
    }
  }

  if (fs.existsSync(webpackConfigPath)) {
    let webpackContent = fs.readFileSync(webpackConfigPath, 'utf8');
    if (webpackContent.includes(`externals: ['@prisma/client']`)) {
      webpackContent = webpackContent.replace(
        `externals: ['@prisma/client']`,
        `externals: ['@prisma/client', 'pg', '@prisma/adapter-pg']`
      );
      fs.writeFileSync(webpackConfigPath, webpackContent);
      console.log(`Updated ${webpackConfigPath}`);
    }
  }
}
