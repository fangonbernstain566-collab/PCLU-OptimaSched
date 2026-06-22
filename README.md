Project Update: PCLU-OptimaSched Status
Team, we have successfully migrated our infrastructure to a production-ready setup. Please review the following before pulling the latest changes:

1. Tech Stack Overview
Database: PostgreSQL (managed by Prisma).

Backend: Node.js + Express (TypeScript).

Frontend: React + Tailwind CSS.

ORM: Prisma v5.22.0 (Stable).

2. Getting Started (Setup for Teammates)
To run the project on your machine, follow these steps:

Clone the Repo: git clone [URL]

Environment Variables: Create a .env file in the backend/ directory.

Set DATABASE_URL="postgresql://username:password@localhost:5432/PCLU_OptimaSched"

Install Dependencies: Run npm install in both frontend/ and backend/ folders.

Database Sync: * Ensure you have PostgreSQL running locally.

Run npx prisma db push to generate your local tables.

Run npx prisma generate to sync the Prisma client.

Run the Project: Use npm run dev in both folders.

3. Database Management Protocol
Do not modify the database manually via pgAdmin. Any schema changes (adding tables, new fields) must be done by editing backend/prisma/schema.prisma.

After modifying the schema, always run npx prisma migrate dev --name your_migration_name so the changes are tracked in Git.

4. Current Phase
We are currently in Phase 6: Frontend/Backend Integration. The RoomMatrix component is now dynamically fetching real data from the Express API rather than using hardcoded mocks.

Why this is the correct approach
By providing this, you ensure that your team follows the same "Single Source of Truth" principle:

Uniformity: Everyone uses the same database schema defined in schema.prisma.

Stability: Everyone uses the same version of Prisma (5.22.0).

Traceability: Every database change is documented in the migrations/ folder, which is committed to Git.