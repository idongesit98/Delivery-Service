import {Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn} from 'typeorm';
import {Delivery} from "@modules/entities/delivery.entity";
import {DeliveryEventType} from "@common/utils/enums";

@Entity('delivery_events')
@Index(['deliveryId','createdAt'])
export class DeliveryEvent {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    deliveryId: string

    @ManyToOne(() => Delivery, (d) => d.events, {onDelete: 'CASCADE'})
    @JoinColumn({name: 'deliveryId'})
    delivery: Delivery

    @Column({type: 'enum', enum:DeliveryEventType})
    eventType: DeliveryEventType;

    @Column({type: 'jsonb', nullable: true})
    payload: Record<string, unknown> | null;

    @Column({nullable: true})
    actorId: string | null;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}