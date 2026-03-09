require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const app = express();

// ── Middleware ──────────────────────────────────────────────────
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

// ── Database Connection ─────────────────────────────────────────
mongoose
    .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/smartstayDB", {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    .then(async () => {
        console.log("✅ MongoDB connected to smartstayDB");
        await seedDatabase(); // Seed sample data on first run
    })
    .catch((err) => console.error("❌ MongoDB connection error:", err));

// ── Routes ──────────────────────────────────────────────────────
const authRoutes = require("./routes/auth");
const roomRoutes = require("./routes/rooms");
const bookingRoutes = require("./routes/bookings");
const reviewRoutes = require("./routes/reviews");
const adminRoutes = require("./routes/admin");

app.use("/api/auth", authRoutes);
app.use("/api/rooms", roomRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/admin", adminRoutes);

// ── Catch-all: serve frontend ───────────────────────────────────
app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// ── Seed Database ────────────────────────────────────────────────
async function seedDatabase() {
    const Room = require("./models/Room");
    const User = require("./models/User");
    const bcrypt = require("bcryptjs");

    const existingRooms = await Room.countDocuments();
    if (existingRooms === 0) {
        console.log("🌱 Seeding sample rooms...");
        await Room.insertMany([
            {
                name: "Cozy Single Retreat",
                type: "Single",
                price: 2000,
                description:
                    "A beautifully appointed single room with a king-sized bed, perfect for solo travelers seeking comfort and style.",
                amenities: ["Free WiFi", "AC", "TV", "Mini Bar", "Room Service"],
                images: [
                    "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800",
                    "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800",
                ],
                capacity: 1,
                size: "25 sqm",
                floor: 2,
                rating: 4.2,
                reviewCount: 18,
            },
            {
                name: "Deluxe Garden View",
                type: "Deluxe",
                price: 3500,
                description:
                    "Spacious deluxe room with a stunning garden view, premium furnishings, and a luxurious en-suite bathroom.",
                amenities: [
                    "Free WiFi",
                    "AC",
                    "Smart TV",
                    "Mini Bar",
                    "Jacuzzi",
                    "Balcony",
                    "Room Service",
                ],
                images: [
                    "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800",
                    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800",
                ],
                capacity: 2,
                size: "40 sqm",
                floor: 4,
                rating: 4.6,
                reviewCount: 34,
            },
            {
                name: "Royal Ocean Suite",
                type: "Suite",
                price: 6500,
                description:
                    "Indulge in the ultimate luxury experience with panoramic ocean views, a private lounge, and bespoke butler service.",
                amenities: [
                    "Free WiFi",
                    "AC",
                    "Smart TV",
                    "Full Bar",
                    "Private Jacuzzi",
                    "Butler Service",
                    "Private Terrace",
                    "Dining Area",
                ],
                images: [
                    "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800",
                    "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800",
                ],
                capacity: 2,
                size: "80 sqm",
                floor: 8,
                rating: 4.9,
                reviewCount: 52,
            },
            {
                name: "Presidential Grand Suite",
                type: "Presidential",
                price: 12000,
                description:
                    "The pinnacle of luxury. A two-floor suite with a private pool, home theatre, gourmet kitchen, and 24/7 concierge.",
                amenities: [
                    "Free WiFi",
                    "AC",
                    "Home Theatre",
                    "Private Pool",
                    "Gourmet Kitchen",
                    "24/7 Concierge",
                    "Limousine",
                    "Spa Access",
                    "Helipad Access",
                ],
                images: [
                    "https://images.unsplash.com/photo-1631049552057-403cdb8f0658?w=800",
                    "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800",
                ],
                capacity: 4,
                size: "200 sqm",
                floor: 12,
                rating: 5.0,
                reviewCount: 21,
            },
            {
                name: "Deluxe City View",
                type: "Deluxe",
                price: 4000,
                description:
                    "Wake up to breathtaking city skyline views. This deluxe room blends modern design with every luxury comfort.",
                amenities: [
                    "Free WiFi",
                    "AC",
                    "Smart TV",
                    "Espresso Machine",
                    "Bathtub",
                    "Work Desk",
                ],
                images: [
                    "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800",
                    "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800",
                ],
                capacity: 2,
                size: "45 sqm",
                floor: 6,
                rating: 4.4,
                reviewCount: 29,
            },
            {
                name: "Honeymoon Suite",
                type: "Suite",
                price: 8000,
                description:
                    "Crafted for romance. A private suite with rose petal turndown service, champagne welcome, and a starlit terrace.",
                amenities: [
                    "Free WiFi",
                    "AC",
                    "Smart TV",
                    "Champagne Welcome",
                    "Rose Petal Service",
                    "Private Terrace",
                    "Jacuzzi",
                    "Couple Spa",
                ],
                images: [
                    "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=800",
                    "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800",
                ],
                capacity: 2,
                size: "70 sqm",
                floor: 10,
                rating: 4.8,
                reviewCount: 43,
            },
        ]);
        console.log("✅ Rooms seeded!");
    }

    const existingAdmin = await User.findOne({ role: "admin" });
    if (!existingAdmin) {
        console.log("🌱 Seeding admin user...");
        const hashed = await bcrypt.hash("admin123", 10);
        await User.create({
            name: "SmartStay Admin",
            email: "admin@smartstay.com",
            password: hashed,
            role: "admin",
        });
        console.log("✅ Admin seeded! Email: admin@smartstay.com | Password: admin123");
    }
}

// ── Start Server ────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`\n🏨 SmartStay Server running at http://localhost:${PORT}`);
    console.log(`📋 Admin Login → Email: admin@smartstay.com | Password: admin123\n`);
});
