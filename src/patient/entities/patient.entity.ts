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
import Report from '../../report/entities/report.entity';

@Entity()
export default class Patient extends CoreEntity {
  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  birthYear: string;

  @Column({ nullable: true })
  gender: string;

  @Column({ nullable: true, type: 'numeric' })
  height: number;

  @Column({ nullable: true, type: 'numeric' })
  weight: number;

  @Column({ nullable: true })
  currentDisease: string;

  @Column({ nullable: true })
  pastUsedMedicine: string;

  @Column({ nullable: true })
  pastOccurredSideEffect: string;

  @Column({ nullable: true })
  MedicineRetaking: string;

  @Column({ nullable: true })
  sideEffectRetaking: string;

  @Column({ nullable: true })
  whetherSideEffect: number;

  @OneToOne(() => Report, (report) => report.patient)
  @JoinColumn()
  report: number;
}

@Entity()
export class PatientInfo extends CoreEntity {
  @Column({ nullable: true })
  name: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  password: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  birthYear: number;

  @Column({ nullable: true })
  birthMonth: number;

  @Column({ nullable: true })
  birthDay: number;

  @Column({ nullable: true })
  gender: string;

  @Column({ nullable: true, type: 'numeric' })
  height: number;

  @Column({ nullable: true, type: 'numeric' })
  weight: number;

  @Column({ nullable: true })
  highpress: boolean;

  @Column({ nullable: true })
  diabetes: boolean;

  @Column({ nullable: true })
  lipidemia: boolean;

  @Column({ nullable: true })
  token: string;

  @Column({ nullable: true })
  noticheck: boolean;

  @Column({ nullable: true })
  currentDisease: string;

  @Column({ nullable: true })
  kakaoId: string

}

@Entity()
export class Notify extends CoreEntity {
  @Column({ nullable: true })
  title: string;

  @Column({ nullable: true })
  content: string;
}
