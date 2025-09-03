import { CoreEntity } from "src/common/entities/core.entity";
import { Column, Entity } from "typeorm";


@Entity()
export class MedraCode extends CoreEntity {
  @Column({ nullable: true })
  m_code: number;

  @Column({ nullable: true })
  e_llt: string;

  @Column({ nullable: true })
  k_llt: string;

  @Column({ nullable: true })
  search: string;
  
}