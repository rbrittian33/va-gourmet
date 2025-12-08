import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class MenuService {
  constructor(private prisma: PrismaService) {}

  async getAllMenuItems() {
    return this.prisma.menuItem.findMany({
      where: { available: true },
      include: { options: true },
      orderBy: [{ category: 'asc' }, { subcategory: 'asc' }, { name: 'asc' }],
    });
  }

  async getMenuByCategory(category: string) {
    return this.prisma.menuItem.findMany({
      where: { category, available: true },
      include: { options: true },
      orderBy: [{ subcategory: 'asc' }, { name: 'asc' }],
    });
  }

  async getMenuItem(id: number) {
    return this.prisma.menuItem.findUnique({
      where: { id },
      include: { options: true },
    });
  }

  async searchMenuItems(query: string) {
    return this.prisma.menuItem.findMany({
      where: {
        AND: [
          { available: true },
          {
            OR: [
              { name: { contains: query, mode: 'insensitive' } },
              { description: { contains: query, mode: 'insensitive' } },
            ],
          },
        ],
      },
      include: { options: true },
    });
  }
}
