import { CoreEntity } from 'src/common/entities/core.entity';
import { Column, Entity } from 'typeorm';

class ColumnStringArrayTransformer {
  to(data): string[] {
    if (data instanceof Array) {
      return data;
    } else if (data == null || data == [] || data == '') {
      return [];
    } else {
      return data.split(',');
    }
  }
  from(data: string[]): string[] {
    return data;
  }
}

@Entity()
export default class MediCare extends CoreEntity {
  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  date: Date;

  @Column('text', {
    nullable: true,
    array: true,
    transformer: new ColumnStringArrayTransformer(),
  })
  plan: string[];
}
