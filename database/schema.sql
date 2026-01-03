
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  employee_id VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role VARCHAR(20) CHECK (role IN ('EMPLOYEE','ADMIN')) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE employees (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  full_name VARCHAR(100) NOT NULL,
  phone VARCHAR(20),
  address TEXT,
  job_title VARCHAR(100),
  salary NUMERIC
);

CREATE TABLE attendance (
  id SERIAL PRIMARY KEY,
  employee_id INTEGER REFERENCES employees(id),
  date DATE NOT NULL,
  check_in TIME,
  check_out TIME,
  status VARCHAR(20)
);

CREATE TABLE leaves (
  id SERIAL PRIMARY KEY,
  employee_id INTEGER REFERENCES employees(id),
  type VARCHAR(20),
  start_date DATE,
  end_date DATE,
  reason TEXT,
  status VARCHAR(20) DEFAULT 'PENDING'
);

CREATE TABLE payroll (
  id SERIAL PRIMARY KEY,
  employee_id INTEGER REFERENCES employees(id),
  month VARCHAR(20),
  basic_salary NUMERIC,
  deductions NUMERIC,
  net_pay NUMERIC
);
