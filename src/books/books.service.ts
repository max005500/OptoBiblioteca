import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { Books } from 'src/database/entities/book.entity';
import { BooksFilterDto } from 'src/common/filters.dto';

// clase injectable de book service(Modelo Vista Controlador)
@Injectable()
export class BooksService {
  constructor(
    @InjectRepository(Books)
    private books: Repository<Books>, // <-- injeccion de entidad de base de datos con TypeOrm(Mirar importaciones)
  ) {}

  /*
Find All, genera una llamada a la base de datos para extraer 10
libros de la base de datos y asi no generar un JSON muy Grande
*/
  async findAll(filter: BooksFilterDto) {
    const { limit = 10, offset = 1 } = filter;
    const books = await this.books
      .findAndCount({
        order: {
          ISBN: 'ASC',
        },
        take: limit,
        skip: limit * (offset - 1),
      })
      .catch(() => {
        throw new InternalServerErrorException(` not found`);
      });
    return books;
  }
  /*
Find One, muestra un solo libro y tambien todos los que lo han solicitado (se recomienda eliminar el numero de solicitantes despues de un tiempo)
*/
  async findOne(ISBN: string) {
    const books = await this.books // find material
      .findOneOrFail({
        relations: { readers: true },
        where: { ISBN },
        cache: true,
      })
      .catch(() => {
        throw new NotFoundException(`Book ISBN: ${ISBN}  not found`);
      });
    return books;
  }
  /*
Crate, agrega un nuevo libro a la base de datos
*/
  async create(createBooksDto: CreateBookDto) {
    const newBooks = this.books.create(createBooksDto);
    return await this.books.save(newBooks).catch((erro) => {
      throw new InternalServerErrorException(erro);
    });
  }
  /*
 actualiza informacion de un libro(especificamente si alguien lo pidio o no)
*/

  async updateBooks(ISBN: string, updateBookDto: UpdateBookDto) {

    const updateBook = await this.books
      .findOneOrFail({ where: { ISBN }, relations: { readers: true } })
      .catch(() => {
        throw new NotFoundException(`Books ISBN: ${ISBN} not found`);
      });

    this.books.merge(updateBook, updateBookDto);
    return this.books.save(updateBook).catch((erro) => {
      throw new InternalServerErrorException(erro.detail);
    });
  }

  /*
 elimina un libro que ya no este
*/
  async removeBoook(ISBN: string) {
    const index = await this.books
      .findOneOrFail({ where: { ISBN } })
      .catch(() => {
        throw new NotFoundException(`Books ISBN: ${ISBN} not found`);
      });
    return this.books.remove(index).catch((erro) => {
      throw new InternalServerErrorException(erro.detail);
    });
  }
}
