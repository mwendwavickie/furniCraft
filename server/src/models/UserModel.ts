import mongoose, { Schema } from 'mongoose';
import bcrypt from 'bcryptjs';
import { type IUser } from '../types/index.js';

const userSchema = new Schema<IUser>(
    {
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true,
        minlength: [2, 'Name must be at least 2 characters'],
        maxlength: [50, 'Name cannot exceed 50 characters'],

    },
    email: {
        type:String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please fill a valid email address'],
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [6, 'Password must be at least 6 characters'],
        select: false, // Do not return password by default
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user',
    },
},

    {
        timestamps: true,

    },
);

//Indexes
userSchema.index({ email: 1 });
userSchema.index({ role: 1 });


// Hash password before saving
userSchema.pre('save', async function (this: any) {
    if (!this.isModified('password')) return;
    try {
        const salt = await bcrypt.genSalt(12);
        this.password = await bcrypt.hash(this.password, salt);
    } catch (error: any) {
        throw error;
    }
});

// Method to compare password
userSchema.methods.comparePassword = async function 
(candidatePassword: string): Promise<boolean>{
    try{
        return await bcrypt.compare(candidatePassword, this.password);
    } catch(error) {
        throw new Error('Password comparison failed');
    }
};

//Remove sensitive info when converting to JSON
userSchema.set('toJSON', {
    transform: function(doc, ret) {
        delete (ret as any).password;
        delete (ret as any).__v;
        return ret;
    },
});


export default mongoose.model('User', userSchema);