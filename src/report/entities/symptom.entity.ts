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
export default class Symptom extends CoreEntity {
  @Column({ nullable: true })
  name: string;

  @Column({ nullable: true }) // ex) 1: 사망, 2: 생명 위협, 3:입원, 입원기간 연장, 4:불구, 기능저하, 5: 선천적 기형, 이상 6: 기타 중대한 의학적 상황
  damage: number;

  @Column({ nullable: true })
  symptomStartDay: Date;

  @Column({ nullable: true }) // ex) 12h(12시간), 3d(3일), 2w(2주), 1m(1달)
  symptomTerm: string;

  // @Column({nullable:true})
  // takingEndDay:Date;

  @Column({ nullable: true })
  firstNoticeDay: Date;

  @Column({ nullable: true })
  progress: string;

  @ManyToOne(() => Report, (report) => report.symptom) // Not working
  report: Report;

  @Column({ nullable: true })
  code: string;
}
