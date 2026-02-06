import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { CreateAdminDto } from './dto/create-admin.dto';
import { UpdateAdminDto } from './dto/update-admin.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Admins } from 'src/database/entities/admins.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AdminsService {
  constructor(@InjectRepository(Admins) private userRepo: Repository<Admins>) {}

  async create(createUserDto: CreateAdminDto) {
    try {
      const user = this.userRepo.create(createUserDto);
      const hashPass = await bcrypt.hash(user.password, 10);
      user.password = hashPass;
      await this.userRepo.save(user);
      return user;
    } catch (err) {
      console.error(err);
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

  async update(id: number, updateUserDto: UpdateAdminDto) {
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
