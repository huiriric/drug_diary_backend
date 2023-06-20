import { ApiProperty } from "@nestjs/swagger";
import { timestamp } from "rxjs";
import { CoreEntity } from "src/common/entities/core.entity";
import { Column, Entity, Timestamp } from "typeorm";


@Entity()
export default class Schedule extends CoreEntity {

  @Column()
  email: string;

  @Column()
  drug: string;

  @Column({ nullable: true })
  drugImage: string;

  @Column({ nullable: true })
  drugCode: string;

  @Column({ type: 'date', nullable: true })
  startday: Date;

  @Column({ type: 'date', nullable: true })
  day: Date;

  @Column()
  period: number;

  @Column()
  number: number;

  @Column()
  cycle: string;

  @Column('boolean', { array: true, nullable: true })
  week: boolean[];

  // @Column('timestamp without time zone', {array: true, nullable: true})
  // time: Timestamp[];

  @Column('int', { array: true, nullable: true })
  hours: number[];

  @Column('int', { array: true, nullable: true })
  minutes: number[];

  @Column('boolean', { array: true, nullable: true })
  alarm: boolean[];

  @Column('boolean', { array: true, nullable: true })
  check: boolean[];

  @Column()
  color: string;
}

@Entity()
export class medicineApi extends CoreEntity {
  @Column({nullable: true})
  name: string;

  @Column({nullable: true})
  image: string;
}