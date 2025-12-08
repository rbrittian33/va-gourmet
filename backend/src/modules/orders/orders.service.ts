import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

// Enum types matching Prisma schema
export enum OrderStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  IN_PROGRESS = 'IN_PROGRESS',
  READY = 'READY',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
}

export enum MealType {
  BREAKFAST = 'BREAKFAST',
  LUNCH = 'LUNCH',
  DINNER = 'DINNER',
}

@Injectable()
export class OrdersService {
  private readonly logger = new Logger(OrdersService.name);

  constructor(private prisma: PrismaService) {}

  async createOrder(patientId: number, data: any) {
    try {
      const orderNumber = `ORD-${Date.now()}`;

      const order = await this.prisma.order.create({
        data: {
          patientId,
          orderNumber,
          mealType: data.mealType,
          totalCarbs: data.totalCarbs,
          specialInstructions: data.specialInstructions,
          deliveryLocation: data.deliveryLocation,
          scheduledFor: data.scheduledFor,
          items: {
            create: data.items.map((item: any) => ({
              menuItemId: item.menuItemId,
              menuItemName: item.menuItemName,
              quantity: item.quantity,
              carbServings: item.carbServings,
              selectedOptions: item.selectedOptions || [],
              itemNotes: item.itemNotes,
            })),
          },
        },
        include: {
          items: true,
          patient: true,
        },
      });

      this.logger.log(`Order created: ${orderNumber} for patient ${patientId}`);
      return order;
    } catch (error) {
      this.logger.error('Error creating order:', error.message);
      throw new BadRequestException('Failed to create order');
    }
  }

  async getPatientOrders(patientId: number) {
    try {
      return await this.prisma.order.findMany({
        where: { patientId },
        include: { items: true },
        orderBy: { createdAt: 'desc' },
      });
    } catch (error) {
      this.logger.error('Error fetching patient orders:', error.message);
      throw new BadRequestException('Failed to fetch orders');
    }
  }

  async getOrderById(id: number) {
    try {
      const order = await this.prisma.order.findUnique({
        where: { id },
        include: { items: true, patient: true, history: true },
      });

      if (!order) {
        throw new NotFoundException(`Order with ID ${id} not found`);
      }

      return order;
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      this.logger.error('Error fetching order:', error.message);
      throw new BadRequestException('Failed to fetch order');
    }
  }

  async updateOrderStatus(id: number, status: OrderStatus) {
    try {
      const order = await this.prisma.order.update({
        where: { id },
        data: { status },
      });

      this.logger.log(`Order ${id} status updated to ${status}`);
      return order;
    } catch (error) {
      this.logger.error('Error updating order status:', error.message);
      throw new BadRequestException('Failed to update order status');
    }
  }

  async cancelOrder(id: number, reason?: string) {
    try {
      const order = await this.prisma.order.update({
        where: { id },
        data: {
          status: OrderStatus.CANCELLED,
          cancelledAt: new Date(),
          cancellationReason: reason,
        },
      });

      this.logger.log(`Order ${id} cancelled`);
      return order;
    } catch (error) {
      this.logger.error('Error cancelling order:', error.message);
      throw new BadRequestException('Failed to cancel order');
    }
  }
}
