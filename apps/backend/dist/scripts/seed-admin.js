"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("../app.module");
const users_service_1 = require("../users/users.service");
const shared_types_1 = require("@ap-tourism/shared-types");
async function bootstrap() {
    const app = await core_1.NestFactory.createApplicationContext(app_module_1.AppModule);
    const usersService = app.get(users_service_1.UsersService);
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
                role: shared_types_1.UserRole.SUPER_ADMIN,
                isVerified: true
            });
            console.log('Admin user seeded successfully!');
        }
        else {
            console.log('Admin user already exists.');
        }
    }
    catch (err) {
        console.error('Error seeding admin:', err);
    }
    await app.close();
}
bootstrap();
//# sourceMappingURL=seed-admin.js.map