import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  Put,
} from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { BooksFilterDto } from 'src/common/filters.dto';
import { JwtguardGuard } from 'src/auth/guard/jwtguard.guard';
import { Public } from 'src/auth/decorator/public.decorator';
import { ApiTags } from '@nestjs/swagger';

@UseGuards(JwtguardGuard)
@ApiTags("Books")
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Post()
  create(@Body() createBookDto: CreateBookDto) {
    return this.booksService.create(createBookDto);
  }
  @Get()
  findAll(@Query() paginationDto: BooksFilterDto) {
    return this.booksService.findAll(paginationDto);
  }

  @Public()
  @Get(':ISBN')
  findOne(@Param('ISBN') id: string) {
    return this.booksService.findOne(id);
  }

  @Public()
  @Put(':ISBN')
  update(@Param('ISBN') id: string, @Body() updateBookDto: UpdateBookDto) {
    return this.booksService.updateBooks(id, updateBookDto);
  }

  @Delete(':ISBN')
  remove(@Param('ISBN') id: string) {
    return this.booksService.removeBoook(id);
  }
}
