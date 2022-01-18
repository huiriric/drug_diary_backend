import { CoreEntity } from 'src/common/entities/core.entity';
import { Column, Entity } from 'typeorm';

@Entity()
export default class Taking extends CoreEntity {
  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  taking: string;

  @Column({ nullable: true })
  date: Date;

  @Column({ nullable: true })
  cycle: number;

  @Column({ nullable: true })
  memo: string;
}
