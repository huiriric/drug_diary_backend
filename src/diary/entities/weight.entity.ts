import { CoreEntity } from "src/common/entities/core.entity";
import { Column, Double, Entity } from "typeorm";

@Entity()
export default class Weight extends CoreEntity {

  @Column()
  date: Date;

  @Column('int')
  hour: number;

  @Column('int')
  minute: number;

  @Column('numeric')
  weight: number;
}