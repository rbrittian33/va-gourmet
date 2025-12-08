import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class MenuService {
  private readonly logger = new Logger(MenuService.name);

  constructor(private prisma: PrismaService) {}

  async getAllMenuItems() {
    try {
      return await this.prisma.menuItem.findMany({
        where: { available: true },
        include: { options: true },
        orderBy: [{ category: 'asc' }, { subcategory: 'asc' }, { name: 'asc' }],
      });
    } catch (error) {
      this.logger.error('Error fetching menu items:', error.message);
      throw new BadRequestException('Failed to fetch menu items');
    }
  }

  async getMenuByCategory(category: string) {
    try {
      const items = await this.prisma.menuItem.findMany({
        where: { category, available: true },
        include: { options: true },
        orderBy: [{ subcategory: 'asc' }, { name: 'asc' }],
      });

      if (items.length === 0) {
        this.logger.warn(`No items found for category: ${category}`);
      }

      return items;
    } catch (error) {
      this.logger.error(`Error fetching menu items for category ${category}:`, error.message);
      throw new BadRequestException('Failed to fetch menu items for category');
    }
  }

  async getMenuItem(id: number) {
    try {
      const item = await this.prisma.menuItem.findUnique({
        where: { id },
        include: { options: true },
      });

      if (!item) {
        throw new NotFoundException(`Menu item with ID ${id} not found`);
      }

      return item;
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      this.logger.error('Error fetching menu item:', error.message);
      throw new BadRequestException('Failed to fetch menu item');
    }
  }

  async searchMenuItems(query: string) {
    try {
      if (!query || query.trim().length === 0) {
        throw new BadRequestException('Search query cannot be empty');
      }

      return await this.prisma.menuItem.findMany({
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
    } catch (error) {
      if (error instanceof BadRequestException) {
        throw error;
      }
      this.logger.error('Error searching menu items:', error.message);
      throw new BadRequestException('Failed to search menu items');
    }
  }
}
