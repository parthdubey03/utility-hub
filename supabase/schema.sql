DO $$ BEGIN
    CREATE TYPE booking_status AS ENUM ('pending', 'confirmed', 'in-progress', 'completed', 'cancelled', 'rescheduled');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Create bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  phone_number TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  service_category TEXT NOT NULL,
  preferred_date DATE NOT NULL,
  preferred_time TEXT NOT NULL,
  problem_description TEXT NOT NULL,
  image_url TEXT,
  status booking_status DEFAULT 'pending',
  assigned_worker_id UUID,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create workers table
CREATE TABLE IF NOT EXISTS workers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id TEXT UNIQUE NOT NULL, -- Short readable ID (e.g. W-001)
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  alternate_phone TEXT,
  aadhaar_number TEXT NOT NULL,
  pan_number TEXT,
  full_address TEXT NOT NULL,
  categories TEXT[] NOT NULL DEFAULT '{}',
  rating DECIMAL(3,2) DEFAULT 0.0,
  completed_jobs INTEGER DEFAULT 0,
  is_available BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  service_type TEXT NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT NOT NULL,
  date DATE DEFAULT CURRENT_DATE,
  city TEXT NOT NULL,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE workers ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

-- Create policies (Public access for now, should be secured later)
CREATE POLICY "Public read bookings" ON bookings FOR SELECT USING (true);
CREATE POLICY "Public insert bookings" ON bookings FOR INSERT WITH CHECK (true);
CREATE POLICY "Public update bookings" ON bookings FOR UPDATE USING (true);

CREATE POLICY "Public read workers" ON workers FOR SELECT USING (true);
CREATE POLICY "Public insert workers" ON workers FOR INSERT WITH CHECK (true);
CREATE POLICY "Public update workers" ON workers FOR UPDATE USING (true);
CREATE POLICY "Public read testimonials" ON testimonials FOR SELECT USING (true);

-- Insert some mock workers
INSERT INTO workers (worker_id, name, phone, aadhaar_number, full_address, categories, rating, completed_jobs) VALUES
('W-001', 'Rahul Sharma', '9876543210', '123456789012', '123, Main St, New Delhi', ARRAY['ac-repair', 'electrician'], 4.8, 156),
('W-002', 'Vikram Singh', '9876543211', '987654321098', '456, Park Ave, Mumbai', ARRAY['plumbing'], 4.5, 89);
