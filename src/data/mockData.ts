export const MOCK_PARTNERS = [
    {
        id: 1,
        name: "Sarah Jenkins",
        age: 28,
        location: "New York, USA",
        destination: "Japan or South Korea",
        bio: "Looking for an adventourous partner to explore East Asia. Love street food, photography, and hiking.",
        interests: ["Photography", "Foodie", "Hiking"],
        verified: true,
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "David Chen",
        age: 32,
        location: "London, UK",
        destination: "Patagonia, Argentina",
        bio: "Experienced backpacker looking for a buddy or small group to tackle the W Trek this coming November.",
        interests: ["Backpacking", "Nature", "Budget"],
        verified: true,
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Elena Rodriguez",
        age: 26,
        location: "Madrid, Spain",
        destination: "Bali, Indonesia",
        bio: "Digital nomad traveling to Southeast Asia. Would love to split a villa and co-work!",
        interests: ["Digital Nomad", "Culture", "Beaches"],
        verified: false,
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Michael Smith",
        age: 45,
        location: "Toronto, Canada",
        destination: "Alps, Switzerland",
        bio: "Planning a luxury ski trip. Seeking someone who enjoys the slopes and good wine in the evenings.",
        interests: ["Skiing", "Luxury", "Wine"],
        verified: true,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
];

export const MOCK_GROUPS = [
    {
        id: 1,
        name: "Backpackers Europe 2024",
        description: "A community for anyone planning to backpack across Europe this summer. Share itineraries, tips, and find train buddies!",
        members: 1240,
        isPrivate: false,
        image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Digital Nomads Bali",
        description: "Co-working and co-living arrangements for remote workers heading to Canggu and Ubud. Wi-Fi speeds and cafe recommendations.",
        members: 850,
        isPrivate: false,
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Patagonia W-Trek Planners",
        description: "Private group for organizing logistics, gear sharing, and campsite bookings for the upcoming season in Torres del Paine.",
        members: 42,
        isPrivate: true,
        image: "https://images.unsplash.com/photo-1533250550596-3a7801851e44?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Tokyo Foodie Tour",
        description: "Looking for people to split the cost of high-end omakase and izakaya hopping in Tokyo. Food lovers only!",
        members: 128,
        isPrivate: false,
        image: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
];

export const MOCK_TRIPS = [
    {
        id: 1,
        title: "Iceland Ring Road Adventure",
        destination: "Iceland",
        dates: "Aug 10 - Aug 24, 2024",
        budget: "$1500 - $2000",
        posterName: "Alex M.",
        spotsLeft: 2,
        image: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "Planning to rent a 4x4 campervan and complete the entire Ring Road in Iceland. We'll be stopping at major waterfalls, black sand beaches, and hopefully catching the northern lights!",
        itinerary: [
            { day: 1, plan: "Arrive in Reykjavik, pick up campervan, Blue Lagoon." },
            { day: 2, plan: "Golden Circle: Thingvellir, Geysir, and Gullfoss." },
            { day: 3, plan: "South Coast: Seljalandsfoss, Skogafoss, and Vik." }
        ]
    },
    {
        id: 2,
        title: "Yoga Retreat & Surfing",
        destination: "Costa Rica",
        dates: "Nov 5 - Nov 15, 2024",
        budget: "$800 - $1200",
        posterName: "Sarah J.",
        spotsLeft: 4,
        image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "Looking for laid-back individuals to join a 10-day trip to Santa Teresa. We'll be renting a large Airbnb, taking morning yoga classes, and surfing in the afternoons.",
        itinerary: [
            { day: 1, plan: "Fly into San Jose, shuttle to Santa Teresa." },
            { day: 2, plan: "Morning yoga, afternoon surf lesson." },
            { day: 3, plan: "Beach hopping and exploring Montezuma waterfalls." }
        ]
    },
    {
        id: 3,
        title: "Kyoto Autumn Leaves",
        destination: "Japan",
        dates: "Oct 20 - Nov 5, 2024",
        budget: "$2000+",
        posterName: "Kenji T.",
        spotsLeft: 1,
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "I have an extra spot for a deeply cultural trip to Kyoto during the Koyo (autumn leaves) season. We will be staying in traditional Ryokans and visiting historic temples. Must respect local customs.",
        itinerary: [
            { day: 1, plan: "Arrive in Osaka, train to Kyoto, adjust to time zone." },
            { day: 2, plan: "Arashiyama Bamboo Grove and Tenryu-ji." },
            { day: 3, plan: "Kiyomizu-dera and walking through Gion district." }
        ]
    }
];
