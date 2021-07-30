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
    operationKind:string;

    @Column({nullable:true})
    operationDay:Date;

    @Column({nullable:true})
    hospital:string;

    @Column({nullable:true})
    metastasis:number;

    @Column({nullable:true})
    anticancer:number;

    @Column({nullable:true})
    radiation:number;

    @Column({nullable:true})
    disease:string;

    @Column({nullable:true})
    mealDecreasing:number;

    @Column({nullable:true})
    loseWeight:number;

    @Column({nullable:true})
    outingOK:number;

    @Column({nullable:true})
    severePain:number;

    @Column({nullable:true})
    medicineMentalIllness:number;

    @Column({nullable:true})
    mealPreparing:number;

    @OneToOne(() => Patient, patient => patient.report)
    @JoinColumn()
    patient: Patient;
}