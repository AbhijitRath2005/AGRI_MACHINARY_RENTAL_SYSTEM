import User from '../models/User.js';
import Machine from '../models/Machine.js';

export const defaultOwners = [
    {
        name: 'Rajesh Kumar',
        email: 'rajesh@example.com',
        password: 'owner123',
        role: 'owner',
        phone: '9876543211',
        address: 'Cuttack, Odisha'
    },
    {
        name: 'Priya Patel',
        email: 'priya@example.com',
        password: 'owner123',
        role: 'owner',
        phone: '9876543213',
        address: 'Bhubaneswar, Odisha'
    }
];

// Verified working agricultural imagery
const IMG = {
    tractorField: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600',
    tractorGreen: 'https://images.unsplash.com/photo-1530267981375-f0de937f5f13?w=600',
    tractorHeavy: 'https://images.unsplash.com/photo-1595274459742-4a41d35784ee?w=600',
    harvester: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600',
    wheatField: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600',
    tiller: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=600',
    seeder: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=600',
    sprayer: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600',
    cultivation: 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=600',
    farmPlot: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?w=600'
};

export const getMachines = (ownerIds) => {
    const pickOwner = (idx) => ownerIds[idx % ownerIds.length];

    const catalog = [
        // --- TRACTORS (7) ---
        {
            name: 'John Deere 5075E Tractor',
            type: 'Tractor',
            description: 'Powerful 75 HP 4WD tractor with dual-clutch transmission, suitable for heavy ploughing, haulage, and PTO-driven implements.',
            pricePerDay: 2500,
            imageUrl: IMG.tractorField,
            status: 'available',
            specifications: {
                brand: 'John Deere',
                model: '5075E 4WD',
                year: 2023,
                horsepower: '75 HP',
                fuelType: 'Diesel',
                condition: 'Excellent'
            },
            location: 'Cuttack, Odisha'
        },
        {
            name: 'Mahindra 575 DI Tractor',
            type: 'Tractor',
            description: 'Reliable 47 HP 4-cylinder tractor known for low fuel consumption and strong torque in medium-scale paddy and vegetable farming.',
            pricePerDay: 1800,
            imageUrl: IMG.tractorGreen,
            status: 'available',
            specifications: {
                brand: 'Mahindra',
                model: '575 DI XP Plus',
                year: 2022,
                horsepower: '47 HP',
                fuelType: 'Diesel',
                condition: 'Good'
            },
            location: 'Puri, Odisha'
        },
        {
            name: 'Swaraj 855 FE Tractor',
            type: 'Tractor',
            description: 'Rugged 52 HP tractor with 3-stage oil bath air cleaner and high PTO power, ideal for rotavator, thresher, and trolleys.',
            pricePerDay: 1950,
            imageUrl: IMG.tractorHeavy,
            status: 'available',
            specifications: {
                brand: 'Swaraj',
                model: '855 FE',
                year: 2023,
                horsepower: '52 HP',
                fuelType: 'Diesel',
                condition: 'Excellent'
            },
            location: 'Sambalpur, Odisha'
        },
        {
            name: 'Sonalika DI 750 III Sikander',
            type: 'Tractor',
            description: 'Heavy-duty 55 HP tractor with 2000 kg hydraulic lift capacity, suited for deep tillage, laser land levelling, and trailer transport.',
            pricePerDay: 2100,
            imageUrl: IMG.tractorField,
            status: 'available',
            specifications: {
                brand: 'Sonalika',
                model: 'DI 750 III Sikander',
                year: 2024,
                horsepower: '55 HP',
                fuelType: 'Diesel',
                condition: 'Excellent'
            },
            location: 'Balasore, Odisha'
        },
        {
            name: 'Kubota MU5501 4WD Tractor',
            type: 'Tractor',
            description: 'Japanese-engineered 55 HP 4WD tractor featuring smooth synchromesh gearbox and minimal vibration for wet paddy puddling.',
            pricePerDay: 2400,
            imageUrl: IMG.tractorGreen,
            status: 'available',
            specifications: {
                brand: 'Kubota',
                model: 'MU5501 4WD',
                year: 2024,
                horsepower: '55 HP',
                fuelType: 'Diesel',
                condition: 'Excellent'
            },
            location: 'Bhubaneswar, Odisha'
        },
        {
            name: 'Massey Ferguson 241 DI Tractor',
            type: 'Tractor',
            description: 'Versatile 42 HP tractor with planetary plus reduction axle, economical for orchards, inter-cultivation, and light haulage.',
            pricePerDay: 1600,
            imageUrl: IMG.tractorHeavy,
            status: 'available',
            specifications: {
                brand: 'Massey Ferguson',
                model: '241 DI Maha Shakti',
                year: 2021,
                horsepower: '42 HP',
                fuelType: 'Diesel',
                condition: 'Good'
            },
            location: 'Berhampur, Odisha'
        },
        {
            name: 'New Holland 3630 TX Plus Tractor',
            type: 'Tractor',
            description: 'High-performance 55 HP tractor with double clutch and independent PTO lever for continuous harvesting and straw reaping.',
            pricePerDay: 2200,
            imageUrl: IMG.tractorField,
            status: 'available',
            specifications: {
                brand: 'New Holland',
                model: '3630 TX Plus',
                year: 2023,
                horsepower: '55 HP',
                fuelType: 'Diesel',
                condition: 'Excellent'
            },
            location: 'Angul, Odisha'
        },

        // --- HARVESTERS (5) ---
        {
            name: 'New Holland TC5070 Harvester',
            type: 'Harvester',
            description: 'High-efficiency self-propelled combine harvester for wheat, paddy, and soybean with large grain tank and clean threshing.',
            pricePerDay: 5000,
            imageUrl: IMG.harvester,
            status: 'available',
            specifications: {
                brand: 'New Holland',
                model: 'TC5070',
                year: 2023,
                horsepower: '140 HP',
                fuelType: 'Diesel',
                condition: 'Excellent'
            },
            location: 'Sambalpur, Odisha'
        },
        {
            name: 'Claas Crop Tiger 40 Terra Trac',
            type: 'Harvester',
            description: 'Rubber-track combine harvester engineered for muddy and waterlogged paddy fields with minimal grain loss.',
            pricePerDay: 5500,
            imageUrl: IMG.wheatField,
            status: 'available',
            specifications: {
                brand: 'CLAAS',
                model: 'Crop Tiger 40 Terra Trac',
                year: 2024,
                horsepower: '76 HP',
                fuelType: 'Diesel',
                condition: 'Excellent'
            },
            location: 'Cuttack, Odisha'
        },
        {
            name: 'Kartar 4000 Combine Harvester',
            type: 'Harvester',
            description: 'Popular multi-crop wheel combine harvester with 14 ft cutter bar for fast harvesting of wheat, paddy, and mustard.',
            pricePerDay: 4800,
            imageUrl: IMG.harvester,
            status: 'available',
            specifications: {
                brand: 'Kartar',
                model: '4000 Multi-Crop',
                year: 2022,
                horsepower: '101 HP',
                fuelType: 'Diesel',
                condition: 'Good'
            },
            location: 'Bargarh, Odisha'
        },
        {
            name: 'Preet 987 Self-Propelled Combine',
            type: 'Harvester',
            description: 'Heavy-duty self-propelled combine harvester with 5 straw walkers, ideal for large acreage wheat and pulse harvesting.',
            pricePerDay: 4600,
            imageUrl: IMG.wheatField,
            status: 'available',
            specifications: {
                brand: 'Preet',
                model: '987 Deluxe',
                year: 2023,
                horsepower: '101 HP',
                fuelType: 'Diesel',
                condition: 'Excellent'
            },
            location: 'Balasore, Odisha'
        },
        {
            name: 'Yanmar AW82V Paddy Harvester',
            type: 'Harvester',
            description: 'Compact crawler-type paddy combine harvester with high manoeuvrability on small and terraced coastal farms.',
            pricePerDay: 4200,
            imageUrl: IMG.harvester,
            status: 'available',
            specifications: {
                brand: 'Yanmar',
                model: 'AW82V',
                year: 2024,
                horsepower: '82 HP',
                fuelType: 'Diesel',
                condition: 'Excellent'
            },
            location: 'Kendrapara, Odisha'
        },

        // --- PLOUGHS (4) ---
        {
            name: 'Lemken Opal 090 Hydraulic Plough',
            type: 'Plough',
            description: '2-furrow hydraulic reversible mouldboard plough for deep soil inversion, weed burial, and uniform seedbed preparation.',
            pricePerDay: 1100,
            imageUrl: IMG.cultivation,
            status: 'available',
            specifications: {
                brand: 'Lemken',
                model: 'Opal 090 2-MB',
                year: 2023,
                horsepower: '45-55 HP',
                fuelType: 'Attachment',
                condition: 'Excellent'
            },
            location: 'Cuttack, Odisha'
        },
        {
            name: 'Fieldking 3-Bottom Disc Plough',
            type: 'Plough',
            description: 'Heavy-duty 3-disc plough designed to cut through stony, root-bound, and hard dry soils without clogging.',
            pricePerDay: 950,
            imageUrl: IMG.farmPlot,
            status: 'available',
            specifications: {
                brand: 'Fieldking',
                model: 'FKDP-3',
                year: 2022,
                horsepower: '45-60 HP',
                fuelType: 'Attachment',
                condition: 'Good'
            },
            location: 'Koraput, Odisha'
        },
        {
            name: 'Mahindra Reversible MB Plough',
            type: 'Plough',
            description: 'Boron-steel share reversible MB plough for smooth turning of heavy black and alluvial clay soils.',
            pricePerDay: 1000,
            imageUrl: IMG.tiller,
            status: 'available',
            specifications: {
                brand: 'Mahindra',
                model: 'RMB-2HD',
                year: 2023,
                horsepower: '45-50 HP',
                fuelType: 'Attachment',
                condition: 'Good'
            },
            location: 'Sambalpur, Odisha'
        },
        {
            name: 'Sonalika Deep Subsoiler Plough',
            type: 'Plough',
            description: 'Single-tyne heavy subsoiler that breaks compacted soil hardpans up to 22 inches deep to boost rainwater percolation.',
            pricePerDay: 850,
            imageUrl: IMG.cultivation,
            status: 'available',
            specifications: {
                brand: 'Sonalika',
                model: 'SS-HD1',
                year: 2022,
                horsepower: '50-65 HP',
                fuelType: 'Attachment',
                condition: 'Good'
            },
            location: 'Rourkela, Odisha'
        },

        // --- SEEDERS (4) ---
        {
            name: 'Seed Drill Machine',
            type: 'Seeder',
            description: 'Precision 9-row seed-cum-fertilizer drill for uniform sowing of wheat, pulses, mustard, and groundnut.',
            pricePerDay: 800,
            imageUrl: IMG.seeder,
            status: 'available',
            specifications: {
                brand: 'Lemken',
                model: 'Solitair 9',
                year: 2022,
                horsepower: '35-45 HP',
                fuelType: 'Attachment',
                condition: 'Good'
            },
            location: 'Bhubaneswar, Odisha'
        },
        {
            name: 'Shaktiman Happy Seeder 10-Row',
            type: 'Seeder',
            description: 'Zero-tillage stubble-managing seeder that sows wheat directly in standing paddy straw without burning crop residue.',
            pricePerDay: 1400,
            imageUrl: IMG.seeder,
            status: 'available',
            specifications: {
                brand: 'Shaktiman',
                model: 'HS-10R',
                year: 2024,
                horsepower: '50-60 HP',
                fuelType: 'Attachment',
                condition: 'Excellent'
            },
            location: 'Bargarh, Odisha'
        },
        {
            name: 'Dasmesh 9100 Zero-Till Seed Drill',
            type: 'Seeder',
            description: '11-tyne zero-till seed & fertilizer drill with fluted roller metering for accurate seed rate and reduced diesel cost.',
            pricePerDay: 900,
            imageUrl: IMG.farmPlot,
            status: 'available',
            specifications: {
                brand: 'Dasmesh',
                model: '9100 ZTD',
                year: 2023,
                horsepower: '40-50 HP',
                fuelType: 'Attachment',
                condition: 'Excellent'
            },
            location: 'Puri, Odisha'
        },
        {
            name: 'Mahindra Pneumatic Precision Planter',
            type: 'Seeder',
            description: '4-row vacuum pneumatic planter for accurate single-seed placement of maize, cotton, sunflower, and soybean.',
            pricePerDay: 1350,
            imageUrl: IMG.seeder,
            status: 'available',
            specifications: {
                brand: 'Mahindra',
                model: 'PPP-4R',
                year: 2024,
                horsepower: '45-55 HP',
                fuelType: 'Attachment',
                condition: 'Excellent'
            },
            location: 'Baripada, Odisha'
        },

        // --- SPRAYERS (4) ---
        {
            name: 'Agricultural Sprayer',
            type: 'Sprayer',
            description: 'High-reach mist blower sprayer for orchard trees, vegetable plots, and quick foliar nutrient application.',
            pricePerDay: 1500,
            imageUrl: IMG.sprayer,
            status: 'available',
            specifications: {
                brand: 'Stihl',
                model: 'SR 450',
                year: 2023,
                horsepower: '3.9 HP',
                fuelType: 'Petrol',
                condition: 'Excellent'
            },
            location: 'Bhubaneswar, Odisha'
        },
        {
            name: 'Aspee Tractor Mounted Boom Sprayer',
            type: 'Sprayer',
            description: '400L tank tractor-mounted 12m folding boom sprayer with anti-drip brass nozzles for large paddy and cotton fields.',
            pricePerDay: 1650,
            imageUrl: IMG.sprayer,
            status: 'available',
            specifications: {
                brand: 'Aspee',
                model: 'HTP-400 Boom',
                year: 2023,
                horsepower: '35+ HP',
                fuelType: 'Attachment',
                condition: 'Excellent'
            },
            location: 'Cuttack, Odisha'
        },
        {
            name: 'Garuda Kisan Agri-Sprayer Drone',
            type: 'Sprayer',
            description: '10-litre autonomous agricultural spraying drone covering up to 25 acres/day with uniform ultra-low-volume misting.',
            pricePerDay: 3200,
            imageUrl: IMG.farmPlot,
            status: 'available',
            specifications: {
                brand: 'Garuda Aerospace',
                model: 'Kisan Drone 10L',
                year: 2025,
                horsepower: 'Electric',
                fuelType: 'Battery',
                condition: 'Excellent'
            },
            location: 'Bhubaneswar, Odisha'
        },
        {
            name: 'KisanKraft Dual-Pump Power Sprayer',
            type: 'Sprayer',
            description: 'Portable 4-stroke petrol trolley sprayer with 100m hose reel for high-pressure spraying across vegetable farms and orchards.',
            pricePerDay: 750,
            imageUrl: IMG.sprayer,
            status: 'available',
            specifications: {
                brand: 'KisanKraft',
                model: 'KK-PSP-4S',
                year: 2022,
                horsepower: '2 HP',
                fuelType: 'Petrol',
                condition: 'Good'
            },
            location: 'Berhampur, Odisha'
        },

        // --- CULTIVATORS (4) ---
        {
            name: 'Rotary Tiller - Heavy Duty',
            type: 'Cultivator',
            description: '6-foot heavy-duty rotary tiller (rotavator) with L-type boron steel blades for fine soil pulverization and puddling.',
            pricePerDay: 1200,
            imageUrl: IMG.tiller,
            status: 'available',
            specifications: {
                brand: 'Fieldking',
                model: 'RT-180 Gold',
                year: 2023,
                horsepower: '45-55 HP',
                fuelType: 'Attachment',
                condition: 'Good'
            },
            location: 'Cuttack, Odisha'
        },
        {
            name: 'Shaktiman Champion 7ft Rotavator',
            type: 'Cultivator',
            description: 'Multi-speed gear-driven 7-foot rotavator for rapid stubble mixing and seedbed preparation in a single pass.',
            pricePerDay: 1450,
            imageUrl: IMG.cultivation,
            status: 'available',
            specifications: {
                brand: 'Shaktiman',
                model: 'Champion SRT-7',
                year: 2024,
                horsepower: '50-65 HP',
                fuelType: 'Attachment',
                condition: 'Excellent'
            },
            location: 'Sambalpur, Odisha'
        },
        {
            name: 'Mahindra 9-Tyne Rigid Cultivator',
            type: 'Cultivator',
            description: 'Spring-loaded 9-tyne cultivator for loosening soil, uprooting weeds, and aerating fields before sowing.',
            pricePerDay: 700,
            imageUrl: IMG.tiller,
            status: 'available',
            specifications: {
                brand: 'Mahindra',
                model: 'RC-9 Tyne',
                year: 2022,
                horsepower: '35-45 HP',
                fuelType: 'Attachment',
                condition: 'Good'
            },
            location: 'Balasore, Odisha'
        },
        {
            name: 'Maschio Gaspardo Virat Rotavator',
            type: 'Cultivator',
            description: 'Italian-engineered 54-blade rotavator with waterproof Duo-Cone seals built for wet paddy puddling.',
            pricePerDay: 1500,
            imageUrl: IMG.cultivation,
            status: 'available',
            specifications: {
                brand: 'Maschio Gaspardo',
                model: 'Virat Plus 205',
                year: 2024,
                horsepower: '50-60 HP',
                fuelType: 'Attachment',
                condition: 'Excellent'
            },
            location: 'Puri, Odisha'
        },

        // --- OTHER (3) ---
        {
            name: 'Trimble Laser Land Leveller',
            type: 'Other',
            description: 'Precision laser-guided land leveller bucket with transmitter & receiver mast for saving up to 30% irrigation water.',
            pricePerDay: 2200,
            imageUrl: IMG.farmPlot,
            status: 'available',
            specifications: {
                brand: 'Trimble',
                model: 'AgLaser LL-200',
                year: 2024,
                horsepower: '50+ HP',
                fuelType: 'Attachment',
                condition: 'Excellent'
            },
            location: 'Bargarh, Odisha'
        },
        {
            name: 'Kubota 6-Row Paddy Transplanter',
            type: 'Other',
            description: 'Ride-on 6-row automatic rice transplanter that plants mat-nursery seedlings uniformly and cuts labour time.',
            pricePerDay: 2800,
            imageUrl: IMG.wheatField,
            status: 'available',
            specifications: {
                brand: 'Kubota',
                model: 'NSPU-68C',
                year: 2023,
                horsepower: '17 HP',
                fuelType: 'Petrol',
                condition: 'Excellent'
            },
            location: 'Kendrapara, Odisha'
        },
        {
            name: 'Vishwakarma Multi-Crop Thresher',
            type: 'Other',
            description: 'High-output tractor-PTO thresher suitable for wheat, paddy, gram, soybean, and mustard with clean grain separation.',
            pricePerDay: 1750,
            imageUrl: IMG.harvester,
            status: 'available',
            specifications: {
                brand: 'Vishwakarma',
                model: 'VKT-550',
                year: 2023,
                horsepower: '40-55 HP',
                fuelType: 'Attachment',
                condition: 'Good'
            },
            location: 'Angul, Odisha'
        }
    ];

    return catalog.map((item, idx) => ({
        ...item,
        ownerId: pickOwner(idx)
    }));
};

/**
 * Idempotently ensures all catalog machines exist in MongoDB without modifying
 * or deleting any existing users, bookings, or user-added machines.
 */
export const ensureCatalogMachines = async () => {
    try {
        let owners = await User.find({ role: 'owner' }).select('_id');
        if (owners.length === 0) {
            const created = await User.create(defaultOwners);
            owners = created.map(u => ({ _id: u._id }));
        }

        const ownerIds = owners.map(o => o._id);
        const catalogMachines = getMachines(ownerIds);

        const existing = await Machine.find({}).select('name imageUrl');
        const existingNames = new Set(existing.map(m => m.name));

        // Repair known broken Unsplash URL on Mahindra 575 DI Tractor if present
        const brokenUrl = 'https://images.unsplash.com/photo-1589894404629-c3d0b3d6c4f5?w=400';
        const mahindraFix = catalogMachines.find(m => m.name === 'Mahindra 575 DI Tractor');
        if (mahindraFix) {
            await Machine.updateMany(
                { name: 'Mahindra 575 DI Tractor', imageUrl: brokenUrl },
                { $set: { imageUrl: mahindraFix.imageUrl } }
            );
        }

        const missing = catalogMachines.filter(m => !existingNames.has(m.name));
        if (missing.length > 0) {
            await Machine.insertMany(missing);
            console.log(`✅ Added ${missing.length} catalog machines to database`);
        }
    } catch (error) {
        console.error('⚠️ Failed to sync catalog machines:', error.message);
    }
};
