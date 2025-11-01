USE civil_loan_db;

-- Create services table (if not exists)
CREATE TABLE IF NOT EXISTS services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  type VARCHAR(100),
  code VARCHAR(50),
  description VARCHAR(255),
  imgUrl VARCHAR(255),
  detail TEXT
);

INSERT INTO services (type, code, description, imgUrl, detail) VALUES
('Housing Loan', 'HL001', 'Loan for purchasing or constructing a house.', 'https://example.com/images/housing-loan.jpg', 'Tenure: 15-30 years; Max: ₹1 Cr; Rate: 9.0%'),
('Personal Loan', 'PL002', 'Unsecured loan for personal needs.', 'https://example.com/images/personal-loan.jpg', 'Tenure: 1-5 years; Max: ₹25 Lakhs; Rate: 11.0%'),
('Gold Loan', 'GL003', 'Loan against pledged gold ornaments.', 'https://example.com/images/gold-loan.jpg', 'Tenure: up to 2 years; Max: ₹50 Lakhs; Rate: 9.0%'),
('Education Loan', 'EL004', 'Loan for higher education expenses.', 'https://example.com/images/education-loan.jpg', 'Tenure: 5-15 years; Max: ₹40 Lakhs; Rate: 10.5%');

-- Create members table (if not exists)
CREATE TABLE IF NOT EXISTS members (
  id INT AUTO_INCREMENT PRIMARY KEY,
  mobile BIGINT,
  email VARCHAR(100),
  occupation VARCHAR(100),
  createpassword VARCHAR(100)
);

-- Create requests table (if not exists)
CREATE TABLE IF NOT EXISTS requests (
  id INT AUTO_INCREMENT PRIMARY KEY,
  mobile BIGINT,
  email VARCHAR(100),
  amt DECIMAL(12,2),
  type VARCHAR(100),
  msg TEXT,
  code VARCHAR(50)
);
SHOW TABLES;
SELECT * FROM services;
