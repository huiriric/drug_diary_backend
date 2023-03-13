import { CoreEntity } from "src/common/entities/core.entity";
import { Column, Double, Entity } from "typeorm";

@Entity()
export default class Dyslipidemia extends CoreEntity {

  @Column({ nullable: true })
  email: string;

  @Column()
  date: Date;

  @Column('int')
  hour: number;

  @Column('int')
  minute: number;

  @Column()
  cholesterol: number;

  @Column()
  neutralFat: number;

  @Column()
  LDL: number;

  @Column()
  HDL: number;

  @Column({nullable: true})
  memo: string;
}