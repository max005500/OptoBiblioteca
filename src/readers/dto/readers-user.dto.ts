import { IsEmail, IsNotEmpty, IsString } from "class-validator"

export class CreateReadersDto {
    @IsString()
    name: string

    @IsEmail()
    email: string

    @IsNotEmpty()
    @IsString()
    bookIsbn: string 
}
