CREATE TABLE IF NOT EXISTS tb_order (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_status INT NOT NULL,
    latitude DOUBLE,
    longitude DOUBLE,
    address VARCHAR(255),
    order_moment TIMESTAMP
);

CREATE TABLE IF NOT EXISTS tb_product (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    description VARCHAR(500),
    image_Uri VARCHAR(500)
);

CREATE TABLE IF NOT EXISTS tb_order_product (
    order_id BIGINT,
    product_id BIGINT,
    PRIMARY KEY (order_id, product_id),
    FOREIGN KEY (order_id) REFERENCES tb_order(id),
    FOREIGN KEY (product_id) REFERENCES tb_product(id)
);

