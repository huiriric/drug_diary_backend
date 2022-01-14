import { CoreEntity } from 'src/common/entities/core.entity';
import { Column, Entity } from 'typeorm';

@Entity()
export default class Prescription extends CoreEntity {
  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  prescription: string;

  @Column({ nullable: true })
  date: Date;
}
