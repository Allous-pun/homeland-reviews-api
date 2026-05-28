TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiZW1haWwiOiJjbGllbnRAZXhhbXBsZS5jb20iLCJyb2xlIjoiY2xpZW50IiwiaWF0IjoxNzc5OTY4ODgwLCJleHAiOjE3ODA1NzM2ODB9.U04o8yelh0C3BH8M7Ce7dpdGOk3tnm7pDDxyypZaQLw"

# TEST 1: Create review (should succeed)
curl -X POST http://localhost:3000/api/reviews \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "contract_id": 1,
    "rating": 5,
    "comment": "Excellent work! Very professional and delivered on time. Highly recommended!"
  }'

# TEST 2: Get reviews (paginated)
curl "http://localhost:3000/api/freelancers/2/reviews?page=1&limit=10"

# TEST 3: Show validation fails
curl -X POST http://localhost:3000/api/reviews \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "contract_id": 1,
    "rating": 6,
    "comment": "Short"
  }'

# TEST 4: Show duplicate review fails
curl -X POST http://localhost:3000/api/reviews \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "contract_id": 1,
    "rating": 4,
    "comment": "This is another review attempt that should fail due to duplicate contract."
  }'
