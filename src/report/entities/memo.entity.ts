import { CoreEntity } from 'src/common/entities/core.entity';
import { Column, Entity } from 'typeorm';

@Entity()
export default class Memo extends CoreEntity {
  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  disease: string;

  @Column({ nullable: true })
  symptom: string;

  @Column({ nullable: true })
  hospital: string;

  @Column({ nullable: true })
  taking: string;

  @Column({ nullable: true })
  cycle: number;

  @Column({ nullable: true })
  unit: string;

  @Column({ nullable: true })
  drugstore: string;

  @Column({ nullable: true })
  memo: string;

  @Column({ nullable: true })
  date: Date;
}
