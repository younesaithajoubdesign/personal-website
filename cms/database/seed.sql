-- Données de départ (catégories + réglages). Le compte admin se crée avec tools/create-admin.php.
INSERT IGNORE INTO categories (scope, slug, label, sort_order) VALUES
  ('project', 'ux-ui', 'UX/UI Design', 1),
  ('project', 'graphic', 'Graphic Design', 2),
  ('project', '3d', '3D', 3),
  ('gallery', 'graphic', 'Graphic Design', 1),
  ('gallery', '3d', '3D', 2),
  ('gallery', 'ux-ui', 'UX/UI Design', 3);

INSERT IGNORE INTO settings (`key`, value) VALUES
  ('site', '{"owner":{"name":"Younes Ait Hajoub","role":"Future human-computer interaction designer","email":"","location":"Casablanca · Mohammedia, Morocco"},"socials":[]}'),
  ('home', '{"hero":{"greeting":"Hello","tagline":"I am Younes, future human-computer interaction designer.","portrait":{"alt":"Portrait of Younes Ait Hajoub"}},"intro":{"text":"","photo":{"alt":"Younes Ait Hajoub"}}}'),
  ('about', '{"intro":"","skillsTitle":"Four disciplines, one idea","disciplines":[],"tools":[],"experience":[],"studies":[],"softSkills":[]}'),
  ('design_tokens', '{"colors":{"blue":"#2855FF","yellow":"#FFE13B","pink":"#FFB7B7","white":"#F5F3EE","black":"#1D1E21","orange":"#FF7043","green":"#3CDABE"}}');
