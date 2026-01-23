import { Column, Entity, OneToMany } from 'typeorm';
import { BaseEntity } from './base.entity';
import { AssetTransactions } from './asset-transactions.entity';

@Entity()
export class Users extends BaseEntity {
  @Column({ type: 'varchar', length: 255, unique: true })
  username: string;

  @Column({ type: 'varchar', length: 255, select: false })
  password: string;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @OneToMany(() => AssetTransactions, (at) => at.user)
  asset_transactions: AssetTransactions[];
}
