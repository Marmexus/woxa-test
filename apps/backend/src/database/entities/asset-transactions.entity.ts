import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from './base.entity';
import { Users } from './users.entity';

export enum TransactionType {
  ADJUSTMENT = 'adjustment',
  BUY = 'buy',
}

@Entity()
export class AssetTransactions extends BaseEntity {
  @Column({ type: 'varchar', length: 10 })
  symbol: string;

  @Column({ type: 'decimal', precision: 18, scale: 8 })
  quantity: string;

  @Column({ type: 'decimal', precision: 18, scale: 8 })
  price_on_purchase: string;

  @Column({ type: 'enum', enum: TransactionType, default: TransactionType.BUY })
  transaction_type: TransactionType;

  @Column({ type: 'int' })
  user_id: number;

  @ManyToOne(() => Users, (user) => user.asset_transactions, {
    nullable: false,
  })
  @JoinColumn({ name: 'user_id' })
  user: Users;
}
