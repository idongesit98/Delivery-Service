import {Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn, UpdateDateColumn} from 'typeorm'

export type OutboxStatus = 'PENDING' | 'PUBLISHED' | 'FAILED';

@Entity('outbox_messages')
@Index(['status','created_at'])
export class OutboxMessage {
    @PrimaryGeneratedColumn('uuid')
    id: string

    @Column()
    aggregateId: string

    @Column()
    aggregateType: string

    @Column()
    eventType: string

    @Column()
    exchange: string

    @Column()
    routingKey: string

    @Column({type: 'jsonb'})
    payload: Record<string,unknown>;

    @Column({type: 'varchar', default: 'PENDING'})
    status: OutboxStatus

    @Column({type: 'int', default: 0})
    attempts: number;

    @Column({type: 'int', default: 0})
    lastError: string | null;

    @Column({nullable: true})
    publishedAt: Date | null;

    @CreateDateColumn()
    createdAt: Date

    @UpdateDateColumn()
    updatedAt: Date | null;
}