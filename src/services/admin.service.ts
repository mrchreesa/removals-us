import { getDatabase } from "@/lib/mongodb";
import bcrypt from "bcryptjs";
import { ObjectId } from "mongodb";

export type AdminRole = "super_admin" | "admin";

export interface Admin {
	_id?: string;
	username: string;
	email: string;
	password: string;
	role: AdminRole;
	createdAt: Date;
	updatedAt: Date;
	createdBy?: string; // ID of the admin who created this user
	lastLogin?: Date;
}

export interface AdminWithoutPassword extends Omit<Admin, "password"> {
	_id: string;
}

const COLLECTION_NAME = "admins";

export class AdminService {
	/**
	 * Create a new admin user
	 */
	static async createAdmin(adminData: { username: string; email: string; password: string; role: AdminRole; createdBy?: string }): Promise<AdminWithoutPassword> {
		const db = await getDatabase();
		const collection = db.collection(COLLECTION_NAME);

		// Check if username or email already exists
		const existingAdmin = await collection.findOne({
			$or: [{ username: adminData.username }, { email: adminData.email }],
		});

		if (existingAdmin) {
			throw new Error("Username or email already exists");
		}

		// Hash password
		const hashedPassword = await bcrypt.hash(adminData.password, 12);

		const adminDoc = {
			...adminData,
			password: hashedPassword,
			createdAt: new Date(),
			updatedAt: new Date(),
		};

		const result = await collection.insertOne(adminDoc);

		// Return admin without password
		const { password, ...adminWithoutPassword } = adminDoc;
		return {
			...adminWithoutPassword,
			_id: result.insertedId.toString(),
		};
	}

	/**
	 * Authenticate admin user
	 */
	static async authenticate(usernameOrEmail: string, password: string): Promise<AdminWithoutPassword | null> {
		const db = await getDatabase();
		const collection = db.collection(COLLECTION_NAME);

		// Find admin by username or email
		const admin = await collection.findOne({
			$or: [{ username: usernameOrEmail }, { email: usernameOrEmail }],
		});

		if (!admin) {
			return null;
		}

		// Verify password
		const isPasswordValid = await bcrypt.compare(password, admin.password as string);

		if (!isPasswordValid) {
			return null;
		}

		// Update last login
		await collection.updateOne({ _id: admin._id }, { $set: { lastLogin: new Date() } });

		// Return admin without password
		const { password: _, ...adminWithoutPassword } = admin;
		return {
			...adminWithoutPassword,
			_id: admin._id.toString(),
		} as AdminWithoutPassword;
	}

	/**
	 * Get admin by ID
	 */
	static async getAdminById(id: string): Promise<AdminWithoutPassword | null> {
		const db = await getDatabase();
		const collection = db.collection(COLLECTION_NAME);

		const admin = await collection.findOne({ _id: new ObjectId(id) });

		if (!admin) {
			return null;
		}

		const { password, ...adminWithoutPassword } = admin;
		return {
			...adminWithoutPassword,
			_id: admin._id.toString(),
		} as AdminWithoutPassword;
	}

	/**
	 * Get all admins (without passwords)
	 */
	static async getAllAdmins(): Promise<AdminWithoutPassword[]> {
		const db = await getDatabase();
		const collection = db.collection(COLLECTION_NAME);

		const admins = await collection.find({}).sort({ createdAt: -1 }).toArray();

		return admins.map((admin) => {
			const { password, ...adminWithoutPassword } = admin;
			return {
				...adminWithoutPassword,
				_id: admin._id.toString(),
			} as AdminWithoutPassword;
		});
	}

	/**
	 * Delete admin by ID (only super_admin can do this)
	 */
	static async deleteAdmin(id: string): Promise<boolean> {
		const db = await getDatabase();
		const collection = db.collection(COLLECTION_NAME);

		// Prevent deleting the last super admin
		const admin = await collection.findOne({ _id: new ObjectId(id) });
		if (admin && admin.role === "super_admin") {
			const superAdminCount = await collection.countDocuments({ role: "super_admin" });
			if (superAdminCount <= 1) {
				throw new Error("Cannot delete the last super admin");
			}
		}

		const result = await collection.deleteOne({ _id: new ObjectId(id) });
		return result.deletedCount > 0;
	}

	/**
	 * Update admin role
	 */
	static async updateAdminRole(id: string, role: AdminRole): Promise<boolean> {
		const db = await getDatabase();
		const collection = db.collection(COLLECTION_NAME);

		// Prevent changing the last super admin to admin
		const admin = await collection.findOne({ _id: new ObjectId(id) });
		if (admin && admin.role === "super_admin" && role !== "super_admin") {
			const superAdminCount = await collection.countDocuments({ role: "super_admin" });
			if (superAdminCount <= 1) {
				throw new Error("Cannot change the role of the last super admin");
			}
		}

		const result = await collection.updateOne({ _id: new ObjectId(id) }, { $set: { role, updatedAt: new Date() } });

		return result.modifiedCount > 0;
	}

	/**
	 * Change admin password
	 */
	static async changePassword(id: string, newPassword: string): Promise<boolean> {
		const db = await getDatabase();
		const collection = db.collection(COLLECTION_NAME);

		const hashedPassword = await bcrypt.hash(newPassword, 12);

		const result = await collection.updateOne({ _id: new ObjectId(id) }, { $set: { password: hashedPassword, updatedAt: new Date() } });

		return result.modifiedCount > 0;
	}

	/**
	 * Initialize first super admin (for setup)
	 */
	static async initializeSuperAdmin(username: string, email: string, password: string): Promise<AdminWithoutPassword> {
		const db = await getDatabase();
		const collection = db.collection(COLLECTION_NAME);

		// Check if any admin exists
		const adminCount = await collection.countDocuments({});

		if (adminCount > 0) {
			throw new Error("Admin users already exist. Use the admin panel to create new admins.");
		}

		return this.createAdmin({
			username,
			email,
			password,
			role: "super_admin",
		});
	}
}
