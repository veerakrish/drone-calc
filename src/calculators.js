// src/calculators.js
const droneCalculators = {
    calcFlightTime: (capacityAh, ampDraw) => {
        if (ampDraw <= 0) return 0;
        return (capacityAh * 0.8 / ampDraw) * 60;
    },

    recommendSystem: (payloadKg) => {
        // Core DIY IoT Hardware for ESP32 builds
        const iotStack = {
            mcu: "ESP32-WROOM-32 (Dual Core)",
            imu: "MPU6050 (Accel/Gyro)",
            regulator: "5V/3A BEC (to power ESP32)",
            codeBase: "Arduino / ESP-IDF (C++)"
        };

        if (payloadKg <= 0.4) {
            return { 
                class: "DIY IoT Micro (3-inch)",
                iot: iotStack,
                motor: "1204 5000KV", 
                propeller: "3x2x3 (3-Blade)",
                esc: "20A 4-in-1 (DShot)",
                battery: "3S 650mAh",
                dryWeight: 0.14, batWeight: 0.08, thrustMax: 1.1 
            };
        } else {
            return { 
                class: "DIY IoT Explorer (5-inch)",
                iot: iotStack,
                motor: "2207 1950KV", 
                propeller: "5x4x3 (3-Blade)",
                esc: "45A 4-in-1 (DShot)",
                battery: "4S-6S 1300mAh",
                dryWeight: 0.40, batWeight: 0.20, thrustMax: 4.2 
            };
        }
    }
};

module.exports = droneCalculators;
