import { db } from "./db";
import { users } from "@shared/schema";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";

async function seedAdminUser() {
  try {
    // Check if admin user already exists
    const existingAdmin = await db.select().from(users).where(eq(users.username, "admin"));
    
    if (existingAdmin.length > 0) {
      console.log("✓ Admin user already exists");
      return;
    }

    // Create admin user with hashed password
    const hashedPassword = await bcrypt.hash("admin123", 10);
    
    const [admin] = await db.insert(users).values({
      username: "admin",
      email: "admin@esbe.edu",
      password: hashedPassword,
      role: "admin",
      active: true,
    }).returning();

    console.log("✓ Admin user created successfully");
    console.log("  Username: admin");
    console.log("  Password: admin123");
    console.log("  Email:", admin.email);
    console.log("\n⚠️  Please change the password after first login!");
  } catch (error) {
    console.error("✗ Failed to seed admin user:", error);
    throw error;
  } finally {
    process.exit(0);
  }
}

seedAdminUser();
