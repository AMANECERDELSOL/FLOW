-- Add comprehensive product catalog for Luka Natural Elegance
-- This will populate the database with diverse beauty products

-- Additional Facial Care Products
INSERT INTO products (name, slug, description, short_description, price, category_id, image_url, benefits, whatsapp_tip, stock_status, sort_order)
VALUES
  ('Gel Limpiador Facial Suave', 'gel-limpiador-facial-suave', 'Gel limpiador que elimina impurezas respetando el equilibrio natural de la piel', 'Limpieza profunda sin resecar', 690, (SELECT id FROM categories WHERE slug = 'cuidado-facial'), 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800', '["Limpieza profunda", "Respeta el pH", "Sin sulfatos", "Apto piel sensible"]', '¡Hola! El Gel Limpiador es tu aliado diario 🧼. Tip: úsalo mañana y noche para una piel fresca...', 'in_stock', 11),

  ('Agua Micelar 3 en 1', 'agua-micelar-3-en-1', 'Limpia, desmaquilla y tonifica en un solo paso sin enjuague', 'Triple acción sin enjuague', 780, (SELECT id FROM categories WHERE slug = 'cuidado-facial'), 'https://images.unsplash.com/photo-1570554886111-e80fcca6a029?w=800', '["3 en 1", "Sin alcohol", "Sin fragancia", "Piel suave"]', '¡Hola! Agua Micelar es súper práctica 💧. Consejo: úsala con algodón sin frotar...', 'in_stock', 12),

  ('Protector Solar SPF 50+', 'protector-solar-spf50', 'Máxima protección con acabado invisible y mate', 'Protección solar invisible', 1050, (SELECT id FROM categories WHERE slug = 'cuidado-facial'), 'https://images.unsplash.com/photo-1556228852-80c3f7537be5?w=800', '["SPF 50+", "Sin rastro blanco", "Mate", "Resistente agua"]', '¡Hola! El protector solar es esencial ☀️. Tip: aplícalo 30min antes de salir...', 'in_stock', 13),

  ('Bruma Hidratante Termal', 'bruma-hidratante-termal', 'Bruma refrescante con agua termal que hidrata al instante', 'Frescura e hidratación instant', 650, (SELECT id FROM categories WHERE slug = 'cuidado-facial'), 'https://images.unsplash.com/photo-1571875257727-256c39da42af?w=800', '["Hidratación instantánea", "Calma irritaciones", "Fija maquillaje", "Portátil"]', '¡Hola! La Bruma es perfecta para el bolso 🌊. Tip: úsala durante el día...', 'in_stock', 14),

  ('Crema Anti-Arrugas Día', 'crema-anti-arrugas-dia', 'Crema de día con retinol que reduce arrugas y protege', 'Anti-edad con protección', 1380, (SELECT id FROM categories WHERE slug = 'cuidado-facial'), 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800', '["Reduce arrugas", "Con retinol", "SPF 15", "Textura sedosa"]', '¡Hola! Crema Anti-Arrugas es increíble 🌟. Tip: aplícala después del sérum...', 'in_stock', 15),

  ('Mousse Limpiadora Facial', 'mousse-limpiadora-facial', 'Espuma aireada que limpia profundamente sin resecar', 'Espuma suave y efectiva', 720, (SELECT id FROM categories WHERE slug = 'cuidado-facial'), 'https://images.unsplash.com/photo-1556229010-aa-1c-46-af-5?w=800', '["Textura mousse", "Limpieza profunda", "No reseca", "Uso diario"]', '¡Hola! La Mousse limpia suavemente ☁️. Consejo: un poco rinde mucho...', 'in_stock', 16),

  ('Sérum Vitamina E', 'serum-vitamina-e', 'Sérum antioxidante que protege y nutre la piel', 'Protección antioxidante', 1180, (SELECT id FROM categories WHERE slug = 'serum-tratamientos'), 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=800', '["Antioxidante potente", "Nutre", "Protege", "Anti-edad"]', '¡Hola! Vitamina E es protección pura 🛡️. Tip: úsala por las noches...', 'in_stock', 17),

  ('Crema Nutritiva Día/Noche', 'crema-nutritiva-dia-noche', 'Crema versátil de nutrición profunda para uso diario', 'Nutrición 24 horas', 1150, (SELECT id FROM categories WHERE slug = 'cuidado-facial'), 'https://images.unsplash.com/photo-1556228578-8c89e6adf884?w=800', '["Nutrición profunda", "Día y noche", "Textura rica", "Piel suave"]', '¡Hola! Una crema, dos usos 🌙☀️. Consejo: úsala generosamente...', 'in_stock', 18),

  ('Mascarilla Hidratante Overnight', 'mascarilla-hidratante-overnight', 'Mascarilla de noche que hidrata mientras duermes', 'Hidratación nocturna intensa', 1050, (SELECT id FROM categories WHERE slug = 'cuidado-facial'), 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800', '["Hidratación overnight", "Regenera", "No mancha", "Despierta radiante"]', '¡Hola! Mascarilla Overnight es magia nocturna ✨. Tip: úsala 2 veces/semana...', 'in_stock', 19),

  ('Parches Ojos Energizantes', 'parches-ojos-energizantes', 'Parches de hidrogel que reducen ojeras y bolsas al instante', 'Ojos frescos en 15 minutos', 890, (SELECT id FROM categories WHERE slug = 'cuidado-facial'), 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800', '["Efecto frío", "Reduce ojeras", "Descongestiona", "Resultados instantáneos"]', '¡Hola! Parches de Ojos son salvavidas 👀. Tip: guárdalos en la nevera...', 'limited', 20);

-- Body Care Products
INSERT INTO products (name, slug, description, short_description, price, category_id, image_url, benefits, whatsapp_tip, stock_status, sort_order)
VALUES
  ('Loción Corporal Hidratante 500ml', 'locion-corporal-hidratante-500ml', 'Hidratación diaria con textura ligera y absorción rápida', 'Hidratación familiar formato XL', 950, (SELECT id FROM categories WHERE slug = 'cuidado-corporal'), 'https://images.unsplash.com/photo-1571875257727-256c39da42af?w=800', '["500ml", "Hidratación 24h", "Absorción rápida", "Aroma suave"]', '¡Hola! Loción 500ml rinde muchísimo 💚. Tip: aplícala después de la ducha...', 'in_stock', 21),

  ('Gel Ducha Nutritivo', 'gel-ducha-nutritivo', 'Gel de ducha que limpia y nutre sin resecar la piel', 'Limpieza nutritiva diaria', 580, (SELECT id FROM categories WHERE slug = 'cuidado-corporal'), 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800', '["No reseca", "Nutriente", "Espuma cremosa", "Aroma natural"]', '¡Hola! Gel Ducha deja tu piel suave 🚿. Consejo: úsalo con esponja vegetal...', 'in_stock', 22),

  ('Manteca Corporal Ultra Nutritiva', 'manteca-corporal-ultra-nutritiva', 'Manteca corporal rica para pieles muy secas', 'Nutrición extrema', 1280, (SELECT id FROM categories WHERE slug = 'cuidado-corporal'), 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800', '["Textura rica", "Pieles secas", "Nutrición intensa", "Larga duración"]', '¡Hola! Manteca Corporal es perfecta para invierno ❄️. Tip: caliéntala en manos...', 'in_stock', 23),

  ('Exfoliante Corporal Azúcar', 'exfoliante-corporal-azucar', 'Exfoliante con azúcar y aceites que deja la piel suave', 'Suavidad con azúcar natural', 890, (SELECT id FROM categories WHERE slug = 'cuidado-corporal'), 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=800', '["Azúcar natural", "Aceites nutritivos", "Piel suave", "Aroma dulce"]', '¡Hola! Exfoliante Azúcar huele delicioso 🍬. Tip: usa 1-2 veces/semana...', 'in_stock', 24),

  ('Aceite Seco Corporal Multifunción', 'aceite-seco-corporal-multifuncion', 'Aceite seco para cuerpo y cabello con absorción inmediata', 'Aceite seco multiuso', 1150, (SELECT id FROM categories WHERE slug = 'cuidado-corporal'), 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=800', '["Absorción rápida", "Cuerpo y cabello", "No engrasa", "Brillo natural"]', '¡Hola! Aceite Seco es super versátil ✨. Tip: úsalo también en puntas del pelo...', 'in_stock', 25),

  ('Crema Manos Reparadora', 'crema-manos-reparadora', 'Crema de manos intensiva que repara y protege', 'Manos suaves y protegidas', 480, (SELECT id FROM categories WHERE slug = 'cuidado-corporal'), 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800', '["Reparación intensa", "No grasa", "Absorción rápida", "Portátil"]', '¡Hola! Crema Manos es esencial 🙌. Consejo: llévala siempre contigo...', 'in_stock', 26),

  ('Gel Reafirmante Corporal', 'gel-reafirmante-corporal', 'Gel con cafeína que reafirma y tonifica la piel', 'Reafirmante con cafeína', 1380, (SELECT id FROM categories WHERE slug = 'cuidado-corporal'), 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800', '["Con cafeína", "Efecto reafirmante", "Tonifica", "Mejora textura"]', '¡Hola! Gel Reafirmante es increíble ⚡. Tip: aplícalo con masajes circulares...', 'in_stock', 27),

  ('Bálsamo Corporal Calmante', 'balsamo-corporal-calmante', 'Bálsamo que calma pieles irritadas o sensibles', 'Calma y conforta', 980, (SELECT id FROM categories WHERE slug = 'cuidado-corporal'), 'https://images.unsplash.com/photo-1571875257727-256c39da42af?w=800', '["Calma irritaciones", "Piel sensible", "Sin fragancia", "Textura bálsamo"]', '¡Hola! Bálsamo Calmante es super gentle 🌸. Tip: úsalo en zonas sensibles...', 'in_stock', 28),

  ('Tratamiento Corporal Anti-Estrías', 'tratamiento-corporal-anti-estrias', 'Tratamiento preventivo y corrector de estrías', 'Previene y reduce estrías', 1450, (SELECT id FROM categories WHERE slug = 'cuidado-corporal'), 'https://images.unsplash.com/photo-1556229010-aa1c46af5?w=800', '["Previene estrías", "Mejora apariencia", "Hidratación profunda", "Elasticidad"]', '¡Hola! Anti-Estrías es preventivo 🌿. Consejo: úsalo con constancia...', 'in_stock', 29),

  ('Espuma Limpiadora Corporal', 'espuma-limpiadora-corporal', 'Espuma cremosa que limpia suavemente todo el cuerpo', 'Limpieza cremosa y suave', 650, (SELECT id FROM categories WHERE slug = 'cuidado-corporal'), 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800', '["Textura espuma", "Limpieza suave", "Hidratante", "Aroma delicado"]', '¡Hola! Espuma Limpiadora es un mimo ☁️. Tip: agita antes de usar...', 'in_stock', 30);

-- Advanced Serums & Treatments
INSERT INTO products (name, slug, description, short_description, price, category_id, image_url, benefits, whatsapp_tip, stock_status, sort_order)
VALUES
  ('Sérum Ácido Hialurónico Puro', 'serum-acido-hialuronico-puro', 'Sérum con ácido hialurónico de bajo peso molecular', 'Hidratación en profundidad', 1350, (SELECT id FROM categories WHERE slug = 'serum-tratamientos'), 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800', '["Hidratación profunda", "Rellena arrugas", "Efecto pulposo", "Todo tipo piel"]', '¡Hola! Ácido Hialurónico es hidratación pura 💧. Tip: aplícalo sobre piel húmeda...', 'limited', 31),

  ('Sérum Retinol 0.5%', 'serum-retinol-05', 'Tratamiento anti-edad con retinol de liberación gradual', 'Anti-edad potente', 1580, (SELECT id FROM categories WHERE slug = 'serum-tratamientos'), 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=800', '["Con retinol", "Reduce arrugas", "Mejora textura", "Uso nocturno"]', '¡Hola! Retinol es el gold standard 🌟. IMPORTANTE: usa protector solar...', 'in_stock', 32),

  ('Sérum Niacinamida 10%', 'serum-niacinamida-10', 'Sérum que controla grasa, minimiza poros y unifica tono', 'Control de grasa y poros', 1250, (SELECT id FROM categories WHERE slug = 'serum-tratamientos'), 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800', '["10% Niacinamida", "Controla grasa", "Minimiza poros", "Unifica tono"]', '¡Hola! Niacinamida es mágica para poros 🎯. Tip: úsala mañana y noche...', 'in_stock', 33),

  ('Sérum Vitamina C 20%', 'serum-vitamina-c-20', 'Alta concentración de vitamina C estabilizada', 'Luminosidad máxima', 1480, (SELECT id FROM categories WHERE slug = 'serum-tratamientos'), 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=800', '["20% Vitamina C", "Antioxidante", "Ilumina", "Anti-manchas"]', '¡Hola! Vitamina C 20% es potente ☀️. Consejo: guárdalo en lugar fresco...', 'in_stock', 34),

  ('Sérum Péptidos Reafirmante', 'serum-peptidos-reafirmante', 'Complejo de péptidos que estimula colágeno', 'Firmeza y elasticidad', 1650, (SELECT id FROM categories WHERE slug = 'serum-tratamientos'), 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800', '["Péptidos activos", "Estimula colágeno", "Reafirma", "Anti-edad"]', '¡Hola! Péptidos son el futuro del cuidado 🚀. Tip: combínalos con retinol...', 'limited', 35),

  ('Tratamiento Ácido Glicólico 7%', 'tratamiento-acido-glicolico-7', 'Exfoliante químico que renueva la piel', 'Renovación celular profunda', 1180, (SELECT id FROM categories WHERE slug = 'serum-tratamientos'), 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=800', '["Exfoliación química", "Renueva piel", "Mejora textura", "Luminosidad"]', '¡Hola! Ácido Glicólico renueva 🔄. IMPORTANTE: empieza 2 veces/semana...', 'in_stock', 36),

  ('Sérum Alfa Arbutina Aclarante', 'serum-alfa-arbutina-aclarante', 'Tratamiento aclarante suave y efectivo', 'Aclara manchas suavemente', 1280, (SELECT id FROM categories WHERE slug = 'serum-tratamientos'), 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=800', '["Aclara manchas", "Suave", "Uniforme", "Sin irritar"]', '¡Hola! Alfa Arbutina es súper suave 🤍. Tip: combínala con vitamina C...', 'in_stock', 37),

  ('Sérum Cafeína Contorno Ojos', 'serum-cafeina-contorno-ojos', 'Sérum específico que descongestiona y reduce ojeras', 'Mirada despierta', 1150, (SELECT id FROM categories WHERE slug = 'serum-tratamientos'), 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800', '["Con cafeína", "Reduce ojeras", "Descongestiona", "Efecto frío"]', '¡Hola! Cafeína para ojos es energía 👁️. Tip: guárdalo en nevera...', 'in_stock', 38),

  ('Ampolla Flash Luminosidad', 'ampolla-flash-luminosidad', 'Ampolla de efecto inmediato para ocasiones especiales', 'Luminosidad instantánea', 580, (SELECT id FROM categories WHERE slug = 'serum-tratamientos'), 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=800', '["Efecto flash", "Luminosidad inmediata", "Ocasiones especiales", "Una aplicación"]', '¡Hola! Ampolla Flash es tu as bajo la manga 💎. Tip: úsala antes de eventos...', 'in_stock', 39),

  ('Tratamiento Facial Bifásico', 'tratamiento-facial-bifasico', 'Tratamiento de dos fases: exfoliación + hidratación', 'Sistema 2 en 1', 1380, (SELECT id FROM categories WHERE slug = 'serum-tratamientos'), 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800', '["Sistema bifásico", "Exfolia e hidrata", "Resultados visibles", "Innovador"]', '¡Hola! Bifásico es innovación 🧪. Consejo: agita bien antes de usar...', 'in_stock', 40);

-- Natural Collection Products
INSERT INTO products (name, slug, description, short_description, price, category_id, image_url, benefits, whatsapp_tip, stock_status, sort_order)
VALUES
  ('Aceite Esencial Lavanda', 'aceite-esencial-lavanda', 'Aceite esencial puro de lavanda 100% natural', 'Relajación y equilibrio', 780, (SELECT id FROM categories WHERE slug = 'coleccion-natural'), 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=800', '["100% puro", "Relajante", "Aromaterapia", "Multiuso"]', '¡Hola! Lavanda es pura relajación 💜. Tip: añade gotas a tu difusor...', 'in_stock', 41),

  ('Jabón Artesanal Rosa Mosqueta', 'jabon-artesanal-rosa-mosqueta', 'Jabón hecho a mano con aceite de rosa mosqueta', 'Limpieza natural regeneradora', 450, (SELECT id FROM categories WHERE slug = 'coleccion-natural'), 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800', '["Artesanal", "Rosa mosqueta", "Regenerador", "Sin químicos"]', '¡Hola! Jabón artesanal es amor puro 🌹. Tip: déjalo secar entre usos...', 'in_stock', 42),

  ('Manteca Karité Pura 100g', 'manteca-karite-pura-100g', 'Manteca de karité sin refinar de comercio justo', 'Nutrición natural pura', 890, (SELECT id FROM categories WHERE slug = 'coleccion-natural'), 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800', '["100% pura", "Sin refinar", "Comercio justo", "Multiuso"]', '¡Hola! Manteca Karité es oro africano 🌟. Tip: derrítela en manos...', 'in_stock', 43),

  ('Aceite Coco Virgen Orgánico', 'aceite-coco-virgen-organico', 'Aceite de coco virgen extra orgánico certificado', 'Nutrición tropical', 680, (SELECT id FROM categories WHERE slug = 'coleccion-natural'), 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=800', '["Orgánico", "Virgen extra", "Piel y cabello", "Comestible"]', '¡Hola! Aceite Coco es súper versátil 🥥. Tip: úsalo en piel y cocina...', 'in_stock', 44),

  ('Arcilla Blanca Facial', 'arcilla-blanca-facial', 'Arcilla blanca suave para pieles sensibles', 'Purificación suave', 520, (SELECT id FROM categories WHERE slug = 'coleccion-natural'), 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800', '["Piel sensible", "Suave", "Purifica", "100% natural"]', '¡Hola! Arcilla Blanca es pureza 🤍. Tip: mézclala con agua de rosas...', 'in_stock', 45),

  ('Aloe Vera Gel Puro 99%', 'aloe-vera-gel-puro-99', 'Gel de aloe vera orgánico 99% puro', 'Hidratación calmante natural', 580, (SELECT id FROM categories WHERE slug = 'coleccion-natural'), 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=800', '["99% puro", "Calma", "Hidrata", "Multiuso"]', '¡Hola! Aloe Vera es medicina natural 🌿. Tip: guárdalo en nevera...', 'in_stock', 46),

  ('Aceite Rosa Mosqueta Bio', 'aceite-rosa-mosqueta-bio', 'Aceite puro de rosa mosqueta prensado en frío', 'Regeneración celular', 1150, (SELECT id FROM categories WHERE slug = 'coleccion-natural'), 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=800', '["Prensado frío", "Regenerador", "Anti-cicatrices", "Bio certificado"]', '¡Hola! Rosa Mosqueta regenera como magia ✨. Tip: úsala de noche...', 'limited', 47),

  ('Sales Baño Mar Muerto', 'sales-bano-mar-muerto', 'Sales minerales del Mar Muerto para baño relajante', 'Baño terapéutico', 750, (SELECT id FROM categories WHERE slug = 'coleccion-natural'), 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800', '["Mar Muerto", "Minerales", "Relaja", "Detox"]', '¡Hola! Sales Mar Muerto son spa en casa 🛁. Tip: disuelve en agua caliente...', 'in_stock', 48),

  ('Exfoliante Café Orgánico', 'exfoliante-cafe-organico', 'Exfoliante corporal con café orgánico molido', 'Energía y renovación', 820, (SELECT id FROM categories WHERE slug = 'coleccion-natural'), 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=800', '["Café orgánico", "Anti-celulitis", "Energizante", "100% natural"]', '¡Hola! Café Orgánico despierta tu piel ☕. Tip: usa con movimientos firmes...', 'in_stock', 49),

  ('Hidrolato Rosa Damascena', 'hidrolato-rosa-damascena', 'Agua floral de rosa damascena destilada', 'Tónico natural de lujo', 880, (SELECT id FROM categories WHERE slug = 'coleccion-natural'), 'https://images.unsplash.com/photo-1571875257727-256c39da42af?w=800', '["100% natural", "Rosa damascena", "Tónico facial", "Aroma exquisito"]', '¡Hola! Hidrolato Rosa es lujo natural 🌹. Tip: rocíalo generosamente...', 'in_stock', 50);
