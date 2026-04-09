import { Document, Types } from 'mongoose';

// Define TypeScript interfaces for the mongoose models
export interface IProduct extends Document {
    _id: Types.ObjectId;
    name: string;
    slug: string;
    description: string;
    price: number;
    category: Types.ObjectId | ICategory;
    image: string[];
    dimensions: {
        width: number;
        height: number;
        depth: number;
        unit: 'cm' | 'in';
    };
    materials: string[];
    stock: number;
    featured: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface ICategory extends Document {
    _id: Types.ObjectId;
    name: string;
    slug: string;
    description: string;
    image: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface IUser extends Document {
    _id: Types.ObjectId;
    name: string;
    email: string;
    password: string;
    role: 'user' | 'admin';
    comparePassword(candidatePassword: string): Promise<boolean>;
    createdAt: Date;
    updatedAt: Date;
}
export interface IOrder extends Document {
    _id: Types.ObjectId;
    user: Types.ObjectId | IUser;
    items: Array<{
        product: Types.ObjectId | IProduct;
        quantity:number;
        price: number;
    }>;
    totalAmount: number;
    shippingAddress: {
        street: string;
        city: string;
        state: string;
        zipCode: string;
        country: string;
        phone: string;
    };
    paymentMethod: 'cash' | 'card' | 'paypal';
    paymentStatus: 'pending' | 'completed' | 'failed';
    orderStatus: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
    createdAt: Date;
    updatedAt: Date;
}

export interface IContact extends Document {
    _id: Types.ObjectId;
    name: string;
    email: string;
    phone?: string;
    subject: string;
    message: string;
    status: 'pending' | 'read' | 'replied';
    createdAt: Date;
    updatedAt: Date;
}