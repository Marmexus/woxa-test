import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from './base.entity';
import { Users } from './users.entity';

@Entity()
export class AssetTransactions extends BaseEntity {
  @Column({ type: 'varchar', length: 10 })
  symbol: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  quantity: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price_on_purchase: string;

  @Column({ type: 'int' })
  user_id: number;

  @ManyToOne(() => Users, (user) => user.asset_transactions, {
    nullable: false,
  })
  @JoinColumn({ name: 'user_id' })
  user: Users;
}
