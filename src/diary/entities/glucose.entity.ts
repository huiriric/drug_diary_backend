import { CoreEntity } from "src/common/entities/core.entity";
import { Column, Double, Entity } from "typeorm";

@Entity()
export default class Glucose extends CoreEntity {

  @Column({ nullable: true })
  email: string;

  @Column()
  date: Date;

  @Column('int')
  hour: number;

  @Column('int')
  minute: number;

  @Column()
  glucose_value: string;

  @Column('numeric')
  glucose: number;

  @Column({nullable: true})
  memo: string;
}