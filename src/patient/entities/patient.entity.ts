import { Column, Double, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { CoreEntity } from "src/common/entities/core.entity";
import { Report } from "./report.entity";

@Entity()
export default class Patient extends CoreEntity{
    @Column()
    name:string;

    @Column()
    userId:string;

    @Column({nullable:true})
    pass:string;

    @Column({nullable:true})
    mobileNum:string;

    @Column({type:'date' , nullable:true})
    birth:Date;

    @Column({nullable:true})
    gender:string;

    @OneToOne(() => Report, report => report.patient)
    @JoinColumn()
    report:number;
}