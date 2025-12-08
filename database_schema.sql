-- VA Gourmet Menu Database Schema
-- PostgreSQL

-- Create menu_items table
CREATE TABLE menu_items (
    id SERIAL PRIMARY KEY,
    category VARCHAR(50) NOT NULL,
    subcategory VARCHAR(50),
    name VARCHAR(100) NOT NULL,
    description TEXT,
    carb_servings DECIMAL(3,1) NOT NULL DEFAULT 0,
    high_sodium BOOLEAN DEFAULT FALSE,
    available BOOLEAN DEFAULT TRUE,
    price DECIMAL(6,2),
    image_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create menu_item_options table (for customizable options)
CREATE TABLE menu_item_options (
    id SERIAL PRIMARY KEY,
    menu_item_id INTEGER REFERENCES menu_items(id) ON DELETE CASCADE,
    option_name VARCHAR(100) NOT NULL,
    option_type VARCHAR(50), -- 'bread', 'protein', 'topping', etc.
    additional_carbs DECIMAL(3,1) DEFAULT 0,
    additional_price DECIMAL(6,2) DEFAULT 0
);

-- Create patients/users table
CREATE TABLE patients (
    id SERIAL PRIMARY KEY,
    patient_id VARCHAR(50) UNIQUE NOT NULL, -- Hospital patient ID
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    room_number VARCHAR(20),
    phone_extension VARCHAR(10),
    dietary_restrictions TEXT[], -- Array of restrictions
    max_carbs_per_meal INTEGER DEFAULT 6,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create orders table
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    patient_id INTEGER REFERENCES patients(id) ON DELETE SET NULL,
    order_number VARCHAR(20) UNIQUE NOT NULL,
    status VARCHAR(20) DEFAULT 'PENDING', -- PENDING, CONFIRMED, IN_PROGRESS, READY, DELIVERED, CANCELLED
    meal_type VARCHAR(20), -- BREAKFAST, LUNCH, DINNER
    total_carbs DECIMAL(5,1) DEFAULT 0,
    special_instructions TEXT,
    delivery_location VARCHAR(100), -- Room number or pickup location
    scheduled_for TIMESTAMP,
    confirmed_at TIMESTAMP,
    completed_at TIMESTAMP,
    cancelled_at TIMESTAMP,
    cancellation_reason TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create order_items table
CREATE TABLE order_items (
    id SERIAL PRIMARY KEY,
    order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
    menu_item_id INTEGER REFERENCES menu_items(id),
    menu_item_name VARCHAR(100) NOT NULL, -- Denormalized for history
    quantity INTEGER DEFAULT 1,
    carb_servings DECIMAL(5,1) NOT NULL,
    selected_options TEXT[], -- Array of selected customizations
    item_notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create staff table (for kitchen and dietary staff)
CREATE TABLE staff (
    id SERIAL PRIMARY KEY,
    staff_id VARCHAR(50) UNIQUE NOT NULL,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    role VARCHAR(50) NOT NULL, -- KITCHEN_STAFF, DIETARY_COUNSELOR, ADMIN
    phone_extension VARCHAR(10),
    email VARCHAR(100),
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create order_history table (for audit trail)
CREATE TABLE order_history (
    id SERIAL PRIMARY KEY,
    order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
    status_from VARCHAR(20),
    status_to VARCHAR(20) NOT NULL,
    changed_by INTEGER REFERENCES staff(id),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX idx_menu_items_category ON menu_items(category);
CREATE INDEX idx_menu_items_available ON menu_items(available);
CREATE INDEX idx_orders_patient ON orders(patient_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_scheduled ON orders(scheduled_for);
CREATE INDEX idx_order_items_order ON order_items(order_id);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_menu_items_updated_at BEFORE UPDATE ON menu_items
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_patients_updated_at BEFORE UPDATE ON patients
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_staff_updated_at BEFORE UPDATE ON staff
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Sample data import from CSV
-- First, copy the CSV file to your PostgreSQL accessible location
-- Then run:
-- COPY menu_items(category, subcategory, name, description, carb_servings, high_sodium)
-- FROM '/path/to/va_gourmet_menu_items.csv'
-- DELIMITER ','
-- CSV HEADER;

-- Or use this alternative insert approach:
-- Example breakfast items
INSERT INTO menu_items (category, subcategory, name, carb_servings, high_sodium) VALUES
('Breakfast', 'Hot Cereal', 'Oatmeal', 1, FALSE),
('Breakfast', 'Hot Cereal', 'Grits', 1, FALSE),
('Breakfast', 'Hot Cereal', 'Cream of Wheat', 1, FALSE),
('Breakfast', 'Cold Cereal', 'Cheerios', 1, FALSE),
('Breakfast', 'Cold Cereal', 'Corn Flakes', 1, FALSE),
('Breakfast', 'Hot Entrees', 'Two Eggs', 0, FALSE),
('Breakfast', 'Hot Entrees', 'Two Buttermilk Pancakes', 2, FALSE),
('Breakfast', 'Bakery', 'Toast', 1, FALSE);

-- Add options for customizable items
INSERT INTO menu_item_options (menu_item_id, option_name, option_type, additional_carbs) VALUES
((SELECT id FROM menu_items WHERE name = 'Oatmeal'), 'Brown Sugar', 'topping', 1),
((SELECT id FROM menu_items WHERE name = 'Oatmeal'), 'Raisins', 'topping', 1),
((SELECT id FROM menu_items WHERE name = 'Oatmeal'), 'Cheese', 'topping', 0),
((SELECT id FROM menu_items WHERE name = 'Two Eggs'), 'Over Medium', 'style', 0),
((SELECT id FROM menu_items WHERE name = 'Two Eggs'), 'Fried', 'style', 0),
((SELECT id FROM menu_items WHERE name = 'Two Eggs'), 'Scrambled', 'style', 0),
((SELECT id FROM menu_items WHERE name = 'Two Eggs'), 'Boiled', 'style', 0);

-- Create view for active menu items with options
CREATE VIEW menu_items_with_options AS
SELECT 
    mi.id,
    mi.category,
    mi.subcategory,
    mi.name,
    mi.description,
    mi.carb_servings,
    mi.high_sodium,
    mi.price,
    COALESCE(
        json_agg(
            json_build_object(
                'option_id', mio.id,
                'option_name', mio.option_name,
                'option_type', mio.option_type,
                'additional_carbs', mio.additional_carbs,
                'additional_price', mio.additional_price
            )
        ) FILTER (WHERE mio.id IS NOT NULL),
        '[]'::json
    ) as options
FROM menu_items mi
LEFT JOIN menu_item_options mio ON mi.id = mio.menu_item_id
WHERE mi.available = TRUE
GROUP BY mi.id;

-- Create view for order summary with patient info
CREATE VIEW order_summary AS
SELECT 
    o.id,
    o.order_number,
    o.status,
    o.meal_type,
    o.total_carbs,
    o.scheduled_for,
    o.delivery_location,
    p.patient_id,
    p.first_name || ' ' || p.last_name as patient_name,
    p.room_number,
    COUNT(oi.id) as item_count,
    o.created_at
FROM orders o
JOIN patients p ON o.patient_id = p.id
LEFT JOIN order_items oi ON o.id = oi.order_id
GROUP BY o.id, p.id;

-- Useful queries for the app:

-- Get all breakfast items with options
-- SELECT * FROM menu_items_with_options WHERE category = 'Breakfast';

-- Get patient's recent orders
-- SELECT * FROM order_summary WHERE patient_id = 1 ORDER BY created_at DESC LIMIT 10;

-- Get pending orders for kitchen
-- SELECT * FROM order_summary WHERE status IN ('PENDING', 'CONFIRMED') ORDER BY scheduled_for;

-- Get items in a specific order
-- SELECT oi.*, mi.name, mi.description 
-- FROM order_items oi
-- JOIN menu_items mi ON oi.menu_item_id = mi.id
-- WHERE oi.order_id = 1;

-- Calculate total carbs for an order
-- SELECT order_id, SUM(carb_servings * quantity) as total_carbs
-- FROM order_items
-- GROUP BY order_id;
