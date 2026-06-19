import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { UsersService } from '../users/users.service';
import { UserRole } from '@ap-tourism/shared-types';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const usersService = app.get(UsersService);

  const adminEmail = 'admin@aptourism.in';
  
  try {
    const existingAdmin = await usersService.findByEmail(adminEmail);
    if (!existingAdmin) {
      await usersService.create({
        firstName: 'Super',
        lastName: 'Admin',
        email: adminEmail,
        password: 'AdminPassword123!',
        phone: '9999999999',
        role: UserRole.SUPER_ADMIN,
        isVerified: true
      });
      console.log('Admin user seeded successfully!');
    } else {
      console.log('Admin user already exists.');
    }
  } catch (err) {
    console.error('Error seeding admin:', err);
  }

  await app.close();
}

bootstrap();
