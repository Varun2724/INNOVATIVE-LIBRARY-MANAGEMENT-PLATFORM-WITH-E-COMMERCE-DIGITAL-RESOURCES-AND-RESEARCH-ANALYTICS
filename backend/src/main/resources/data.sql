INSERT INTO books (title, author, category, description, price, stock, borrow_count, rating, cover_url)
VALUES
('Deep Learning for Libraries', 'A. Researcher', 'AI & Data',
 'Advanced guide on applying machine learning to library recommendation systems.',
 1299.00, 10, 42, 4.8,
 'https://images.pexels.com/photos/256541/pexels-photo-256541.jpeg'),
('E-Commerce Patterns in Publishing', 'B. Architect', 'E-Commerce',
 'Design modern e-commerce workflows for digital and physical books.',
 999.00, 7, 30, 4.5,
 'https://images.pexels.com/photos/590493/pexels-photo-590493.jpeg'),
('Data-Driven Library Analytics', 'C. Analyst', 'Analytics',
 'KPIs, dashboards, and visual analytics tailored for library ecosystems.',
 899.00, 15, 25, 4.6,
 'https://images.pexels.com/photos/590011/pexels-photo-590011.jpeg'),
('Modern Catalog UX', 'D. Designer', 'UX/UI',
 'Designing delightful catalog and discovery interfaces for readers.',
 749.00, 20, 18, 4.3,
 'https://images.pexels.com/photos/590571/pexels-photo-590571.jpeg'),
('Microservices for Library Platforms', 'E. Engineer', 'Architecture',
 'Scalable backends for integrated library and commerce systems.',
 1399.00, 5, 12, 4.7,
 'https://images.pexels.com/photos/2706379/pexels-photo-2706379.jpeg');

INSERT INTO products (name, description, category, price, stock, rating, image_url)
VALUES
('Premium Library Tote', 'Durable canvas bag for carrying research material.', 'Merch',
 499.00, 25, 4.6, 'https://images.pexels.com/photos/3738082/pexels-photo-3738082.jpeg'),
('Reading Lamp Pro', 'Warm white LED lamp ideal for late-night reading.', 'Accessories',
 1299.00, 12, 4.9, 'https://images.pexels.com/photos/1242348/pexels-photo-1242348.jpeg'),
('Wireless Page Scanner', 'Compact scanner to digitize book pages on the go.', 'Devices',
 3599.00, 8, 4.7, 'https://images.pexels.com/photos/211122/pexels-photo-211122.jpeg'),
('Research Notebook Set', 'Set of 3 dot-grid notebooks for research notes.', 'Stationery',
 299.00, 40, 4.4, 'https://images.pexels.com/photos/3730760/pexels-photo-3730760.jpeg');

INSERT INTO orders (customer_name, email, total_amount, created_at)
VALUES
('Demo User', 'demo@library.com', 1998.00, CURRENT_TIMESTAMP()),
('Analytics Team', 'analytics@library.com', 3599.00, CURRENT_TIMESTAMP());
