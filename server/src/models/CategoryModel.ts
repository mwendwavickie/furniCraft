import mongoose, { Schema } from 'mongoose';
import { type ICategory } from '../types/index.js';

const categorySchema = new Schema<ICategory>(
    {
        name: {
            type: String,
            required: [true, 'Category name is required'],
            trim: true,
            unique: true,
            maxlength: [100, 'Category name must be less than 100 characters'], 
        },
        slug: {
            type: String,
            required: [true, 'Category slug is required'],
            unique: true,
            lowercase: true,
            trim: true,
        },
        description: {
            type: String,
            required: [true, 'Category description is required'],
            maxlength: [500, 'Description cannot exceed 500 characters'],
        },
        image: {
            type: String,
            required: [true, 'Category image is required'],
        },
    },
    {
        timestamps: true,
        toJSON: { virtuals: true },
        toObject: { virtuals: true },
    }
);
// Virtual field to count the number of products in each category
categorySchema.virtual('productCount', {
    ref: 'Product',
    localField: '_id',
    foreignField: 'category',
    count: true,
});
// Index for better query performance
categorySchema.index({ slug: 1 });
categorySchema.index({ name: 1 });

export const Category = mongoose.model<ICategory>('Category', categorySchema);

