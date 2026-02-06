import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Books } from './book.entity';

@Entity({ name: 'readers' })
export class Readers {
    @PrimaryGeneratedColumn()
    id: number

    @Column({type: 'text',nullable: false, unique: false})
    name: string

    @Column({type: 'text',nullable: false, unique: false})
    email: string

    @ManyToOne(()=> Books,(books) => books.readers,{nullable: false})
    @JoinColumn({name: "books_isbn"})
    book: Books


    @CreateDateColumn({
    select: false,
    name: 'creted_at',
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP',
    })
    createAt: string;
}

