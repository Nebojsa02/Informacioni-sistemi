-- Pokreće se JEDNOM na svakom računaru (MySQL Workbench, kao root).
-- Napravi praznu bazu i korisnika koje backend koristi.
-- Tabele NE pravite ručno: njih pravi Flyway iz migracija pri pokretanju backenda.

CREATE DATABASE IF NOT EXISTS kud
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_0900_ai_ci;

-- Baza za automatske testove.
CREATE DATABASE IF NOT EXISTS kud_test
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_0900_ai_ci;

CREATE USER IF NOT EXISTS 'kud_app'@'localhost' IDENTIFIED BY 'kud_lokalno';
GRANT ALL PRIVILEGES ON kud.*      TO 'kud_app'@'localhost';
GRANT ALL PRIVILEGES ON kud_test.* TO 'kud_app'@'localhost';
FLUSH PRIVILEGES;

-- Provjera (rezultat treba biti isti kod svih):
SELECT VERSION(), @@character_set_server, @@collation_server, @@lower_case_table_names;
