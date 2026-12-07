/**
 * Local fallback knowledge base for AgriBot when the Gemini API key is not
 * configured or the external Gemini service is temporarily unavailable.
 */

const KNOWLEDGE_BASE = [
    {
        keywords: ['wheat', 'harvest', 'combine'],
        reply:
            '**Wheat Harvesting Machinery Guide:**\n' +
            '• **Combine Harvester**: Best for large fields — cuts, threshes, and cleans wheat in one pass.\n' +
            '• **Tractor + Reaper Binder**: Ideal for medium/small plots when you want neat bundles and straw preservation.\n' +
            '• **Thresher**: Useful if harvesting manually or with a basic reaper.\n\n' +
            'Harvest when grain moisture is around **12–14%** (golden-yellow stalks). You can browse available harvesters and tractors at `/machines`.'
    },
    {
        keywords: ['rice', 'paddy', 'soil', 'plough', 'puddling', 'rotavator'],
        reply:
            '**Soil Preparation for Rice (Paddy):**\n' +
            '• **Summer Deep Ploughing**: Use a **MB Plough / Disc Plough** to break hardpans and control weeds.\n' +
            '• **Puddling**: Flood the field (5–7 cm water) and run a **Tractor + Rotavator** or cage wheel 2–3 times to create a soft, water-retaining puddle.\n' +
            '• **Levelling**: Use a **Laser Land Leveller** for uniform water distribution and higher yield.\n\n' +
            'Browse tractors and rotavators for rent at `/machines`.'
    },
    {
        keywords: ['drip', 'irrigation', 'water', 'sprinkler', 'pump'],
        reply:
            '**Best Practices for Drip Irrigation:**\n' +
            '• **Filtration**: Always clean sand/disc/screen filters regularly to prevent emitter clogging.\n' +
            '• **Pressure Check**: Maintain recommended operating pressure (typically 1–1.5 kg/cm²).\n' +
            '• **Fertigation**: Apply water-soluble fertilizers through the drip line for 30–40% better nutrient efficiency.\n' +
            '• **Flushing**: Flush sub-mains and laterals every 15–30 days to remove algae and silt.\n\n' +
            'Need irrigation pumps or trenching equipment? Check `/machines`.'
    },
    {
        keywords: ['book', 'rent', 'tractor', 'upi', 'pay', 'payment', 'receipt', 'how to', 'booking'],
        reply:
            '**How to Book & Pay on AgriRental:**\n' +
            '• **Step 1**: Browse available machinery at `/machines` and open the machine you want.\n' +
            '• **Step 2**: Login or register as a **Farmer** (`/farmer-login` or `/register`).\n' +
            '• **Step 3**: Pick your **Start Date** and **End Date** to see the total rental amount.\n' +
            '• **Step 4**: Click **Book & Proceed to Pay**, scan the UPI QR code (or copy the UPI ID), and enter your **UPI Transaction Reference Number**.\n' +
            '• **Step 5**: Track approval and download your receipt anytime in **My Dashboard** (`/dashboard`).'
    },
    {
        keywords: ['rabi', 'sow', 'sowing', 'season', 'kharif', 'zaid', 'winter', 'monsoon'],
        reply:
            '**Indian Crop Sowing Seasons:**\n' +
            '• **Rabi (Winter)**: Sow between **mid-October and mid-December** (Wheat, Mustard, Chickpea/Gram, Barley, Peas).\n' +
            '• **Kharif (Monsoon)**: Sow between **June and July** (Paddy/Rice, Maize, Cotton, Soybean, Bajra).\n' +
            '• **Zaid (Summer)**: Sow between **March and June** (Moong, Watermelon, Cucumber, Fodder).\n\n' +
            'Tip: Use a **Seed Drill / Zero-Till Drill** for timely Rabi wheat sowing right after paddy harvest. Find seeders at `/machines`.'
    },
    {
        keywords: ['cotton', 'pest', 'bollworm', 'whitefly', 'sprayer', 'insect', 'disease'],
        reply:
            '**Pest Control Tips for Cotton Fields:**\n' +
            '• **Monitoring**: Install pheromone traps (5/acre) and yellow sticky traps to detect **Pink Bollworm** and **Whitefly** early.\n' +
            '• **Preventive Care**: Spray **Neem oil (1500 ppm)** at early vegetative stages before chemical sprays.\n' +
            '• **Targeted Spraying**: Use a **Boom Sprayer or Power Sprayer** for uniform coverage under leaves.\n' +
            '• **Field Hygiene**: Remove crop residues promptly after final picking.\n\n' +
            'You can rent sprayers and tractor attachments at `/machines`.'
    },
    {
        keywords: ['owner', 'list', 'earn', 'add machine', 'register', 'account', 'login'],
        reply:
            '**Getting Started with AgriRental Accounts:**\n' +
            '• **Farmers**: Register at `/farmer-register` (or `/register`) to book tractors, harvesters, and tools with UPI payments.\n' +
            '• **Machinery Owners**: Register at `/owner-register` to list your equipment, manage booking requests, and verify payments.\n' +
            '• **Support**: Need help? Contact `support@agrirental.com` or `+91 7205389498` (Odisha).'
    },
    {
        keywords: ['fertilizer', 'npk', 'urea', 'dap', 'manure', 'compost', 'soil health'],
        reply:
            '**Balanced Fertilizer & Soil Health Tips:**\n' +
            '• Get a **Soil Health Card** test before basal application to avoid overusing Urea.\n' +
            '• Apply **FYM / Vermicompost** during ploughing to improve organic carbon and moisture retention.\n' +
            '• Split **Nitrogen (Urea)** doses (basal, active growth, and flowering) rather than applying all at once.\n' +
            '• Ensure proper moisture before top-dressing for maximum uptake.'
    },
    {
        keywords: ['contact', 'support', 'phone', 'email', 'address', 'odisha', 'help'],
        reply:
            '**AgriRental Support:**\n' +
            '• **Email**: `support@agrirental.com`\n' +
            '• **Phone**: `+91 7205389498`\n' +
            '• **Location**: Odisha, India\n\n' +
            'You can also browse available machines at `/machines` or manage your bookings at `/dashboard`.'
    },
    {
        keywords: ['hi', 'hello', 'hey', 'namaste', 'good morning', 'good afternoon', 'good evening'],
        reply:
            '🌾 **Namaste!** Welcome to **AgriRental**.\n\n' +
            'Ask me anything about:\n' +
            '• **Crops & Seasons** (Wheat, Rice, Cotton, Rabi/Kharif tips)\n' +
            '• **Machinery Advice** (Tractors, Harvesters, Rotavators, Sprayers)\n' +
            '• **Booking & UPI Payments** on AgriRental\n\n' +
            'What would you like help with today?'
    },
    {
        keywords: ['thank', 'thanks', 'bye', 'ok', 'okay'],
        reply:
            'You\'re welcome! 🚜 Wishing you a great harvest. Feel free to ask anytime or explore machinery at `/machines`.'
    }
];

/**
 * Return a helpful domain-specific response from the local AgriBot knowledge base.
 */
export const getAgriBotFallbackReply = (query) => {
    const normalized = (query || '').toLowerCase().trim();
    if (!normalized) {
        return 'Please type a question about crops, farming machinery, or booking on AgriRental!';
    }

    let bestMatch = null;
    let bestScore = 0;

    for (const entry of KNOWLEDGE_BASE) {
        let score = 0;
        for (const kw of entry.keywords) {
            if (normalized.includes(kw)) {
                score += kw.includes(' ') ? 2 : 1;
            }
        }
        if (score > bestScore) {
            bestScore = score;
            bestMatch = entry;
        }
    }

    if (bestMatch) {
        return bestMatch.reply;
    }

    return (
        '🌾 Here is how I can help you right away:\n\n' +
        '• **Browse & Rent Machinery**: Visit `/machines` to find tractors, harvesters, rotavators, and sprayers.\n' +
        '• **Booking & UPI Payment**: Select your dates on any machine page, click **Book & Proceed to Pay**, and confirm your UPI transaction ID.\n' +
        '• **Crop & Farming Tips**: Try asking specifically about **wheat harvesting**, **rice soil prep**, **drip irrigation**, **Rabi sowing**, or **cotton pest control**.\n\n' +
        'Need direct assistance? Call `+91 7205389498` or email `support@agrirental.com`.'
    );
};
