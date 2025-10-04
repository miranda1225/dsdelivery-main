-- 插入商品数据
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
'https://raw.githubusercontent.com/devsuperior/sds2/master/assets/cheese.jpg');

-- 插入订单数据（注意列名是 order_status 和 order_moment，避免关键字冲突）
INSERT INTO tb_order (order_status, latitude, longitude, address, 
order_moment) VALUES
(0, -23.561680, -46.656139, '123 Main St, New York, NY', TIMESTAMP 
'2025-01-01 10:00:00'),
(1, -22.946779, -43.217753, '456 Park Ave, San Francisco, CA', TIMESTAMP 
'2025-01-01 15:00:00'),
(0, -25.439787, -49.237759, '789 Sunset Blvd, Los Angeles, CA', TIMESTAMP 
'2025-01-01 16:00:00');

-- 产品数据
INSERT INTO tb_product (name, price, description, image_Uri) VALUES 
('Apple', 2.99, 'Fresh red apples, sold by the pound.', 
'https://raw.githubusercontent.com/devsuperior/sds2/master/assets/apple.jpg'),
('Milk', 3.50, 'Organic whole milk, 1L bottle.', 
'https://raw.githubusercontent.com/devsuperior/sds2/master/assets/milk.jpg'),
('Rice', 12.00, 'Premium jasmine rice, 5kg pack.', 
'https://raw.githubusercontent.com/devsuperior/sds2/master/assets/rice.jpg');

-- 订单数据
INSERT INTO tb_order (order_status, latitude, longitude, address, 
order_moment) VALUES 
(0, -23.561680, -46.656139, '123 Main St, New York, NY', TIMESTAMP 
'2025-01-01 10:00:00'),
(1, -22.946779, -43.217753, '456 Park Ave, San Francisco, CA', TIMESTAMP 
'2025-01-01 15:00:00'),
(0, -25.439787, -49.237759, '789 Sunset Blvd, Los Angeles, CA', TIMESTAMP 
'2025-01-01 16:00:00');

-- 订单-商品关联（tb_order_product）
INSERT INTO tb_order_product (order_id, product_id) VALUES 
(1, 1), -- 订单1有Apple
(1, 2), -- 订单1有Milk
(2, 3), -- 订单2有Rice
(3, 1), -- 订单3有Apple
(3, 2), -- 订单3有Milk
(3, 3); -- 订单3有Rice

