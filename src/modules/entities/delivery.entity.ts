import {Column, CreateDateColumn, Entity, Index, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn} from 'typeorm';
import {DeliveryStatus} from "@common/utils/enums";
import {DeliveryEvent} from "@modules/entities/delivery-event.entity";

@Entity('deliveries')
@Index(['orderId'])
@Index(['status'])
@Index(['riderId'])
export class Delivery {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({unique: true})
    orderId: string;

    @Column({nullable: true})
    riderId: string | null;

    @Column({nullable: true})
    customerId: string;

    @Column()
    pickupAddress: string;

    @Column()
    dropOffAddress: string;

    @Column({type: 'decimal', precision: 9,scale: 6, nullable: true})
    pickupLat: number | null;

    @Column({type: 'decimal', precision: 9,scale: 6, nullable: true})
    pickupLng: number | null;

    @Column({type: 'decimal', precision: 9,scale: 6, nullable: true})
    dropOffLat: number | null;

    @Column({type: 'decimal', precision: 9,scale: 6, nullable: true})
    dropOffLng: number | null;

    @Column({type: 'enum', enum: DeliveryStatus,default: DeliveryStatus.PENDING})
    status: DeliveryStatus;

    @Column({nullable: true})
    estimatedDeliveryTime: Date | null;

    @Column({ nullable: true})
    actualDeliveryTime: Date | null;

    @Column({nullable: true, type: 'text'})
    failureReason: string | null;

    @Column({type: 'int', default: 0})
    retryCount: number;

    @Column({type: 'jsonb', nullable: true})
    metadata: Record<string, unknown> | null;

    @OneToMany(() => DeliveryEvent, (e) => e, {cascade: ['insert']})
    events: DeliveryEvent[]

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}