import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  ParseIntPipe,
  Put,
  UseGuards,
} from '@nestjs/common';
import { ReadersService } from './readers.service';
import { UpdateReaderDto } from './dto/update-readers.dto';
import { CreateReadersDto } from './dto/readers-user.dto';
import { Public } from 'src/auth/decorator/public.decorator';
import { JwtguardGuard } from 'src/auth/guard/jwtguard.guard';
import { ApiTags } from '@nestjs/swagger';

@ApiTags("Readers")
@UseGuards(JwtguardGuard)
@Controller('readers')
export class ReadersController {
  constructor(private readonly userService: ReadersService) {}

  @Public()
  @Post()
  create(@Body() createUserDto: CreateReadersDto) {
    return this.userService.create(createUserDto);
  }

  @Get()
  findAll() {
    return this.userService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.userService.findOne(id);
  }


  @Public()
  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateReaderDto,
  ) {
    return this.userService.update(id, updateUserDto);
  }

  @Public()
  @Put(':email')
  updateById(
    @Param('email') email: string,
    @Body() updateUserDto: UpdateReaderDto,
  ) {
    return this.userService.updateByEmail(email, updateUserDto);
  }


  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.userService.remove(id);
  }
}
