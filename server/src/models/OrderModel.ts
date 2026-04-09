import mongoose, { Schema } from 'mongoose';
import { type IOrder } from '../types/index.js';

const orderSchema = new Schema<IOrder>(
{
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'User is required'],
    },
    items: [
    {
        product: {
        type: Schema.Types.ObjectId,
        ref: 'Product',
        required: [true, 'Product is required'],
        },
        quantity: {
        type: Number,
        required: [true, 'Quantity is required'],
        min: [1, 'Quantity must be at least 1'],
        },
        price: {
        type: Number,
        required: [true, 'Price is required'],
        min: [0, 'Price cannot be negative'],
        },
    },
    ],
    totalAmount: {
    type: Number,
    required: [true, 'Total amount is required'],
    min: [0, 'Total amount cannot be negative'],
    },
    shippingAddress: {
    street: {
        type: String,
        required: [true, 'Street address is required'],
    },
    city: {
        type: String,
        required: [true, 'City is required'],
    },
    state: {
        type: String,
        required: [true, 'State is required'],
    },
    zipCode: {
        type: String,
        required: [true, 'Zip code is required'],
    },
    country: {
        type: String,
        required: [true, 'Country is required'],
        default: 'USA',
    },
    phone: {
        type: String,
        required: [true, 'Phone number is required'],
    },
    },
    paymentMethod: {
    type: String,
    enum: ['cash', 'card', 'paypal'],
    required: [true, 'Payment method is required'],
    },
    paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'failed'],
    default: 'pending',
    },
    orderStatus: {
    type: String,
    enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
    default: 'pending',
    },
},
{
    timestamps: true,
}
);

// Indexes
orderSchema.index({ user: 1, createdAt: -1 });
orderSchema.index({ orderStatus: 1 });
orderSchema.index({ paymentStatus: 1 });
orderSchema.index({ createdAt: -1 });

// Calculate total before saving
orderSchema.pre('save', function(next: any) {
(this as any).totalAmount = (this as any).items.reduce(
    (total: number, item: any) => total + item.price * item.quantity,
    0
);
next();
});

export const Order = mongoose.model<IOrder>('Order', orderSchema);