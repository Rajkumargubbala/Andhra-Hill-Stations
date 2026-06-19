import { Controller, Get, Patch, Param, Body, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  async getAllUsers() {
    return this.usersService.findAll();
  }

  @Patch(':id/vendor-status')
  async updateVendorStatus(
    @Param('id') id: string,
    @Body('status') status: string,
  ) {
    return this.usersService.updateVendorStatus(id, status);
  }
}
