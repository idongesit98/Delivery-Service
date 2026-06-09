export enum DeliveryStatus {
    PENDING = 'pending',
    RIDER_ASSIGNED = 'rider-assigned',
    PICKED_UP = 'picked_up',
    IN_TRANSIT = 'in-transit',
    DELIVERED = 'delivered',
    FAILED = 'failed',
    CANCELLED = 'cancelled',
}

export enum DeliveryEventType {
    DELIVERY_CREATED = 'delivery-created',
    RIDER_ASSIGNED = 'rider-assigned',
    PICKUP_CONFIRMED = 'pickup-confirmed',
    IN_TRANSIT = 'in-transit',
    DELIVERED = 'delivered',
    DELIVERY_FAILED = 'delivery-failed',
    DELIVERY_CANCELLED = 'delivery-cancelled',
    COMPENSATION_ISSUED = 'compensation_issued'
}