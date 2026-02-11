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
    @InjectRepository(Readers) private readerRepo: Repository<Readers>,
  ) {}
  async create(createUserDto: CreateReadersDto) {
    try {
      // const user = this.userRepo.create(createUserDto);
      const reader = await this.readerRepo.save({
        ...createUserDto,
        book: {ISBN: createUserDto.bookIsbn}
      })

      return reader;

    } catch (err) {
      throw new InternalServerErrorException(
        'ocurrio un error mira la terminal para mas informacion',
      );
    }
  }

  async findAll() {
    return await this.readerRepo.find();
  }

  async findOne(id: number) {
    const userSt = await this.readerRepo.findOneBy({ id: id });
    if (!userSt) throw new NotFoundException(`user with id: ${id} not exist`);

    return userSt;
  }

  async findOneByEmail(email: string) {
    const userSt = await this.readerRepo.findOneBy({ email: email });
    if (!userSt)
      throw new NotFoundException(`user with email: ${email} not exist`);

    return userSt;
  }
  async updateByEmail(email, updateUserDto: UpdateReaderDto) {
    try {

      const userSt = await this.findOneByEmail(email);
      if (!userSt) throw new NotFoundException(`user with email: ${email} not exist`);
      this.readerRepo.merge(userSt,updateUserDto)
      return await this.readerRepo.save(userSt);

    } catch (err) {
      console.error(err.data);
      throw new InternalServerErrorException(
        'ocurrio un error mira la terminal para mas informacion',
      );
    }
  }


  async update(id: number, updateUserDto: UpdateReaderDto) {
    try {
      const userSt = await this.readerRepo.preload({ id: id, ...updateUserDto });
      if (!userSt) throw new NotFoundException(`user with id: ${id} not exist`);

      this.readerRepo.merge(userSt,updateUserDto)

      return await this.readerRepo.save(userSt);

    } catch (err) {
      console.error(err.data);
      throw new InternalServerErrorException(
        'ocurrio un error mira la terminal para mas informacion',
      );
    }
  }

  async remove(id: number) {
    const userSt = await this.findOne(id);
    await this.readerRepo.remove(userSt);
    return { message: 'objeto borrado exitosamente' };
  }
}
