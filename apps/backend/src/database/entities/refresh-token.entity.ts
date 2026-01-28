import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class RefreshToken {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  token: string;

  @Column({ type: 'int' })
  user_id: number;

  @Column({ type: 'timestamp', nullable: true })
  revoke_at: Date;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;
}
