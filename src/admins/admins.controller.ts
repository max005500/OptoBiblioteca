import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  UseGuards,
  Put,
  ParseIntPipe,
} from '@nestjs/common';

import { Public } from 'src/auth/decorator/public.decorator';
import { JwtguardGuard } from 'src/auth/guard/jwtguard.guard';
import { AdminsService } from './admins.service';
import { CreateAdminDto } from './dto/create-admin.dto';
import { UpdateAdminDto } from './dto/update-admin.dto';
import { Role } from 'src/auth/models/roles.model';
import { Roles } from 'src/auth/decorator/roles.decorator';
import { RolesGuard } from 'src/auth/guard/roles.guard';
import { ApiTags } from '@nestjs/swagger';

@UseGuards(JwtguardGuard,RolesGuard)
@ApiTags("admin")
@Controller('admin')
export class AdminsController {
  constructor(private readonly userService: AdminsService) {}

  @Roles(Role.ADMIN)
  @Post()
  create(@Body() createUserDto: CreateAdminDto) {
    return this.userService.create(createUserDto);
  }

  @Roles(Role.ADMIN)
  @Get()
  findAll() {
    return this.userService.findAll();
  }

  @Roles(Role.ADMIN)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.userService.findOne(id);
  }

  @Roles(Role.ADMIN)
  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateAdminDto,
  ) {
    return this.userService.update(id, updateUserDto);
  }

  @Roles(Role.ADMIN)
  @Delete(':id')
  remove(
    @Param('id', ParseIntPipe) id: number,
 ) {
    return this.userService.remove(id);
  }
}