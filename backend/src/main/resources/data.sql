-- Products
INSERT INTO tb_product (name, price, description, image_Uri) VALUES
('Apple', 2.99, 'Fresh red apples, sold by the pound.',
'https://raw.githubusercontent.com/devsuperior/sds2/master/assets/apple.jpg'),
('Milk', 3.50, 'Organic whole milk, 1L bottle.',
'https://raw.githubusercontent.com/devsuperior/sds2/master/assets/milk.jpg'),
('Rice', 12.00, 'Premium jasmine rice, 5kg pack.',
'https://raw.githubusercontent.com/devsuperior/sds2/master/assets/rice.jpg'),
('Bread', 4.20, 'Whole wheat bread loaf, baked fresh daily.',
'https://raw.githubusercontent.com/devsuperior/sds2/master/assets/bread.jpg'),
('Eggs', 5.10, 'Free-range large eggs, dozen.',
'https://raw.githubusercontent.com/devsuperior/sds2/master/assets/eggs.jpg'),
('Cheese', 6.90, 'Cheddar cheese block, 500g.',
'https://raw.githubusercontent.com/devsuperior/sds2/master/assets/cheese.jpg'),
('Chicken Breast', 9.99, 'Fresh boneless chicken breast, 1kg.',
'https://raw.githubusercontent.com/devsuperior/sds2/master/assets/chicken.jpg'),
('Orange Juice', 4.75, '100% pure squeezed orange juice, 1L.',
'https://raw.githubusercontent.com/devsuperior/sds2/master/assets/orange-juice.jpg');

-- Orders
INSERT INTO tb_order (status, latitude, longitude, address, moment) VALUES
(0, -23.561680, -46.656139, '123 Main St, New York, NY', TIMESTAMP 
'2025-01-01 10:00:00'),
(1, -22.946779, -43.217753, '456 Park Ave, San Francisco, CA', TIMESTAMP 
'2025-01-01 15:00:00'),
(0, -25.439787, -49.237759, '789 Sunset Blvd, Los Angeles, CA', TIMESTAMP 
'2025-01-01 16:00:00'),
(0, -23.561680, -46.656139, '101 Market St, Boston, MA', TIMESTAMP 
'2025-01-01 12:00:00'),
(1, -23.561680, -46.656139, '202 Broadway, Seattle, WA', TIMESTAMP 
'2025-01-01 08:00:00'),
(0, -23.561680, -46.656139, '303 King Rd, Chicago, IL', TIMESTAMP 
'2025-01-01 14:00:00'),
(0, -23.561680, -46.656139, '404 Queen St, Miami, FL', TIMESTAMP 
'2025-01-01 09:00:00');

