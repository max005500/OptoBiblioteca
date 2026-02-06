import { Exclude } from 'class-transformer';
import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
@Entity({ name: 'admins' })
export class Admins {
    @PrimaryGeneratedColumn()
    id: number

    @Column({type: 'text',nullable: false, unique: false})
    name: string

    @Column({type: 'text',nullable: false, unique: true})
    email: string

    @Column({type: 'text',nullable: false, unique: false})
    @Exclude()
    password: string;


    @Column({type: 'text',nullable: false, unique: false})
    @Exclude()
    role: string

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

