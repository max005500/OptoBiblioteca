import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { CreateReadersDto } from './dto/readers-user.dto';
import { UpdateReaderDto } from './dto/update-readers.dto';
import { Readers } from 'src/database/entities/reader.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class ReadersService {
  constructor(
    @InjectRepository(Readers) private userRepo: Repository<Readers>,
  ) {}
  async create(createUserDto: CreateReadersDto) {
    try {
      // const user = this.userRepo.create(createUserDto);
      const reader = await this.userRepo.save({...createUserDto,Book:{isbn: createUserDto.bookIsbn} });
      return reader;
    } catch (err) {
      throw new InternalServerErrorException(
        'ocurrio un error mira la terminal para mas informacion',
      );
    }
  }

  async findAll() {
    return await this.userRepo.find();
  }

  async findOne(id: number) {
    const userSt = await this.userRepo.findOneBy({ id: id });
    if (!userSt) throw new NotFoundException(`user with id: ${id} not exist`);

    return userSt;
  }

  async findOneByEmail(email: string) {
    const userSt = await this.userRepo.findOneBy({ email: email });
    if (!userSt)
      throw new NotFoundException(`user with email: ${email} not exist`);

    return userSt;
  }

  async update(id: number, updateUserDto: UpdateReaderDto) {
    try {
      const userSt = await this.userRepo.preload({ id: id, ...updateUserDto });
      if (!userSt) throw new NotFoundException(`user with id: ${id} not exist`);
      await this.userRepo.save(userSt);
      return userSt;
    } catch (err) {
      console.error(err.data);
      throw new InternalServerErrorException(
        'ocurrio un error mira la terminal para mas informacion',
      );
    }
  }

  async remove(id: number) {
    const userSt = await this.findOne(id);
    await this.userRepo.remove(userSt);
    return { message: 'objeto borrado exitosamente' };
  }
}
