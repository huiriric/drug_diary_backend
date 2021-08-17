import { Column, Double, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { CoreEntity } from "src/common/entities/core.entity";
import Patient from "../../patient/entities/patient.entity";
import Medicine from "./medicine.entity";
import Symptom from "./symptom.entity";
   
@Entity()
export default class Report extends CoreEntity{

    @OneToOne(() => Patient, patient => patient.report)
    @JoinColumn()
    patient: number;

    @OneToMany(() => Medicine, medicine => medicine.report)
    @JoinColumn()
    medicine: number[];

    @OneToMany(() => Symptom, symptom => symptom.report)
    @JoinColumn()
    symptom: number[];

    @Column({nullable:true})
    etc:string;

}