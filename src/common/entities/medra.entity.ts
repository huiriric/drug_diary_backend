import { Column, Entity } from "typeorm";
import { CoreEntity } from "./core.entity";


@Entity()
export class MedraCode extends CoreEntity {
  @Column({ nullable: true })
  m_code: number;

  @Column({ nullable: true })
  e_llt: string;

  @Column({ nullable: true })
  k_llt: string;
  
}