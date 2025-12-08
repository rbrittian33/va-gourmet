import { PrismaClient } from '@prisma/client';
import * as path from 'path';
import * as fs from 'fs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Load menu data
  const menuDataPath = path.join(__dirname, '../../va_gourmet_menu_data.json');
  const menuData = JSON.parse(fs.readFileSync(menuDataPath, 'utf-8'));

  // Seed breakfast items
  console.log('📝 Seeding Breakfast items...');

  // Hot Cereal
  for (const item of menuData.menu.breakfast.cereal.hot_cereal) {
    const menuItem = await prisma.menuItem.create({
      data: {
        category: 'Breakfast',
        subcategory: 'Hot Cereal',
        name: item.name,
        carbServings: item.carb_servings,
        available: true,
      },
    });

    // Add toppings as options
    if (item.toppings) {
      for (const topping of item.toppings) {
        const carbMatch = topping.match(/\((\d+)\s*carb\)/);
        const additionalCarbs = carbMatch ? parseFloat(carbMatch[1]) : 0;
        const optionName = topping.replace(/\s*\(\d+\s*carb\)/, '').trim();

        await prisma.menuItemOption.create({
          data: {
            menuItemId: menuItem.id,
            optionName,
            optionType: 'topping',
            additionalCarbs,
          },
        });
      }
    }
  }

  // Cold Cereal
  for (const item of menuData.menu.breakfast.cereal.cold_cereal) {
    await prisma.menuItem.create({
      data: {
        category: 'Breakfast',
        subcategory: 'Cold Cereal',
        name: item.name,
        carbServings: item.carb_servings,
        available: true,
      },
    });
  }

  // Hot Entrees
  for (const item of menuData.menu.breakfast.hot_entrees) {
    const menuItem = await prisma.menuItem.create({
      data: {
        category: 'Breakfast',
        subcategory: 'Hot Entrees',
        name: item.name,
        description: item.note,
        carbServings: item.carb_servings,
        available: true,
      },
    });

    // Add styles as options
    if (item.styles) {
      for (const style of item.styles) {
        await prisma.menuItemOption.create({
          data: {
            menuItemId: menuItem.id,
            optionName: style,
            optionType: 'style',
            additionalCarbs: 0,
          },
        });
      }
    }
  }

  // Breakfast Sides
  for (const item of menuData.menu.breakfast.sides) {
    const menuItem = await prisma.menuItem.create({
      data: {
        category: 'Breakfast',
        subcategory: 'Sides',
        name: item.name,
        carbServings: item.carb_servings,
        available: true,
      },
    });

    if (item.options) {
      for (const option of item.options) {
        await prisma.menuItemOption.create({
          data: {
            menuItemId: menuItem.id,
            optionName: option,
            optionType: 'protein_type',
            additionalCarbs: 0,
          },
        });
      }
    }
  }

  // Bakery
  for (const item of menuData.menu.breakfast.bakery) {
    const menuItem = await prisma.menuItem.create({
      data: {
        category: 'Breakfast',
        subcategory: 'Bakery',
        name: item.name,
        carbServings: item.carb_servings,
        available: true,
      },
    });

    if (item.options) {
      for (const option of item.options) {
        await prisma.menuItemOption.create({
          data: {
            menuItemId: menuItem.id,
            optionName: option,
            optionType: 'bread_type',
            additionalCarbs: 0,
          },
        });
      }
    }
  }

  // Fruits
  for (const item of menuData.menu.breakfast.fruits_and_yogurt.fruits) {
    await prisma.menuItem.create({
      data: {
        category: 'Breakfast',
        subcategory: 'Fruits',
        name: item.name,
        carbServings: item.carb_servings,
        available: true,
      },
    });
  }

  // Yogurt
  for (const item of menuData.menu.breakfast.fruits_and_yogurt.yogurt) {
    await prisma.menuItem.create({
      data: {
        category: 'Breakfast',
        subcategory: 'Yogurt',
        name: item.name,
        carbServings: item.carb_servings,
        available: true,
      },
    });
  }

  // Seed lunch/dinner items
  console.log('📝 Seeding Lunch & Dinner items...');

  // Soups
  for (const item of menuData.menu.lunch_dinner.soups) {
    await prisma.menuItem.create({
      data: {
        category: 'Lunch & Dinner',
        subcategory: 'Soups',
        name: item.name,
        carbServings: item.carb_servings,
        available: true,
      },
    });
  }

  // Salads
  for (const item of menuData.menu.lunch_dinner.entree_salad_plates) {
    const menuItem = await prisma.menuItem.create({
      data: {
        category: 'Lunch & Dinner',
        subcategory: 'Salads',
        name: item.name,
        description: item.description,
        carbServings: item.carb_servings,
        available: true,
      },
    });

    if (item.protein_options) {
      for (const option of item.protein_options) {
        await prisma.menuItemOption.create({
          data: {
            menuItemId: menuItem.id,
            optionName: option,
            optionType: 'protein',
            additionalCarbs: 0,
          },
        });
      }
    }
  }

  // Grill Items
  for (const item of menuData.menu.lunch_dinner.from_our_grill) {
    const menuItem = await prisma.menuItem.create({
      data: {
        category: 'Lunch & Dinner',
        subcategory: 'Grill',
        name: item.name,
        carbServings: item.carb_servings,
        available: true,
      },
    });

    if (item.options) {
      for (const option of item.options) {
        await prisma.menuItemOption.create({
          data: {
            menuItemId: menuItem.id,
            optionName: option,
            optionType: 'customization',
            additionalCarbs: 0,
          },
        });
      }
    }
  }

  // Pizza
  for (const item of menuData.menu.lunch_dinner.pizza) {
    await prisma.menuItem.create({
      data: {
        category: 'Lunch & Dinner',
        subcategory: 'Pizza',
        name: item.name,
        carbServings: item.carb_servings,
        available: true,
      },
    });
  }

  // Side Dishes
  for (const item of menuData.menu.lunch_dinner.side_dishes) {
    await prisma.menuItem.create({
      data: {
        category: 'Lunch & Dinner',
        subcategory: 'Sides',
        name: item.name,
        carbServings: item.carb_servings,
        available: true,
      },
    });
  }

  // Desserts - Regular
  for (const [subcategory, items] of Object.entries(menuData.menu.lunch_dinner.desserts.regular)) {
    for (const item of items as any[]) {
      await prisma.menuItem.create({
        data: {
          category: 'Desserts',
          subcategory: subcategory.charAt(0).toUpperCase() + subcategory.slice(1),
          name: item.name,
          carbServings: item.carb_servings,
          available: true,
        },
      });
    }
  }

  // Beverages
  console.log('📝 Seeding Beverages...');

  // Milk
  for (const item of menuData.menu.beverages.milk) {
    await prisma.menuItem.create({
      data: {
        category: 'Beverages',
        subcategory: 'Milk',
        name: item.name,
        carbServings: item.carb_servings,
        available: true,
      },
    });
  }

  // Juice
  for (const item of menuData.menu.beverages.juice) {
    const menuItem = await prisma.menuItem.create({
      data: {
        category: 'Beverages',
        subcategory: 'Juice',
        name: item.name,
        carbServings: item.carb_servings,
        available: true,
      },
    });

    if (item.options) {
      for (const option of item.options) {
        await prisma.menuItemOption.create({
          data: {
            menuItemId: menuItem.id,
            optionName: option,
            optionType: 'variant',
            additionalCarbs: 0,
          },
        });
      }
    }
  }

  // Hot Beverages
  for (const item of menuData.menu.beverages.hot_beverages) {
    const menuItem = await prisma.menuItem.create({
      data: {
        category: 'Beverages',
        subcategory: 'Hot Beverages',
        name: item.name,
        carbServings: item.carb_servings || (item.types ? item.types[0].carb_servings : 0),
        available: true,
      },
    });

    if (item.options) {
      for (const option of item.options) {
        await prisma.menuItemOption.create({
          data: {
            menuItemId: menuItem.id,
            optionName: option,
            optionType: 'variant',
            additionalCarbs: 0,
          },
        });
      }
    }

    if (item.types) {
      for (const type of item.types) {
        await prisma.menuItemOption.create({
          data: {
            menuItemId: menuItem.id,
            optionName: type.name,
            optionType: 'variant',
            additionalCarbs: type.carb_servings,
          },
        });
      }
    }
  }

  // Create demo patient
  console.log('📝 Creating demo patient...');
  await prisma.patient.create({
    data: {
      patientId: 'DEMO001',
      email: 'demo@vagourmet.com',
      password: '$2b$10$YourHashedPasswordHere', // 'password' hashed
      firstName: 'John',
      lastName: 'Doe',
      roomNumber: '123A',
      phoneExtension: '1234',
      maxCarbsPerMeal: 6,
      dietaryRestrictions: [],
    },
  });

  console.log('✅ Seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
