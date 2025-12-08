import { Controller, Get, Post, Patch, Body, Param, UseGuards, Request } from '@nestjs/common';
import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  createOrder(@Request() req: any, @Body() createOrderDto: any) {
    const patientId = req.user?.userId || 1; // TODO: Add JWT guard
    return this.ordersService.createOrder(patientId, createOrderDto);
  }

  @Get()
  getPatientOrders(@Request() req: any) {
    const patientId = req.user?.userId || 1; // TODO: Add JWT guard
    return this.ordersService.getPatientOrders(patientId);
  }

  @Get(':id')
  getOrderById(@Param('id') id: string) {
    return this.ordersService.getOrderById(parseInt(id));
  }

  @Patch(':id/status')
  updateOrderStatus(@Param('id') id: string, @Body('status') status: any) {
    return this.ordersService.updateOrderStatus(parseInt(id), status);
  }
}
