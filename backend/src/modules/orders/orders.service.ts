import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { OrderStatus, MealType } from '@prisma/client';

@Injectable()
export class OrdersService {
  constructor(private prisma: PrismaService) {}

  async createOrder(patientId: number, data: any) {
    const orderNumber = `ORD-${Date.now()}`;

    return this.prisma.order.create({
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
  }

  async getPatientOrders(patientId: number) {
    return this.prisma.order.findMany({
      where: { patientId },
      include: { items: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getOrderById(id: number) {
    return this.prisma.order.findUnique({
      where: { id },
      include: { items: true, patient: true, history: true },
    });
  }

  async updateOrderStatus(id: number, status: OrderStatus) {
    return this.prisma.order.update({
      where: { id },
      data: { status },
    });
  }
}
