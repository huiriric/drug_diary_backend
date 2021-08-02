import { Column, Double, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { CoreEntity } from "src/common/entities/core.entity";
import Patient from "./patient.entity";

@Entity()
export class Report extends CoreEntity{
   
    @Column({nullable:true})
    height:number;

    @Column({nullable:true})
    weight:number;

    @Column({nullable:true})
    medicineName:string;

    @Column({nullable:true})
    takingTerm:Date;

    @Column({nullable:true})
    dose:Date;

    @Column({nullable:true})
    takingStartDay:Date;

    @Column({nullable:true})
    takingEndDay:Date;

    @OneToOne(() => Patient, patient => patient.report)
    @JoinColumn()
    patient: Patient;
}