import { CoreEntity } from 'src/common/entities/core.entity';
import { Column, Entity } from 'typeorm';

@Entity()
export default class Memo extends CoreEntity {
  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  disease: string;

  @Column({ nullable: true })
  hospital: string;

  @Column({ nullable: true })
  memo: string;

  @Column({ nullable: true })
  date: Date;
}
