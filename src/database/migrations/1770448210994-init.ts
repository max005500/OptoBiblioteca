import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1770448210994 implements MigrationInterface {
    name = 'Init1770448210994'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "readers" ("id" SERIAL NOT NULL, "name" text NOT NULL, "email" text NOT NULL, "creted_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "books_isbn" text NOT NULL, CONSTRAINT "PK_4564309186c3e23496d65a80b4d" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "books" ("ISBN" text NOT NULL, "name" text NOT NULL, "available" integer NOT NULL, "autor" text NOT NULL, "creted_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_daaf43033f8883943d0734e6743" UNIQUE ("name"), CONSTRAINT "PK_a5dcb40d5802b60362ff72d62d1" PRIMARY KEY ("ISBN"))`);
        await queryRunner.query(`CREATE TABLE "admins" ("id" SERIAL NOT NULL, "name" text NOT NULL, "email" text NOT NULL, "password" text NOT NULL, "role" text NOT NULL, "creted_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_051db7d37d478a69a7432df1479" UNIQUE ("email"), CONSTRAINT "PK_e3b38270c97a854c48d2e80874e" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "readers" ADD CONSTRAINT "FK_0cb8c2e2c70b6268ca917735a6a" FOREIGN KEY ("books_isbn") REFERENCES "books"("ISBN") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "readers" DROP CONSTRAINT "FK_0cb8c2e2c70b6268ca917735a6a"`);
        await queryRunner.query(`DROP TABLE "admins"`);
        await queryRunner.query(`DROP TABLE "books"`);
        await queryRunner.query(`DROP TABLE "readers"`);
    }

}
