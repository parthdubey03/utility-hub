-- Migration to support Multi-Service Cart bookings and formal Invoicing
-- Run this in the Supabase SQL Editor

-- 1. Add line_items column for JSONB line-item details
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS line_items JSONB DEFAULT '[]'::jsonb;

-- 2. Add pricing columns for formal billing computations
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS subtotal NUMERIC DEFAULT 0;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS tax NUMERIC DEFAULT 0;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS grand_total NUMERIC DEFAULT 0;

-- 3. Enable index on line_items for faster queries (optional, helpful for future analytics)
CREATE INDEX IF NOT EXISTS idx_bookings_line_items ON bookings USING gin (line_items);

-- 4. Comments to document fields
COMMENT ON COLUMN bookings.line_items IS 'Stores array of BookingLineItem objects (category, plan, price, quantity, worker, status)';
COMMENT ON COLUMN bookings.subtotal IS 'Recomputed sum of all items in the cart before tax/discount';
COMMENT ON COLUMN bookings.tax IS 'Configuration-driven calculated tax amount';
COMMENT ON COLUMN bookings.grand_total IS 'Final total amount payable by the customer';
