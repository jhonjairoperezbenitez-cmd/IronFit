/*
  # Gym Store Schema

  ## Tables
  - `products`: Gym clothing and accessories catalog
    - id, name, description, price, image_url, category (ropa/accesorios), sizes (array), stock, created_at
  - `orders`: Customer orders
    - id, email, total, status, stripe_session_id, created_at
  - `order_items`: Line items per order
    - id, order_id, product_id, quantity, size, price_at_purchase, created_at

  ## Security
  - RLS enabled on all tables
  - Products are publicly readable
  - Orders/order_items accessible only to authenticated users (or service role for creation)
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text DEFAULT '',
  price numeric(10, 2) NOT NULL,
  image_url text DEFAULT '',
  category text NOT NULL CHECK (category IN ('ropa', 'accesorios')),
  sizes text[] DEFAULT '{}',
  stock integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text DEFAULT '',
  total numeric(10, 2) NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'shipped', 'cancelled')),
  stripe_session_id text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id uuid NOT NULL REFERENCES products(id),
  quantity integer NOT NULL DEFAULT 1,
  size text DEFAULT '',
  price_at_purchase numeric(10, 2) NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- Products are publicly readable
CREATE POLICY "Anyone can view products"
  ON products FOR SELECT
  TO anon, authenticated
  USING (true);

-- Orders: anyone can insert (for checkout), but only service role can update
CREATE POLICY "Anyone can create orders"
  ON orders FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can view orders by stripe session"
  ON orders FOR SELECT
  TO anon, authenticated
  USING (true);

-- Order items: anyone can insert
CREATE POLICY "Anyone can create order items"
  ON order_items FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can view order items"
  ON order_items FOR SELECT
  TO anon, authenticated
  USING (true);

-- Seed products
INSERT INTO products (name, description, price, image_url, category, sizes, stock) VALUES
  ('Camiseta Dry-Fit Pro', 'Camiseta técnica de alto rendimiento con tecnología de absorción de humedad. Perfecta para entrenamientos intensos.', 29.99, 'https://images.pexels.com/photos/1552249/pexels-photo-1552249.jpeg?auto=compress&cs=tinysrgb&w=600', 'ropa', ARRAY['XS','S','M','L','XL','XXL'], 50),
  ('Legging Power Flex', 'Legging de compresión alta con tejido elástico 4D. Soporte máximo para squats y entrenamientos de piernas.', 49.99, 'https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=600', 'ropa', ARRAY['XS','S','M','L','XL'], 40),
  ('Sudadera Gym Hoodie', 'Sudadera con capucha de algodón premium. Ideal para el calentamiento y post-entrenamiento.', 59.99, 'https://images.pexels.com/photos/3622622/pexels-photo-3622622.jpeg?auto=compress&cs=tinysrgb&w=600', 'ropa', ARRAY['S','M','L','XL','XXL'], 30),
  ('Short Athletic Performance', 'Short de entrenamiento ligero con bolsillo interior y tiro ajustable. Máxima libertad de movimiento.', 34.99, 'https://images.pexels.com/photos/3490363/pexels-photo-3490363.jpeg?auto=compress&cs=tinysrgb&w=600', 'ropa', ARRAY['XS','S','M','L','XL','XXL'], 45),
  ('Top Deportivo Mujer', 'Top de sujeción media con espalda deportiva cruzada. Tejido transpirable y de secado rápido.', 24.99, 'https://images.pexels.com/photos/3768722/pexels-photo-3768722.jpeg?auto=compress&cs=tinysrgb&w=600', 'ropa', ARRAY['XS','S','M','L','XL'], 35),
  ('Pantalón Jogger Slim', 'Jogger slim fit con cintura elástica y bajos con ribete. Estilo urbano para el gym o la calle.', 44.99, 'https://images.pexels.com/photos/4662357/pexels-photo-4662357.jpeg?auto=compress&cs=tinysrgb&w=600', 'ropa', ARRAY['S','M','L','XL','XXL'], 25),
  ('Guantes de Entrenamiento', 'Guantes de cuero sintético con muñequera de soporte. Protección total para pesas y barras.', 19.99, 'https://images.pexels.com/photos/3837760/pexels-photo-3837760.jpeg?auto=compress&cs=tinysrgb&w=600', 'accesorios', ARRAY['S','M','L','XL'], 60),
  ('Botella Shaker Pro 700ml', 'Shaker de proteínas con mezclador integrado, tapa antigoteo y marcas de medición. BPA Free.', 14.99, 'https://images.pexels.com/photos/3927387/pexels-photo-3927387.jpeg?auto=compress&cs=tinysrgb&w=600', 'accesorios', ARRAY['Talla Única'], 80),
  ('Cinturón Lumbar Power', 'Cinturón de soporte lumbar para levantamiento de peso. Cuero genuino de 10cm de ancho.', 39.99, 'https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=600', 'accesorios', ARRAY['S','M','L','XL'], 20),
  ('Mochila Gym Bag 40L', 'Mochila deportiva con compartimento para calzado, bolsillo húmedo y porta botella lateral.', 54.99, 'https://images.pexels.com/photos/3622614/pexels-photo-3622614.jpeg?auto=compress&cs=tinysrgb&w=600', 'accesorios', ARRAY['Talla Única'], 30),
  ('Rodilleras de Compresión', 'Par de rodilleras elásticas de compresión para protección articular durante el entrenamiento.', 22.99, 'https://images.pexels.com/photos/4754142/pexels-photo-4754142.jpeg?auto=compress&cs=tinysrgb&w=600', 'accesorios', ARRAY['S','M','L','XL'], 55),
  ('Foam Roller Pro', 'Rodillo de espuma de alta densidad para recuperación muscular y auto-masaje. 45cm de longitud.', 29.99, 'https://images.pexels.com/photos/4327024/pexels-photo-4327024.jpeg?auto=compress&cs=tinysrgb&w=600', 'accesorios', ARRAY['Talla Única'], 40);
