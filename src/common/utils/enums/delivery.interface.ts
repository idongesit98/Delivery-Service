import {DeliveryStatus} from "@common/utils/enums/delivery.enum";

export interface IDelivery {
    id: string;
    orderId: string;
    riderId: string | null;
    customerId: string;
    pickupAddress: string;
    dropOffAddress: string;
    status: DeliveryStatus;
    estimatedDeliveryTime: Date | null;
    actualDeliveryTime: Date | null
}

// Events Published To this service (inbound)
export interface OrderPaidEvent {
    orderId: string;
    customerId: string;
    pickupAddress: string;
    dropOffAddress: string;
    pickupLat?: number;
    pickupLong?: number;
    dropOffLat?: number;
    dropOffLng?: number;
    metadata?: Record<string, unknown>;
}

export interface OrderCancelledEvent {
    orderId: string;
    reason: string;
}

//Events published from this service
export interface DeliveryAssignedEvent {
    deliveryId: string
    orderId: string;
    riderId: string;
    estimatedDeliveryTime: Date;
}

export interface DeliveryCompletedEvent {
    deliveryId: string;
    orderId: string;
    actualDeliveryTime: Date;
}

export interface DeliveryFailedEvent {
    deliveryId: string;
    orderId: string;
    reason: string;
    shouldRefund: boolean
}