import { CoreEntity } from "src/common/entities/core.entity";
import { Column, Double, Entity } from "typeorm";

@Entity()
export default class Weight extends CoreEntity {

  @Column({ nullable: true })
  email: string;

  @Column({nullable: true})
  date: Date;

  @Column({nullable: true, type: 'int'})
  hour: number;

  @Column({nullable: true, type: 'int'})
  minute: number;

  @Column({nullable: true, type: 'numeric'})
  weight: number;

  @Column({nullable: true})
  memo: string;
}