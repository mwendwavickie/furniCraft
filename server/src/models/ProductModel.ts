import mongoose, { Schema } from 'mongoose';
import { type IProduct } from '../types/index.js'; 

const productSchema = new Schema<IProduct>(
    {
    name: {
        type: String,
        required: [true, 'Product name is required'],
        trim: true,
        maxlength: [200, 'Product name must be less than 200 characters'],
    },
    slug: {
        type: String,
        required: [true, 'Product slug is required'],
        unique: true,
        lowercase: true,
        trim: true,
    },
    description: {
        type: String,
        required: [true, 'Product description is required'],
        maxLength: [1000, 'Description cannot exceed 1000 characters'],
    },
    price: {
        type: Number,
        required: [true, 'Product price is required'],
        min: [0, 'Price cannot be negative'],
        max: [1000000, 'Price cannot exceed 1,000,000'],
    },
    category: {
        type: Schema.Types.ObjectId,
        ref: 'Category',
        required: [true, 'Product category is required'],
    },
    image: [
        {
        type: String,
        required: [true, 'Product image is required'],
        validate: {
            validator: (v: string[]) => v.length > 0,
            message: 'At least one product image is required',
        },
    },
],
    dimensions: {
        width: {
            type: Number,
            required: [true, 'Product width is required'],
            min: [0, 'Width cannot be negative'],
        },
        height: {
            type: Number,
            required: [true, 'Product height is required'],
            min: [0, 'Height cannot be negative'],
        },
        depth: {
            type: Number,
            required: [true, 'Product depth is required'],
            min: [0, 'Depth cannot be negative'],
        },
        unit: {
            type: String,
            enum: ['cm', 'in'],
            default: 'cm',
        }

    },
    stock: {
        type: Number,
        required: [true, 'Product stock is required'],
        min: [0, 'Stock cannot be negative'],
        default: 0,
    },
    featured: {
        type: Boolean,
        default: false,
    },
},
    {
        timestamps: true,
        toJSON: { virtuals: true},
        toObject: { virtuals: true },
    }
)
;
// Indexes for better query performance
productSchema.index({ slug: 1 });
productSchema.index({ name: 'text', description: 'text' });
productSchema.index({ price: 1 });
productSchema.index({ category: 1 });
productSchema.index({ featured: 1 });
productSchema.index({ createdAt: -1 });



export const Product = mongoose.model<IProduct>('Product,productSchema');