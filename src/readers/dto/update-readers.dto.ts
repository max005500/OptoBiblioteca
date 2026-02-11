import { PartialType } from '@nestjs/swagger';
import { CreateReadersDto } from './readers-user.dto';

export class UpdateReaderDto extends PartialType(CreateReadersDto) {}
