CREATE TABLE orders (
  id text PRIMARY KEY,
  customer text NOT NULL,
  status text NOT NULL CHECK (status IN ('open', 'shipped', 'cancelled')),
  total_cents integer NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
