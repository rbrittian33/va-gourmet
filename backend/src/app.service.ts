import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getInfo() {
    return {
      name: 'VA Gourmet API',
      version: '1.0.0',
      description: 'Food Ordering System for Perry Point VA Medical Center',
      tagline: 'Feeding Our Veterans with Pride and Style',
      contact: {
        insideCampus: 'ext. 21022',
        outsideCampus: '410-842-1022',
      },
      endpoints: {
        auth: '/api/auth',
        menu: '/api/menu',
        orders: '/api/orders',
        patients: '/api/patients',
        staff: '/api/staff',
        favorites: '/api/favorites',
      },
    };
  }
}
