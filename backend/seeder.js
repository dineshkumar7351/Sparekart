import mongoose from 'mongoose';
import dotenv from 'dotenv';
import colors from 'colors';
import users from './data/users.js';
import products from './data/products.js';
import User from './models/userModel.js';
import Product from './models/productModel.js';
import Order from './models/orderModel.js';
import connectDB from './config/db.js';

dotenv.config();

// Set mongoose options for better timeout handling
mongoose.set('bufferCommands', false);

const connectWithRetry = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 30000, // 30 seconds
      socketTimeoutMS: 45000, // 45 seconds
    });
    console.log(`MongoDB Connected: ${mongoose.connection.host}`.cyan.underline);
  } catch (error) {
    console.error(`Error: ${error.message}`.red.inverse);
    process.exit(1);
  }
};

const importData = async () => {
  try {
    await connectWithRetry();
    
    console.log('Clearing existing data...'.yellow);
    await Order.deleteMany({});
    console.log('Orders cleared'.green);
    
    await Product.deleteMany({});
    console.log('Products cleared'.green);
    
    await User.deleteMany({});
    console.log('Users cleared'.green);

    console.log('Importing users...'.yellow);
    const createdUsers = await User.insertMany(users);
    console.log(`${createdUsers.length} users imported`.green);

    const adminUser = createdUsers[0]._id;

    const sampleProducts = products.map((product) => {
      return { ...product, user: adminUser };
    });

    console.log('Importing products...'.yellow);
    await Product.insertMany(sampleProducts);
    console.log(`${sampleProducts.length} products imported`.green);

    console.log('Data Imported Successfully!'.green.inverse);
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error(`Import Error: ${error.message}`.red.inverse);
    await mongoose.connection.close();
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await connectWithRetry();
    
    console.log('Destroying data...'.yellow);
    await Order.deleteMany({});
    console.log('Orders destroyed'.red);
    
    await Product.deleteMany({});
    console.log('Products destroyed'.red);
    
    await User.deleteMany({});
    console.log('Users destroyed'.red);

    console.log('Data Destroyed Successfully!'.red.inverse);
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error(`Destroy Error: ${error.message}`.red.inverse);
    await mongoose.connection.close();
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
