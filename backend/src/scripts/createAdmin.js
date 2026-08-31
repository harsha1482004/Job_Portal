/**
 * One-off CLI script to create (or promote) an admin account.
 *
 * Usage:
 *   node src/scripts/createAdmin.js "Admin Name" admin@example.com "SomePassword123"
 *
 * Admins are intentionally NOT creatable through the public /register
 * endpoint (that would let anyone grant themselves admin access), so
 * this script is the supported way to create the first admin user.
 */

const path = require("path");
const dotenv = require("dotenv");
dotenv.config({ path: path.join(__dirname, "../../.env") });

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

async function main() {

    const [name, email, password] = process.argv.slice(2);

    if (!name || !email || !password) {
        console.error(
            'Usage: node src/scripts/createAdmin.js "Full Name" email@example.com "Password123"'
        );
        process.exit(1);
    }

    if (password.length < 6) {
        console.error("Password must be at least 6 characters");
        process.exit(1);
    }

    if (!process.env.MONGO_URI) {
        console.error("MONGO_URI is not set (check your .env file)");
        process.exit(1);
    }

    await mongoose.connect(process.env.MONGO_URI);

    const existing = await User.findOne({ email });

    if (existing) {
        existing.role = "admin";
        await existing.save();
        console.log(`Existing user ${email} promoted to admin.`);
    } else {
        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            name,
            email,
            password: hashedPassword,
            role: "admin"
        });

        console.log(`Admin account created for ${email}.`);
    }

    await mongoose.disconnect();
    process.exit(0);
}

main().catch((error) => {
    console.error(error);
    process.exit(1);
});