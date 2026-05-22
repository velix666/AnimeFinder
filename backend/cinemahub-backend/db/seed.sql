PRAGMA foreign_keys = ON;

INSERT INTO content_types (name) VALUES
('Аниме'), ('Фильм'), ('Сериал'), ('Дорама');

INSERT INTO content_statuses (name) VALUES
('Онгоинг'), ('Завершён'), ('Вышел');

INSERT INTO users (username, email, password_hash) VALUES
('roman', 'roman@example.com', 'demo_hash_123'),
('demo_user', 'demo@example.com', 'demo_hash_456');

INSERT INTO genres (name) VALUES
('Экшен'), ('Драма'), ('Фэнтези'), ('Триллер'), ('Детектив'),
('Психология'), ('Криминал'), ('Комедия'), ('Выживание'),
('Сверхъестественное'), ('Сёнен'), ('Приключения'), ('Фантастика'),
('Романтика'), ('Школа'), ('Исторический'), ('Ужасы');

INSERT INTO cast_members (name) VALUES
('Юки Кадзи'), ('Юи Исикава'), ('Мамору Мияно'), ('Каппэй Ямагути'),
('Брайан Крэнстон'), ('Аарон Пол'), ('Сон Кан-хо'), ('Чхве У-сик'),
('Ли Джон-джэ'), ('Чон Хо-ён'), ('Дзюнъя Эноки'), ('Юити Накамура'),
('Генри Кавилл'), ('Аня Чалотра');

INSERT INTO titles
(title, original_title, type_id, year, rating, status_id, poster_url, backdrop_url, description, trailer_url, source, source_external_id)
VALUES
('Атака титанов', 'Shingeki no Kyojin', 1, 2013, 9.1, 2, 'https://example.com/aot.jpg', 'https://example.com/aot-bg.jpg', 'Человечество выживает за огромными стенами, скрываясь от титанов.', 'https://www.youtube.com/embed/MGRm4IzK1SQ', 'local', 'seed-1'),
('Тетрадь смерти', 'Death Note', 1, 2006, 8.9, 2, 'https://example.com/death-note.jpg', 'https://example.com/death-note-bg.jpg', 'Гениальный школьник получает блокнот, способный убивать людей.', 'https://www.youtube.com/embed/NlJZ-YgAt-c', 'local', 'seed-2'),
('Во все тяжкие', 'Breaking Bad', 3, 2008, 9.5, 2, 'https://example.com/breaking-bad.jpg', 'https://example.com/breaking-bad-bg.jpg', 'Учитель химии вступает в криминальный мир, чтобы обеспечить семью.', 'https://www.youtube.com/embed/HhesaQXLuRY', 'local', 'seed-3'),
('Паразиты', 'Gisaengchung', 2, 2019, 8.6, 3, 'https://example.com/parasite.jpg', 'https://example.com/parasite-bg.jpg', 'Социальная сатира о двух семьях из разных миров.', 'https://www.youtube.com/embed/5xH0HfJHsaY', 'local', 'seed-4'),
('Игра в кальмара', 'Squid Game', 4, 2021, 8.0, 1, 'https://example.com/squid-game.jpg', 'https://example.com/squid-game-bg.jpg', 'Сотни должников участвуют в смертельных играх ради приза.', 'https://www.youtube.com/embed/oqxAJKy0ii4', 'local', 'seed-5'),
('Магическая битва', 'Jujutsu Kaisen', 1, 2020, 8.7, 1, 'https://example.com/jjk.jpg', 'https://example.com/jjk-bg.jpg', 'Юдзи становится сосудом опасного проклятия и учеником магов.', 'https://www.youtube.com/embed/pkKu9hLT-t8', 'local', 'seed-6'),
('Ведьмак', 'The Witcher', 3, 2019, 8.1, 1, 'https://example.com/witcher.jpg', 'https://example.com/witcher-bg.jpg', 'Охотник на чудовищ ищет своё место в мире людей и монстров.', 'https://www.youtube.com/embed/ndl1W4ltcmg', 'local', 'seed-7');

INSERT INTO content_genres (title_id, genre_id) VALUES
(1,1),(1,2),(1,3),(2,4),(2,5),(2,6),(3,2),(3,7),(3,4),
(4,2),(4,4),(4,8),(5,4),(5,2),(5,9),(6,1),(6,10),(6,11),(7,3),(7,1),(7,12);

INSERT INTO content_cast (title_id, cast_member_id, role_name) VALUES
(1,1,'озвучка'),(1,2,'озвучка'),(2,3,'озвучка'),(2,4,'озвучка'),
(3,5,'актёр'),(3,6,'актёр'),(4,7,'актёр'),(4,8,'актёр'),
(5,9,'актёр'),(5,10,'актёр'),(6,11,'озвучка'),(6,12,'озвучка'),
(7,13,'актёр'),(7,14,'актёр');

INSERT INTO user_list_items (user_id, title_id, list_status) VALUES
(1,1,'watching'),(1,2,'completed'),(1,6,'planned'),(2,3,'completed');

INSERT INTO user_ratings (user_id, title_id, score, comment) VALUES
(1,2,10,'Очень сильный психологический триллер.'),
(1,1,9,'Отличная драматичная история.'),
(2,3,10,'Один из лучших сериалов.');
