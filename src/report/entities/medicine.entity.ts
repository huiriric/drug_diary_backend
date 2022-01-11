import {
  Column,
  Double,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { CoreEntity } from 'src/common/entities/core.entity';
import Patient from '../../patient/entities/patient.entity';
import Report from './report.entity';

@Entity()
export default class Medicine extends CoreEntity {
  @Column({ nullable: true })
  name: string;

  @Column({ nullable: true })
  code: string;

  @Column({ nullable: true }) // ex) 6h(6시간), 2d(2일), 1w(1주)
  takingTerm: string;

  @Column({ nullable: true }) // ex) 3ml(3ml 리터)
  dose: string;

  @Column({ nullable: true })
  takingStartDay: Date;

  @Column({ nullable: true })
  takingEndDay: Date;

  @ManyToOne(() => Report, (report) => report.medicine) // Not working
  report: Report;
}
