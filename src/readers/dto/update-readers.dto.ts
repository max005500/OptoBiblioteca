import { PartialType } from '@nestjs/mapped-types';
import { CreateReadersDto } from './readers-user.dto';

export class UpdateReaderDto extends PartialType(CreateReadersDto) {}
