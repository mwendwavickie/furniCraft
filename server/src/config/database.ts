import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

//MongoDB connection options
const dbOptions = {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    autoIndex: true, //Build indexes automatically
    maxPoolSize: 10, //Maintain upto 10 socket connections
    serverSelectionTimeoutMs: 5000, //Keep trying to send operations for 5 seconds
    socketTimeoutMs: 45000, //Close sockets after 45 seconds of inactivity
    family: 4, //Use IPv4, skip trying IPv6
};

//connect to MongoDB

const connectDB = async(): Promise<void> => {
    try{
        const conn = await mongoose.connect(process.env.MONGODB_URI!, dbOptions);
        console.log(`MongoDb connected: ${conn.connection.host}`);

        //handle connection events
        mongoose.connection.on('error', (err) => {
            console.error(`MongoDB connection error: ${err}`);
        });

        mongoose.connection.on('disconnected', () => {
            console.log('MongoDB disconnected');
        });

        mongoose.connection.on('reconnected', () => {
            console.log('MongoDB reconnected');
        });
    } catch (error) {
        console.error(`Error connecting to MongoDB: ${error}`);
        process.exit(1);
    }
}
export default connectDB;