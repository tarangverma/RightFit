-- PostgreSQL schema (normalized)


CREATE TABLE universities (
id SERIAL PRIMARY KEY,
name TEXT NOT NULL,
city TEXT,
country TEXT,
created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE programs (
id SERIAL PRIMARY KEY,
university_id INTEGER REFERENCES universities(id) ON DELETE CASCADE,
program_type TEXT NOT NULL,
acceptance_rate NUMERIC,
avg_gmat INTEGER,
avg_gpa NUMERIC
);


CREATE TABLE users (
id SERIAL PRIMARY KEY,
email TEXT UNIQUE,
name TEXT,
password_hash TEXT,
created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE searches (
id SERIAL PRIMARY KEY,
user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
params JSONB,
results JSONB,
created_at TIMESTAMP DEFAULT now()
);