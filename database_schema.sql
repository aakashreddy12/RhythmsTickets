-- Create shows table
CREATE TABLE IF NOT EXISTS shows (
  id VARCHAR(50) PRIMARY KEY,
  name TEXT NOT NULL,
  date TEXT NOT NULL,
  time TEXT NOT NULL,
  price INTEGER NOT NULL,
  total_seats INTEGER NOT NULL,
  available_seats INTEGER NOT NULL,
  venue TEXT NOT NULL,
  description TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create seats table
CREATE TABLE IF NOT EXISTS seats (
  id VARCHAR(100) PRIMARY KEY,
  show_id VARCHAR(50) NOT NULL REFERENCES shows(id) ON DELETE CASCADE,
  row VARCHAR(2) NOT NULL,
  number INTEGER NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'available', -- available, booked, selected
  price INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(show_id, row, number)
);

-- Create bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id VARCHAR(50) PRIMARY KEY,
  show_id VARCHAR(50) NOT NULL REFERENCES shows(id) ON DELETE CASCADE,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  seats TEXT[] NOT NULL, -- Array of seat IDs
  total_amount INTEGER NOT NULL,
  booking_date TIMESTAMP WITH TIME ZONE NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'confirmed', -- pending, confirmed, cancelled
  qr_code TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_seats_show_id ON seats(show_id);
CREATE INDEX IF NOT EXISTS idx_seats_status ON seats(status);
CREATE INDEX IF NOT EXISTS idx_bookings_show_id ON bookings(show_id);
CREATE INDEX IF NOT EXISTS idx_bookings_customer_email ON bookings(customer_email);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);

-- Insert sample data for 70MM Short Film Contest
INSERT INTO shows (id, name, date, time, price, total_seats, available_seats, venue, description)
VALUES 
  ('1', 'Show 1 - Morning', 'December 15, 2024', '10:00 AM', 150, 100, 100, 'GRIET Auditorium', 'Opening ceremony + Short films screening'),
  ('2', 'Show 2 - Afternoon', 'December 15, 2024', '2:00 PM', 150, 100, 100, 'GRIET Auditorium', 'Short films screening + Guest interactions'),
  ('3', 'Show 3 - Evening', 'December 15, 2024', '6:00 PM', 200, 100, 100, 'GRIET Auditorium', 'Finals + Award ceremony')
ON CONFLICT (id) DO NOTHING;

-- Generate seats for Show 1
INSERT INTO seats (id, show_id, row, number, status, price)
SELECT 
  '1-' || chr(65 + (i / 10)::int) || (i % 10 + 1)::text,
  '1',
  chr(65 + (i / 10)::int),
  i % 10 + 1,
  'available',
  150
FROM generate_series(0, 99) AS t(i)
ON CONFLICT (id) DO NOTHING;

-- Generate seats for Show 2
INSERT INTO seats (id, show_id, row, number, status, price)
SELECT 
  '2-' || chr(65 + (i / 10)::int) || (i % 10 + 1)::text,
  '2',
  chr(65 + (i / 10)::int),
  i % 10 + 1,
  'available',
  150
FROM generate_series(0, 99) AS t(i)
ON CONFLICT (id) DO NOTHING;

-- Generate seats for Show 3
INSERT INTO seats (id, show_id, row, number, status, price)
SELECT 
  '3-' || chr(65 + (i / 10)::int) || (i % 10 + 1)::text,
  '3',
  chr(65 + (i / 10)::int),
  i % 10 + 1,
  'available',
  200
FROM generate_series(0, 99) AS t(i)
ON CONFLICT (id) DO NOTHING;
