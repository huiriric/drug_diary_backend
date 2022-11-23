import { CoreEntity } from "src/common/entities/core.entity";
import { Column, Double, Entity } from "typeorm";

@Entity()
export default class Pressure extends CoreEntity {

  @Column({ nullable: true })
  email: string;

  @Column()
  date: Date;

  @Column('int')
  hour: number;

  @Column('int')
  minute: number;

  @Column('numeric')
  highpressure: number;

  @Column('numeric')
  lowpressure: number;

  @Column({nullable: true})
  memo: string;
}