import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateBookDto {

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNumber()
  available: number;

  @IsString()
  @IsNotEmpty()
  autor: string;

  @IsString()
  @IsNotEmpty()
  ISBN: string;

}
