import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  CreateDateColumn,
  OneToMany,
  Index,
  PrimaryColumn,
} from 'typeorm';
import { Readers } from './reader.entity';

@Entity({ name: 'books' })
export class Books {
  @PrimaryColumn({ type: 'text', nullable: false, unique: true})
  ISBN: string;

  @Column({ type: 'text', nullable: false, unique: true})
  name: string;

  @Column({ type: 'int', nullable: false, unique: false})
  available: number;

  @Column({ type: 'text', nullable: false, unique: false})
  autor: string;

  @OneToMany(() => Readers,(req) => req.book,{cascade:true })
  readers?: Readers[];

  @CreateDateColumn({
    select: false,
    name: 'creted_at',
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP',
  })

  createAt: string;
  @UpdateDateColumn({
    select: false,
    name: 'updated_at',
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP',
  })
  updateAt: string;
}
