CREATE TABLE IF NOT EXISTS reviews (
  id SERIAL PRIMARY KEY,
  contract_id INTEGER UNIQUE NOT NULL REFERENCES contracts(id) ON DELETE CASCADE,
  reviewer_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  freelancer_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT comment_min_length CHECK (LENGTH(comment) >= 20)
);

CREATE INDEX idx_reviews_freelancer ON reviews(freelancer_id);
CREATE INDEX idx_reviews_contract ON reviews(contract_id);
CREATE INDEX idx_reviews_created ON reviews(created_at DESC);
CREATE INDEX idx_reviews_rating ON reviews(rating);
