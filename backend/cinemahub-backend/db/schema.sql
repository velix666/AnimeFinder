PRAGMA foreign_keys = ON;

DROP TABLE IF EXISTS user_ratings;
DROP TABLE IF EXISTS user_list_items;
DROP TABLE IF EXISTS content_cast;
DROP TABLE IF EXISTS content_genres;
DROP TABLE IF EXISTS cast_members;
DROP TABLE IF EXISTS genres;
DROP TABLE IF EXISTS titles;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS content_types;
DROP TABLE IF EXISTS content_statuses;

CREATE TABLE content_types (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE
);

CREATE TABLE content_statuses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE
);

CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE titles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  original_title TEXT,
  type_id INTEGER NOT NULL,
  year INTEGER CHECK (year >= 1900 AND year <= 2100),
  rating REAL CHECK (rating >= 0 AND rating <= 10),
  status_id INTEGER NOT NULL,
  poster_url TEXT,
  backdrop_url TEXT,
  description TEXT,
  trailer_url TEXT,
  source TEXT NOT NULL DEFAULT 'local',
  source_external_id TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (type_id) REFERENCES content_types(id),
  FOREIGN KEY (status_id) REFERENCES content_statuses(id)
);

CREATE TABLE genres (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE
);

CREATE TABLE content_genres (
  title_id INTEGER NOT NULL,
  genre_id INTEGER NOT NULL,
  PRIMARY KEY (title_id, genre_id),
  FOREIGN KEY (title_id) REFERENCES titles(id) ON DELETE CASCADE,
  FOREIGN KEY (genre_id) REFERENCES genres(id) ON DELETE CASCADE
);

CREATE TABLE cast_members (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE
);

CREATE TABLE content_cast (
  title_id INTEGER NOT NULL,
  cast_member_id INTEGER NOT NULL,
  role_name TEXT,
  PRIMARY KEY (title_id, cast_member_id),
  FOREIGN KEY (title_id) REFERENCES titles(id) ON DELETE CASCADE,
  FOREIGN KEY (cast_member_id) REFERENCES cast_members(id) ON DELETE CASCADE
);

CREATE TABLE user_list_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  title_id INTEGER NOT NULL,
  list_status TEXT NOT NULL CHECK (list_status IN ('watching', 'planned', 'completed')),
  added_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (user_id, title_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (title_id) REFERENCES titles(id) ON DELETE CASCADE
);

CREATE TABLE user_ratings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  title_id INTEGER NOT NULL,
  score INTEGER NOT NULL CHECK (score BETWEEN 1 AND 10),
  comment TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT,
  UNIQUE (user_id, title_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (title_id) REFERENCES titles(id) ON DELETE CASCADE
);

CREATE INDEX idx_titles_type_id ON titles(type_id);
CREATE INDEX idx_titles_status_id ON titles(status_id);
CREATE INDEX idx_titles_year ON titles(year);
CREATE INDEX idx_titles_rating ON titles(rating);
CREATE INDEX idx_user_list_items_user_id ON user_list_items(user_id);
CREATE INDEX idx_user_ratings_user_id ON user_ratings(user_id);
