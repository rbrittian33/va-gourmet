import { Controller, Get, Param, Query } from '@nestjs/common';
import { MenuService } from './menu.service';

@Controller('menu')
export class MenuController {
  constructor(private readonly menuService: MenuService) {}

  @Get()
  getAllMenuItems() {
    return this.menuService.getAllMenuItems();
  }

  @Get('category/:category')
  getMenuByCategory(@Param('category') category: string) {
    return this.menuService.getMenuByCategory(category);
  }

  @Get('search')
  searchMenuItems(@Query('q') query: string) {
    return this.menuService.searchMenuItems(query);
  }

  @Get(':id')
  getMenuItem(@Param('id') id: string) {
    return this.menuService.getMenuItem(parseInt(id));
  }
}
