"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("../app.module");
const destinations_service_1 = require("../destinations/destinations.service");
async function bootstrap() {
    const app = await core_1.NestFactory.createApplicationContext(app_module_1.AppModule);
    const destinationsService = app.get(destinations_service_1.DestinationsService);
    const spots = [
        {
            name: 'Araku Valley',
            description: 'A lush green hill station nestled in the Eastern Ghats, famous for its sprawling coffee plantations, waterfalls, and rich tribal culture.',
            district: 'Alluri Sitharama Raju',
            state: 'Andhra Pradesh',
            images: ['https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=2000&auto=format&fit=crop'],
            bestTimeToVisit: 'October to March',
            timings: '24 Hours',
            entryFee: 'Free',
            locationCoordinates: '18.3273,82.8775',
            activities: ['Trekking', 'Coffee Tasting', 'Tribal Museum Visit', 'Waterfalls'],
        },
        {
            name: 'Tirupati (Tirumala)',
            description: 'The spiritual capital of Andhra Pradesh, home to the sacred Sri Venkateswara Temple on the picturesque Seshachalam Hills.',
            district: 'Tirupati',
            state: 'Andhra Pradesh',
            images: ['https://images.unsplash.com/photo-1600010996884-2a6c8e3703c3?q=80&w=2000&auto=format&fit=crop'],
            bestTimeToVisit: 'September to February',
            timings: '24 Hours',
            entryFee: 'Free',
            locationCoordinates: '13.6833,79.3472',
            activities: ['Temple Visit', 'Trekking (Alipiri Mettu)', 'Sightseeing'],
        },
        {
            name: 'Rishikonda Beach',
            description: 'A stunning, pristine beach in Vizag known for its golden sands, crystal-clear blue waters, and thrilling water sports.',
            district: 'Visakhapatnam',
            state: 'Andhra Pradesh',
            images: ['https://images.unsplash.com/photo-1562919932-bb9dfb84175b?q=80&w=2000&auto=format&fit=crop'],
            bestTimeToVisit: 'October to March',
            timings: '6:00 AM - 10:00 PM',
            entryFee: 'Free',
            locationCoordinates: '17.7816,83.3857',
            activities: ['Surfing', 'Speed Boating', 'Jet Ski', 'Swimming'],
        },
        {
            name: 'Papikondalu',
            description: 'A breathtaking gorge on the Godavari River, often compared to Kashmir for its scenic beauty and dense forested hills.',
            district: 'East Godavari',
            state: 'Andhra Pradesh',
            images: ['https://images.unsplash.com/photo-1616440347437-b1c73416efc2?q=80&w=2000&auto=format&fit=crop'],
            bestTimeToVisit: 'October to January',
            timings: 'Boat timings: 7:00 AM - 5:00 PM',
            entryFee: 'Boat Package Required',
            locationCoordinates: '17.3911,81.5306',
            activities: ['River Cruising', 'Camping', 'Photography', 'Tribal Village Visit'],
        },
        {
            name: 'Gandikota (Grand Canyon of India)',
            description: 'A spectacular gorge formed by the Penna River cutting through the Erramala hills, featuring an ancient fort right on the edge.',
            district: 'Kadapa',
            state: 'Andhra Pradesh',
            images: ['https://images.unsplash.com/photo-1647413693259-715767bb1d97?q=80&w=2000&auto=format&fit=crop'],
            bestTimeToVisit: 'September to February',
            timings: '8:00 AM - 6:00 PM',
            entryFee: 'Free',
            locationCoordinates: '14.8143,78.2863',
            activities: ['Camping', 'Rock Climbing', 'Fort Exploration', 'Photography'],
        }
    ];
    console.log('Seeding destinations...');
    for (const spot of spots) {
        await destinationsService.create(spot);
        console.log(`Created: ${spot.name}`);
    }
    console.log('Done seeding!');
    await app.close();
}
bootstrap();
//# sourceMappingURL=seed-destinations.js.map