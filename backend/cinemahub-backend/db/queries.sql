PRAGMA foreign_keys = ON;

-- 1. SELECT с условием
SELECT t.id, t.title, ct.name AS type, t.year, t.rating
FROM titles t
JOIN content_types ct ON ct.id = t.type_id
WHERE t.rating > 8.5
ORDER BY t.rating DESC;

-- 2. INSERT
INSERT INTO titles
(title, original_title, type_id, year, rating, status_id, poster_url, backdrop_url, description, trailer_url, source, source_external_id)
VALUES
(
  'Интерстеллар',
  'Interstellar',
  (SELECT id FROM content_types WHERE name = 'Фильм'),
  2014,
  8.7,
  (SELECT id FROM content_statuses WHERE name = 'Вышел'),
  'https://example.com/interstellar.jpg',
  'https://example.com/interstellar-bg.jpg',
  'Группа исследователей отправляется через червоточину, чтобы найти новый дом для человечества.',
  'https://www.youtube.com/embed/zSWdZVtXT7E',
  'local',
  'seed-8'
);

-- 3. UPDATE
UPDATE titles
SET rating = 8.8
WHERE original_title = 'Interstellar';

-- 4. DELETE
DELETE FROM user_ratings
WHERE user_id = 1 AND title_id = 1;

-- 5. SELECT с JOIN
SELECT
  u.username,
  uli.list_status,
  t.title,
  ct.name AS type,
  t.year,
  t.rating AS public_rating,
  ur.score AS user_score,
  ur.comment
FROM user_list_items uli
JOIN users u ON u.id = uli.user_id
JOIN titles t ON t.id = uli.title_id
JOIN content_types ct ON ct.id = t.type_id
LEFT JOIN user_ratings ur
  ON ur.user_id = uli.user_id
 AND ur.title_id = uli.title_id
WHERE u.username = 'roman'
ORDER BY uli.added_at DESC;
