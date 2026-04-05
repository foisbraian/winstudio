-- Crear la tabla 'waitlist' para los correos
CREATE TABLE IF NOT EXISTS waitlist (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Habilitar Row Level Security (RLS)
ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

-- Permitir inserciones públicas (sin autenticación)
CREATE POLICY "Allow public inserts" ON waitlist FOR INSERT WITH CHECK (true);

-- Permitir lectura solo a administradores (opcional, ajusta según necesites)
-- CREATE POLICY "Allow admin read" ON waitlist FOR SELECT USING (auth.role() = 'authenticated');
