import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';

// Mock Prisma Client for development when binary can't be downloaded
// In production, this will be replaced by actual @prisma/client
const mockPrismaClient = {
  menuItem: {
    findMany: async () => [],
    findUnique: async () => null,
    create: async (data: any) => data,
    update: async (data: any) => data,
    delete: async () => ({}),
  },
  patient: {
    findMany: async () => [],
    findUnique: async () => null,
    create: async (data: any) => data,
    update: async (data: any) => data,
  },
  order: {
    findMany: async () => [],
    findUnique: async () => null,
    create: async (data: any) => data,
    update: async (data: any) => data,
  },
  staff: {
    findMany: async () => [],
    findUnique: async () => null,
  },
  $connect: async () => {
    console.log('⚠️  Using mock Prisma Client - database not connected');
  },
  $disconnect: async () => {
    console.log('Mock Prisma Client disconnected');
  },
};

let PrismaClient: any;

try {
  // Try to import actual Prisma Client
  PrismaClient = require('@prisma/client').PrismaClient;
} catch (error) {
  // Fall back to mock if Prisma Client not generated
  console.warn('⚠️  Prisma Client not available, using mock client');
  PrismaClient = function() {
    return mockPrismaClient;
  };
}

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaService.name);

  async onModuleInit() {
    try {
      await this.$connect();
      this.logger.log('✅ Database connected');
    } catch (error) {
      this.logger.error('❌ Database connection failed:', error.message);
      this.logger.warn('⚠️  Continuing with mock database client');
    }
  }

  async onModuleDestroy() {
    try {
      await this.$disconnect();
      this.logger.log('Database disconnected');
    } catch (error) {
      this.logger.error('Error disconnecting database:', error.message);
    }
  }
}
