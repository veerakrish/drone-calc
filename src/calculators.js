// src/calculators.js
const droneCalculators = {
    calcFlightTime: (capacityAh, ampDraw) => {
        if (ampDraw <= 0) return 0;
        return (capacityAh * 0.8 / ampDraw) * 60;
    },

    recommendSystem: (payloadKg) => {
        // Recommendations based on industry standard builds for specific payload classes
        if (payloadKg <= 0.3) {
            return { 
                class: "3.5-inch Micro/Cinewhoop", 
                motor: "1404 3500KV", 
                propeller: "3.5x3x3 (3-Blade High-Grip)",
                esc: "35A 4-in-1", 
                battery: "4S 850mAh", 
                dryWeight: 0.18, batWeight: 0.10, thrustMax: 1.4 
            };
        } else if (payloadKg <= 0.8) {
            return { 
                class: "5-inch Standard/Freestyle", 
                motor: "2207 1950KV", 
                propeller: "5x4.3x3 (3-Blade Freestyle)",
                esc: "50A 4-in-1", 
                battery: "6S 1300mAh", 
                dryWeight: 0.42, batWeight: 0.22, thrustMax: 4.8 
            };
        } else if (payloadKg <= 2.0) {
            return { 
                class: "7-inch Long Range", 
                motor: "2807 1300KV", 
                propeller: "7x4x2 (2-Blade High Efficiency)",
                esc: "60A Single", 
                battery: "6S 5000mAh", 
                dryWeight: 0.85, batWeight: 0.75, thrustMax: 9.2 
            };
        } else {
            return { 
                class: "10-inch Heavy Lift", 
                motor: "3115 900KV", 
                propeller: "10x4.5x2 (Carbon Fiber 2-Blade)",
                esc: "80A+", 
                battery: "6S 10000mAh", 
                dryWeight: 1.8, batWeight: 2.1, thrustMax: 18.5 
            };
        }
    }
};

module.exports = droneCalculators;
