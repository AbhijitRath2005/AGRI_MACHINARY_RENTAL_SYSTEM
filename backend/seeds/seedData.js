import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Machine from '../models/Machine.js';
import Booking from '../models/Booking.js';
import Payment from '../models/Payment.js';
import Maintenance from '../models/Maintenance.js';
import { defaultOwners, getMachines } from './machineCatalog.js';

dotenv.config();

// Sample data
const users = [
    {
        name: 'Admin User',
        email: 'abhijitsince2005@gmail.com',
        password: 'Abhijit@2005',
        role: 'admin',
        phone: '9876543210',
        address: 'Mumbai, Maharashtra'
    },
    ...defaultOwners,
    {
        name: 'Amit Sharma',
        email: 'amit@example.com',
        password: 'farmer123',
        role: 'farmer',
        phone: '9876543212',
        address: 'Nashik, Maharashtra'
    },
    {
        name: 'Suresh Reddy',
        email: 'suresh@example.com',
        password: 'farmer123',
        role: 'farmer',
        phone: '9876543214',
        address: 'Hyderabad, Telangana'
    }
];

const seedDatabase = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Clear existing data
        await User.deleteMany({});
        await Machine.deleteMany({});
        await Booking.deleteMany({});
        await Payment.deleteMany({});
        await Maintenance.deleteMany({});
        console.log('🗑️  Cleared existing data');

        // Create users
        const createdUsers = await User.create(users);
        console.log(`✅ Created ${createdUsers.length} users`);

        // Get owner IDs
        const owners = createdUsers.filter(u => u.role === 'owner');
        const ownerIds = owners.map(o => o._id);

        // Create machines
        const machines = getMachines(ownerIds);
        const createdMachines = await Machine.create(machines);
        console.log(`✅ Created ${createdMachines.length} machines`);

        // Create sample bookings
        const farmer = createdUsers.find(u => u.role === 'farmer');
        const sampleBooking = new Booking({
            userId: farmer._id,
            machineId: createdMachines[0]._id,
            startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
            endDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
            totalDays: 7,
            totalAmount: 2500 * 7,
            status: 'confirmed'
        });
        await sampleBooking.save();
        console.log('✅ Created sample booking');

        // Create sample payment
        const samplePayment = new Payment({
            bookingId: sampleBooking._id,
            userId: farmer._id,
            amount: sampleBooking.totalAmount,
            paymentMethod: 'card',
            transactionId: 'TXN' + Date.now(),
            status: 'completed'
        });
        await samplePayment.save();
        console.log('✅ Created sample payment');

        console.log('\n🎉 Database seeded successfully!');
        console.log('\n📝 Sample Login Credentials:');
        console.log('Admin: admin@agrirental.com / admin123');
        console.log('Owner: rajesh@example.com / owner123');
        console.log('Farmer: amit@example.com / farmer123');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
