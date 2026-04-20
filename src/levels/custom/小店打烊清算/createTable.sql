CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_no VARCHAR(32) NOT NULL,
    status VARCHAR(16) NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    created_at VARCHAR(20) NOT NULL
);

INSERT INTO orders (order_no, status, amount, created_at) VALUES ('SO20260419001', 'paid', 128.00, '2026-04-19 09:05:12');
INSERT INTO orders (order_no, status, amount, created_at) VALUES ('SO20260419002', 'paid', 256.00, '2026-04-19 10:22:45');
INSERT INTO orders (order_no, status, amount, created_at) VALUES ('SO20260419003', 'refunded', 50.00, '2026-04-19 11:30:18');
INSERT INTO orders (order_no, status, amount, created_at) VALUES ('SO20260419004', 'cancelled', 60.00, '2026-04-19 12:15:01');
INSERT INTO orders (order_no, status, amount, created_at) VALUES ('SO20260419005', 'paid', 99.50, '2026-04-19 13:40:32');
INSERT INTO orders (order_no, status, amount, created_at) VALUES ('SO20260419006', 'cancelled', 200.00, '2026-04-19 14:55:08');
INSERT INTO orders (order_no, status, amount, created_at) VALUES ('SO20260419007', 'pending', 450.00, '2026-04-19 16:01:19');
INSERT INTO orders (order_no, status, amount, created_at) VALUES ('SO20260419008', 'paid', 520.00, '2026-04-19 17:20:54');
INSERT INTO orders (order_no, status, amount, created_at) VALUES ('SO20260419009', 'refunded', 80.00, '2026-04-19 18:35:40');
INSERT INTO orders (order_no, status, amount, created_at) VALUES ('SO20260419010', 'cancelled', 30.00, '2026-04-19 19:50:11');
