import { CoreEntity } from 'src/common/entities/core.entity';
import { Column, Entity } from 'typeorm';

@Entity()
export default class MediCare extends CoreEntity {
  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  date: Date;

  @Column({ nullable: true })
  plan: string;
}
