import bcrypt from "bcryptjs";
import { MongoClient } from "mongodb";

const MIN_PASSWORD_LENGTH = 8;
const COLLECTION_NAME = "admins";

function parseArgs(argv) {
	const parsed = {};

	for (let index = 0; index < argv.length; index += 1) {
		const current = argv[index];
		const next = argv[index + 1];

		if (!current.startsWith("--")) {
			continue;
		}

		const key = current.slice(2);
		parsed[key] = next && !next.startsWith("--") ? next : true;

		if (parsed[key] === next) {
			index += 1;
		}
	}

	return parsed;
}

function requireString(value, message) {
	if (!value || typeof value !== "string" || value.trim() === "") {
		throw new Error(message);
	}

	return value.trim();
}

async function main() {
	const args = parseArgs(process.argv.slice(2));
	const mongoUrl = requireString(process.env.MONGODB_URL, "MONGODB_URL is required");
	const username = requireString(args.username ?? process.env.ADMIN_USERNAME, "Missing username. Pass --username or set ADMIN_USERNAME.");
	const email = requireString(args.email ?? process.env.ADMIN_EMAIL, "Missing email. Pass --email or set ADMIN_EMAIL.");
	const password = requireString(args.password ?? process.env.ADMIN_PASSWORD, "Missing password. Pass --password or set ADMIN_PASSWORD.");
	const dbName = (args.db ?? process.env.MONGODB_DB_NAME ?? "removals").trim();

	if (password.length < MIN_PASSWORD_LENGTH) {
		throw new Error(`Password must be at least ${MIN_PASSWORD_LENGTH} characters long.`);
	}

	const client = new MongoClient(mongoUrl);

	try {
		await client.connect();
		const db = client.db(dbName);
		const collection = db.collection(COLLECTION_NAME);

		const adminCount = await collection.countDocuments({});
		if (adminCount > 0) {
			throw new Error("Admin users already exist. Use the admin panel to create additional admins.");
		}

		const existingAdmin = await collection.findOne({
			$or: [{ username }, { email }],
		});

		if (existingAdmin) {
			throw new Error("Username or email already exists.");
		}

		const hashedPassword = await bcrypt.hash(password, 12);

		const result = await collection.insertOne({
			username,
			email,
			password: hashedPassword,
			role: "super_admin",
			createdAt: new Date(),
			updatedAt: new Date(),
		});

		console.log("Super admin created successfully.");
		console.log(`Admin ID: ${result.insertedId.toString()}`);
		console.log(`Username: ${username}`);
		console.log(`Email: ${email}`);
	} finally {
		await client.close();
	}
}

main().catch((error) => {
	console.error(error.message);
	process.exit(1);
});
