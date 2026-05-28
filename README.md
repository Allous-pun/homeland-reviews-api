# Homeland Jobs Reviews API

## Features Implemented

### POST /api/reviews
- ✅ Only clients with approved contracts can leave reviews
- ✅ Maximum one review per contract
- ✅ Rating validation (1-5 integer)
- ✅ Comment minimum 20 characters
- ✅ Atomic update of freelancer's average_rating
- ✅ Returns updated freelancer profile

### GET /api/freelancers/:id/reviews
- ✅ Paginated list (page & limit query params)
- ✅ Returns rating, comment, reviewer info, created_at
- ✅ Includes pagination metadata

## Quick Start

### 1. Install Dependencies
\`\`\`bash
npm install
\`\`\`

### 2. Setup Database
\`\`\`bash
# Create PostgreSQL database
createdb homeland_jobs

# Run migrations in order
psql -d homeland_jobs -f migrations/001_create_users_table.sql
psql -d homeland_jobs -f migrations/002_create_contracts_table.sql
psql -d homeland_jobs -f migrations/003_create_reviews_table.sql
\`\`\`

### 3. Configure Environment
\`\`\`bash
cp .env.example .env
# Edit .env with your database credentials
\`\`\`

### 4. Start Server
\`\`\`bash
npm run dev
\`\`\`

## API Usage Examples

### Create a Review
\`\`\`bash
curl -X POST http://localhost:3000/api/reviews \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "contract_id": 123,
    "rating": 5,
    "comment": "Excellent work! Very professional and delivered ahead of schedule."
  }'
\`\`\`

### Get Freelancer Reviews
\`\`\`bash
curl "http://localhost:3000/api/freelancers/456/reviews?page=1&limit=10"
\`\`\`

## Testing
\`\`\`bash
npm test
\`\`\`

## Database Schema
- **users**: Stores client and freelancer profiles with average_rating
- **contracts**: Links clients and freelancers with status tracking
- **reviews**: Stores ratings, comments with contract uniqueness constraint
