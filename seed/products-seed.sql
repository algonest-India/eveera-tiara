-- Products seed data for Eveera Tiara E-commerce
-- This SQL file contains sample product data to populate your Supabase database

-- Note: Make sure you have created the following tables in Supabase:
-- - products
-- - profiles
-- - orders
-- - order_items

-- Products table structure (if not already created):
-- CREATE TABLE products (
--     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
--     name VARCHAR(255) NOT NULL,
--     description TEXT,
--     price DECIMAL(10, 2) NOT NULL,
--     category VARCHAR(100),
--     image_url TEXT,
--     stock INTEGER DEFAULT 0,
--     featured BOOLEAN DEFAULT false,
--     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
--     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
-- );

-- Insert sample perfume products (Prices in Indian Rupees)
INSERT INTO products (name, description, price, category, image_url, stock, featured) VALUES
('Elegant Rose Perfume', 'A luxurious floral fragrance with notes of rose, jasmine, and vanilla. Perfect for evening wear and special occasions.', 2999.00, 'Perfume', 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&h=500&fit=crop', 25, true),
('Fresh Citrus Eau de Parfum', 'Energizing citrus blend with bergamot, lemon, and orange. Ideal for daytime wear and summer days.', 1899.00, 'Perfume', 'https://images.unsplash.com/photo-1595425970377-c970029bfaa7?w=500&h=500&fit=crop', 30, true),
('Mystic Woods Fragrance', 'Deep and mysterious with sandalwood, cedar, and patchouli notes. A sophisticated unisex scent.', 3499.00, 'Perfume', 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=500&h=500&fit=crop', 20, true),
('Lavender Dreams Perfume', 'Calming lavender fragrance with hints of chamomile and vanilla. Perfect for relaxation and bedtime.', 1599.00, 'Perfume', 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=500&h=500&fit=crop', 35, false),
('Ocean Breeze Eau de Toilette', 'Fresh aquatic scent with marine notes and sea salt. Refreshing and invigorating.', 2199.00, 'Perfume', 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=500&h=500&fit=crop', 28, true),
('Vanilla Orchid Perfume', 'Sweet and floral with vanilla, orchid, and white musk. A romantic and feminine fragrance.', 2499.00, 'Perfume', 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=500&h=500&fit=crop', 22, true),
('Spicy Cinnamon Cologne', 'Warm and spicy with cinnamon, clove, and amber. Perfect for winter and festive occasions.', 2799.00, 'Perfume', 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=500&h=500&fit=crop', 18, false),
('Gardenia Bloom Eau de Parfum', 'Elegant white floral with gardenia, tuberose, and jasmine. A classic and timeless scent.', 3299.00, 'Perfume', 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=500&h=500&fit=crop', 15, true),
('Mint & Eucalyptus Fresh', 'Cooling and refreshing with mint, eucalyptus, and green tea. Ideal for hot weather.', 1799.00, 'Perfume', 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=500&h=500&fit=crop', 32, false),
('Amber & Musk Luxury', 'Rich and warm with amber, musk, and oud. A premium fragrance for special moments.', 4499.00, 'Perfume', 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=500&h=500&fit=crop', 12, true),
('Peach Blossom Perfume', 'Delicate and fruity with peach, apricot, and honey. Sweet and charming fragrance.', 1999.00, 'Perfume', 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=500&h=500&fit=crop', 27, false),
('Sandalwood & Incense', 'Sacred and meditative with sandalwood, frankincense, and myrrh. A spiritual fragrance.', 3699.00, 'Perfume', 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=500&h=500&fit=crop', 16, true),
('Tropical Paradise Eau de Toilette', 'Exotic blend of coconut, pineapple, and hibiscus. Brings vacation vibes to your day.', 2299.00, 'Perfume', 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=500&h=500&fit=crop', 24, false),
('Cherry Blossom Delight', 'Light and airy with cherry blossom, white tea, and bamboo. A delicate spring fragrance.', 2099.00, 'Perfume', 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=500&h=500&fit=crop', 29, false),
('Premium Perfume Gift Set', 'Luxury gift set containing 3 best-selling fragrances in elegant packaging. Perfect for gifting.', 6999.00, 'Gift Set', 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=500&h=500&fit=crop', 10, true);

-- Profiles table structure (if not already created):
-- CREATE TABLE profiles (
--     id UUID PRIMARY KEY REFERENCES auth.users(id),
--     email VARCHAR(255) NOT NULL,
--     full_name VARCHAR(255),
--     role VARCHAR(50) DEFAULT 'customer',
--     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
--     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
-- );

-- Orders table structure (if not already created):
-- CREATE TABLE orders (
--     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
--     user_id UUID REFERENCES profiles(id),
--     total_amount DECIMAL(10, 2) NOT NULL,
--     shipping_address TEXT,
--     payment_method VARCHAR(50),
--     status VARCHAR(50) DEFAULT 'pending',
--     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
--     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
-- );

-- Order items table structure (if not already created):
-- CREATE TABLE order_items (
--     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
--     order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
--     product_id UUID REFERENCES products(id),
--     quantity INTEGER NOT NULL,
--     price DECIMAL(10, 2) NOT NULL,
--     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
-- );

-- Enable Row Level Security (RLS) policies (adjust as needed for your security requirements)
-- ALTER TABLE products ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- Example RLS policies (adjust based on your requirements):
-- Products: Public read access
-- CREATE POLICY "Products are viewable by everyone" ON products FOR SELECT USING (true);

-- Profiles: Users can view their own profile
-- CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);

-- Orders: Users can view their own orders
-- CREATE POLICY "Users can view own orders" ON orders FOR SELECT USING (auth.uid() = user_id);

-- Order items: Users can view items from their own orders
-- CREATE POLICY "Users can view own order items" ON order_items FOR SELECT 
--     USING (EXISTS (SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid()));

