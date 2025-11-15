DROP DATABASE `gymdb`;
CREATE DATABASE IF NOT EXISTS GymDB;
USE GymDB;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  username VARCHAR(100) UNIQUE,
  email VARCHAR(100),
  phone VARCHAR(100),
  role ENUM('admin', 'trainer', 'member'),
  health_form_path VARCHAR(255) 
);

INSERT INTO users (name, username, email, phone, role) VALUES
('רוני לוי', 'roni.levi', 'roni.levi@gmail.com', '054-1234567', 'admin'),
('נועה כהן', 'noa.cohen', 'noa.cohen@gmail.com', '050-7654321', 'member'),
('שירה שפירא', 'shira.shapira', 'shira.shapira@gmail.com', '052-9876543', 'member'),
('תמר צור', 'tamar.zur', 'tamar.zur@outlook.com', '053-3456789', 'member'),
('מאיה בר', 'maya.bar', 'maya.bar@gmail.com', '054-4567890', 'member'),
('יעל עטר', 'yael.atar', 'yael.atar@gmail.com', '050-2345678', 'member'),
('טל הררי', 'tal.harari', 'tal.harari@hotmail.com', '052-5678901', 'member'),
('עדי בן חיים', 'adi.benhaim', 'adi.benhaim@gmail.com', '053-6789012', 'member'),
('שחר עמית', 'shahar.amit', 'shahar.amit@gmail.com', '054-1122334', 'trainer'),
('לירון יעקבי', 'liron.yakobi', 'liron.yakobi@gmail.com', '050-2233445', 'trainer'),
('אביגיל כהן', 'avigail.cohen', 'avigail.cohen@hotmail.com', '052-3344556', 'trainer');

CREATE TABLE user_passwords (
  user_id INT PRIMARY KEY,
  hashed_password VARCHAR(255),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

INSERT INTO user_passwords (user_id, hashed_password) VALUES
(1, SHA2('rl123456', 256)), -- רוני לוי (roni.levi)
(2, SHA2('nc123456', 256)), -- נועה כהן (noa.cohen)
(3, SHA2('ss123456', 256)), -- שירה שפירא (shira.shapira)
(4, SHA2('tz123456', 256)), -- תמר צור (tamar.zur)
(5, SHA2('mb123456', 256)), -- מאיה בר (maya.bar)
(6, SHA2('ya123456', 256)), -- יעל עטר (yael.atar)
(7, SHA2('th123456', 256)), -- טל הררי (tal.harari)
(8, SHA2('ab123456', 256)), -- עדי בן חיים (adi.benhaim)
(9, SHA2('sa123456', 256)), -- שחר עמית (shahar.amit)
(10, SHA2('ly123456', 256)), -- לירון יעקבי (liron.yakobi)
(11, SHA2('ac123456', 256)); -- אביגיל כהן (avigail.cohen)

CREATE TABLE memberships (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) UNIQUE,
  price DECIMAL(10,2),
  duration_months INT,
  entry_limit INT -- null 
);

INSERT INTO memberships (name, price, duration_months, entry_limit) VALUES
('Yearly', 1850, 12, NULL),
('Monthly', 180, 1, NULL),
('10-Entry Card', 250, NULL, 10);

CREATE TABLE courses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) UNIQUE,
  description TEXT,
  image_path VARCHAR(255)
);

INSERT INTO courses (name, description, image_path) VALUES
('יוגה', 'תרגול מרפא שמחבר בין תנועה, נשימה ונוכחות. משפר גמישות, מחזק את הגוף ומאזן את הנפש – מתאים למי שמחפש שקט פנימי וכוח עדין.', 'yoga.png'),
('HIIT', 'אימון קצר, ממוקד ואינטנסיבי במיוחד. משלב קטעים קצרים של מאמץ גבוה עם מנוחות קצרות – לשריפת שומנים ושיפור כושר במהירות.', 'HIIT.png'),
('פילאטיס', 'חיזוק עמוק של הגוף באימון קלאסי ומדויק. שיעור שמשלב עבודה על יציבה, גמישות וחיזוק השרירים העמוקים. מתאים למי שמחפש איזון מושלם בין גוף לנפש.', 'Pilates.png'),
('פילאטיס מכשירים', 'אימון מדויק על מיטת רפורמר ומשטחי עבודה מגוונים. מחזק את השרירים המייצבים, משפר יציבה ומביא לתחושת שליטה וגמישות מקסימלית.', 'Pilates-with-Machines.png'),
('ספינינג', 'אימון רכיבה אנרגטי על אופניים עם מוזיקה מקפיצה. משפר סיבולת לב-ריאה, שורף קלוריות ומטעין באנרגיה גבוהה לכל היום.', 'spinning.png'),
('TRX', 'אימון דינמי לכל הגוף באמצעות רצועות תלייה. מאתגר את שיווי המשקל, מחזק את השרירים ומפעיל את הליבה בכל תנועה.', 'TRX.png'),
('קיקבוקסינג', 'אימון משחרר שמשלב כוח, קואורדינציה ופריקה רגשית. כולל טכניקות לחימה דינמיות שמחזקות, משפרות קצב ומוסיפות ביטחון עצמי.', 'kickboxing.png'),
('Core', 'מיקוד בשרירי הליבה לחיזוק מהבסיס. אימון שמחזק את מרכז הגוף, משפר יציבה ויציבות, ומתאים לכל רמות הכושר.', 'core.png'),
('Zumba', 'אימון דינמי של ריקוד וכושר, משלב קצב ותנועה לשיפור סיבולת והנאה.', 'zumba.png');

DROP TABLE IF EXISTS rooms;

CREATE TABLE rooms (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) UNIQUE,
  capacity INT
);

INSERT INTO rooms (name, capacity) VALUES
('Studio A', 25),
('Studio B', 15),
('Studio C', 18),
('Pilates Machines Room', 15),
('Spin Room', 18);

CREATE TABLE class_sessions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  class_id INT,
  trainer_id INT,
  room_id INT,
  date_time DATETIME,
  max_participants INT,
  FOREIGN KEY (class_id) REFERENCES courses(id) ON DELETE CASCADE,
  FOREIGN KEY (trainer_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (room_id) REFERENCES rooms(id),
  CONSTRAINT unique_room_datetime UNIQUE (room_id, date_time),
  CONSTRAINT uniq_class_time UNIQUE (class_id, trainer_id, date_time)
);



-- INSERT INTO class_sessions (class_id, trainer_id, room_id, date_time, max_participants) VALUES
-- (1, 9, 1, '2025-06-01 10:00:00', 15),
-- (2, 10, 2, '2025-06-01 18:00:00', 20),
-- (3, 11, 3, '2025-06-02 09:00:00', 10),
-- (4, 10, 4, '2025-06-03 17:00:00', 25);


CREATE TABLE recurring_classes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  class_id INT,
  trainer_id INT,
  room_id INT,
  day_of_week ENUM('Sunday','Monday','Tuesday','Wednesday','Thursday','Friday'),
  time TIME,
  max_participants INT,
  FOREIGN KEY (class_id) REFERENCES courses(id),
  FOREIGN KEY (trainer_id) REFERENCES users(id),
  FOREIGN KEY (room_id) REFERENCES rooms(id),
  CONSTRAINT unique_room_schedule UNIQUE (room_id, day_of_week, time)
);

INSERT INTO recurring_classes (class_id, trainer_id, room_id, day_of_week, time, max_participants) VALUES

-- יום ראשון
(1, 9, 3, 'Sunday', '08:00:00', 15),   -- Yoga, Studio C
(2, 10, 2, 'Sunday', '08:00:00', 20),  -- HIIT, Studio B
(3, 11, 1, 'Sunday', '08:00:00', 25),  -- Pilates with Machines, Pilates Machines Room
(4, 10, 4, 'Sunday', '08:00:00', 25),  -- Spinning, Spin Room

(1, 9, 3, 'Sunday', '17:00:00', 15),   -- Yoga, Studio C
(5, 10, 5, 'Sunday', '17:00:00', 20),  -- Pilates, Studio A
(6, 11, 2, 'Sunday', '17:00:00', 12),  -- TRX, Studio B

-- יום שני
(2, 10, 2, 'Monday', '07:00:00', 20),  -- HIIT, Studio B
(3, 11, 1, 'Monday', '07:00:00', 10),  -- Pilates with Machines, Pilates Machines Room
(6, 11, 2, 'Monday', '08:00:00', 12),  -- TRX, Studio B

(7, 9, 2, 'Monday', '16:00:00', 15),   -- Core, Studio A
(5, 10, 5, 'Monday', '16:00:00', 20),  -- Pilates, Studio A
(8, 11, 1, 'Monday', '16:00:00', 15),  -- Kickboxing, Studio B

-- יום שלישי
(1, 9, 3, 'Tuesday', '09:00:00', 15),  -- Yoga, Studio C
(2, 10, 2, 'Tuesday', '09:00:00', 20), -- HIIT, Studio B
(3, 11, 1, 'Tuesday', '09:00:00', 10), -- Pilates with Machines, Pilates Machines Room

(4, 10, 4, 'Tuesday', '18:00:00', 25), -- Spinning, Spin Room
(7, 9, 2, 'Tuesday', '18:00:00', 15),  -- Core, Studio A
(9, 9, 3, 'Tuesday', '11:00:00', 18),  -- Zumba, Studio C

-- יום רביעי
(5, 10, 5, 'Wednesday', '10:00:00', 18), -- Pilates, Studio A
(6, 11, 2, 'Wednesday', '10:00:00', 12), -- TRX, Studio B

(8, 11, 1, 'Wednesday', '17:00:00', 15), -- Kickboxing, Studio B
(1, 9, 3, 'Wednesday', '17:00:00', 15),  -- Yoga, Studio C
(2, 10, 2, 'Wednesday', '17:00:00', 20), -- HIIT, Studio B
(3, 11, 1, 'Wednesday', '18:00:00', 10), -- Pilates with Machines, Pilates Machines Room

-- יום חמישי
(4, 10, 4, 'Thursday', '08:00:00', 25), -- Spinning, Spin Room
(6, 11, 2, 'Thursday', '08:00:00', 12), -- TRX, Studio B
(8, 11, 1, 'Thursday', '08:00:00', 15), -- Kickboxing, Studio B

(5, 10, 5, 'Thursday', '16:00:00', 20), -- Pilates, Studio A
(3, 11, 1, 'Thursday', '16:00:00', 10), -- Pilates with Machines, Pilates Machines Room
(2, 10, 2, 'Thursday', '16:00:00', 20), -- HIIT, Studio B

-- יום שישי
(1, 9, 3, 'Friday', '09:00:00', 15),  -- Yoga, Studio C
(5, 10, 5, 'Friday', '09:00:00', 18), -- Pilates, Studio A
(3, 11, 1, 'Friday', '09:00:00', 10), -- Pilates with Machines, Pilates Machines Room

(4, 10, 4, 'Friday', '10:00:00', 25), -- Spinning, Spin Room
(7, 9, 2, 'Friday', '10:00:00', 15),  -- Core, Studio A
(9, 9, 3, 'Friday', '10:00:00', 18);  -- Zumba, Studio C


CREATE TABLE subscriptions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  membership_name VARCHAR(50),
  start_date DATE,
  end_date DATE, 
  entries_left INT,          
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (membership_name) REFERENCES memberships(name)
);

INSERT INTO subscriptions (user_id, membership_name, start_date, end_date, entries_left) VALUES
(2, 'Monthly', '2025-05-01', '2025-06-01', NULL),
(3, 'yearly', '2025-01-01', '2026-01-01', NULL),
(4, '10-Entry Card', '2025-05-10', NULL, 10),
(5, 'Monthly', '2025-05-15', '2025-06-15', NULL),
(6, '10-Entry Card', '2025-05-20', NULL, 10),
(7, 'yearly', '2025-03-01', '2026-03-01', NULL),
(8, '10-Entry Card', '2025-04-25', NULL, 10);



CREATE TABLE participants (
  session_id INT,
  user_id INT,
  PRIMARY KEY (session_id, user_id),
  FOREIGN KEY (session_id) REFERENCES class_sessions(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- INSERT INTO participants (session_id, user_id) VALUES
-- (1, 2),
-- (1, 3),
-- (2, 4),
-- (3, 5),
-- (4, 6),
-- (4, 7);

CREATE TABLE contact_requests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255),
    phone_number VARCHAR(20) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO contact_requests (full_name, phone_number) VALUES
('נועה לוי', '0541234567'),
('שירה כהן', '0523456789'),
('תמר ישראלי', '0509876543'),
('דנה פרץ', '0534567890'),
('יעל מזרחי', '0587654321'),
('אביגיל אלקיים', '0552223344'),
('מאיה רוזן', '0521122334'),
('הדס שלו', '0505566778'),
('טליה רביבו', '0549988776'),
('אורית שלמה', '0533210099');


CREATE TABLE payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,                     
  amount INT NOT NULL,              
  payment_intent_id VARCHAR(100),  
  status VARCHAR(50),              
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

INSERT INTO payments (user_id, amount, payment_intent_id, status, created_at) VALUES
(2, 200, 'pi_1', 'succeeded', '2025-05-01 10:00:00'),
(3, 2000, 'pi_2', 'succeeded', '2025-01-01 09:00:00'),
(4, 350, 'pi_3', 'succeeded', '2025-05-10 11:30:00'),
(5, 200, 'pi_4', 'succeeded', '2025-05-15 12:00:00'),
(6, 350, 'pi_5', 'succeeded', '2025-05-20 14:00:00'),
(7, 2000, 'pi_6', 'succeeded', '2025-03-01 15:30:00'),
(8, 350, 'pi_7', 'succeeded', '2025-04-25 16:00:00');

CREATE TABLE seats (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  seat_number  INT            NOT NULL,
  room_id      INT,
  UNIQUE KEY uk_room_seat (room_id, seat_number),
  FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE CASCADE
);

-- Studio A – 25 מושבים
INSERT INTO seats (seat_number, room_id)
VALUES
(1, (SELECT id FROM rooms WHERE name = 'Studio A')),
(2, (SELECT id FROM rooms WHERE name = 'Studio A')),
(3, (SELECT id FROM rooms WHERE name = 'Studio A')),
(4, (SELECT id FROM rooms WHERE name = 'Studio A')),
(5, (SELECT id FROM rooms WHERE name = 'Studio A')),
(6, (SELECT id FROM rooms WHERE name = 'Studio A')),
(7, (SELECT id FROM rooms WHERE name = 'Studio A')),
(8, (SELECT id FROM rooms WHERE name = 'Studio A')),
(9, (SELECT id FROM rooms WHERE name = 'Studio A')),
(10, (SELECT id FROM rooms WHERE name = 'Studio A')),
(11, (SELECT id FROM rooms WHERE name = 'Studio A')),
(12, (SELECT id FROM rooms WHERE name = 'Studio A')),
(13, (SELECT id FROM rooms WHERE name = 'Studio A')),
(14, (SELECT id FROM rooms WHERE name = 'Studio A')),
(15, (SELECT id FROM rooms WHERE name = 'Studio A')),
(16, (SELECT id FROM rooms WHERE name = 'Studio A')),
(17, (SELECT id FROM rooms WHERE name = 'Studio A')),
(18, (SELECT id FROM rooms WHERE name = 'Studio A')),
(19, (SELECT id FROM rooms WHERE name = 'Studio A')),
(20, (SELECT id FROM rooms WHERE name = 'Studio A')),
(21, (SELECT id FROM rooms WHERE name = 'Studio A')),
(22, (SELECT id FROM rooms WHERE name = 'Studio A')),
(23, (SELECT id FROM rooms WHERE name = 'Studio A')),
(24, (SELECT id FROM rooms WHERE name = 'Studio A')),
(25, (SELECT id FROM rooms WHERE name = 'Studio A'));

-- Studio B – 15 מושבים
INSERT INTO seats (seat_number, room_id)
VALUES
(1, (SELECT id FROM rooms WHERE name = 'Studio B')),
(2, (SELECT id FROM rooms WHERE name = 'Studio B')),
(3, (SELECT id FROM rooms WHERE name = 'Studio B')),
(4, (SELECT id FROM rooms WHERE name = 'Studio B')),
(5, (SELECT id FROM rooms WHERE name = 'Studio B')),
(6, (SELECT id FROM rooms WHERE name = 'Studio B')),
(7, (SELECT id FROM rooms WHERE name = 'Studio B')),
(8, (SELECT id FROM rooms WHERE name = 'Studio B')),
(9, (SELECT id FROM rooms WHERE name = 'Studio B')),
(10, (SELECT id FROM rooms WHERE name = 'Studio B')),
(11, (SELECT id FROM rooms WHERE name = 'Studio B')),
(12, (SELECT id FROM rooms WHERE name = 'Studio B')),
(13, (SELECT id FROM rooms WHERE name = 'Studio B')),
(14, (SELECT id FROM rooms WHERE name = 'Studio B')),
(15, (SELECT id FROM rooms WHERE name = 'Studio B'));

-- Studio C – 18 מושבים
INSERT INTO seats (seat_number, room_id)
VALUES
(1, (SELECT id FROM rooms WHERE name = 'Studio C')),
(2, (SELECT id FROM rooms WHERE name = 'Studio C')),
(3, (SELECT id FROM rooms WHERE name = 'Studio C')),
(4, (SELECT id FROM rooms WHERE name = 'Studio C')),
(5, (SELECT id FROM rooms WHERE name = 'Studio C')),
(6, (SELECT id FROM rooms WHERE name = 'Studio C')),
(7, (SELECT id FROM rooms WHERE name = 'Studio C')),
(8, (SELECT id FROM rooms WHERE name = 'Studio C')),
(9, (SELECT id FROM rooms WHERE name = 'Studio C')),
(10, (SELECT id FROM rooms WHERE name = 'Studio C')),
(11, (SELECT id FROM rooms WHERE name = 'Studio C')),
(12, (SELECT id FROM rooms WHERE name = 'Studio C')),
(13, (SELECT id FROM rooms WHERE name = 'Studio C')),
(14, (SELECT id FROM rooms WHERE name = 'Studio C')),
(15, (SELECT id FROM rooms WHERE name = 'Studio C')),
(16, (SELECT id FROM rooms WHERE name = 'Studio C')),
(17, (SELECT id FROM rooms WHERE name = 'Studio C')),
(18, (SELECT id FROM rooms WHERE name = 'Studio C'));

-- Spin Room – 18 מושבים
INSERT INTO seats (seat_number, room_id)
VALUES
(1, (SELECT id FROM rooms WHERE name = 'Spin Room')),
(2, (SELECT id FROM rooms WHERE name = 'Spin Room')),
(3, (SELECT id FROM rooms WHERE name = 'Spin Room')),
(4, (SELECT id FROM rooms WHERE name = 'Spin Room')),
(5, (SELECT id FROM rooms WHERE name = 'Spin Room')),
(6, (SELECT id FROM rooms WHERE name = 'Spin Room')),
(7, (SELECT id FROM rooms WHERE name = 'Spin Room')),
(8, (SELECT id FROM rooms WHERE name = 'Spin Room')),
(9, (SELECT id FROM rooms WHERE name = 'Spin Room')),
(10, (SELECT id FROM rooms WHERE name = 'Spin Room')),
(11, (SELECT id FROM rooms WHERE name = 'Spin Room')),
(12, (SELECT id FROM rooms WHERE name = 'Spin Room')),
(13, (SELECT id FROM rooms WHERE name = 'Spin Room')),
(14, (SELECT id FROM rooms WHERE name = 'Spin Room')),
(15, (SELECT id FROM rooms WHERE name = 'Spin Room')),
(16, (SELECT id FROM rooms WHERE name = 'Spin Room')),
(17, (SELECT id FROM rooms WHERE name = 'Spin Room')),
(18, (SELECT id FROM rooms WHERE name = 'Spin Room'));

-- Pilates Machines Room – 15 מושבים
INSERT INTO seats (seat_number, room_id)
VALUES
(1, (SELECT id FROM rooms WHERE name = 'Pilates Machines Room')),
(2, (SELECT id FROM rooms WHERE name = 'Pilates Machines Room')),
(3, (SELECT id FROM rooms WHERE name = 'Pilates Machines Room')),
(4, (SELECT id FROM rooms WHERE name = 'Pilates Machines Room')),
(5, (SELECT id FROM rooms WHERE name = 'Pilates Machines Room')),
(6, (SELECT id FROM rooms WHERE name = 'Pilates Machines Room')),
(7, (SELECT id FROM rooms WHERE name = 'Pilates Machines Room')),
(8, (SELECT id FROM rooms WHERE name = 'Pilates Machines Room')),
(9, (SELECT id FROM rooms WHERE name = 'Pilates Machines Room')),
(10, (SELECT id FROM rooms WHERE name = 'Pilates Machines Room')),
(11, (SELECT id FROM rooms WHERE name = 'Pilates Machines Room')),
(12, (SELECT id FROM rooms WHERE name = 'Pilates Machines Room')),
(13, (SELECT id FROM rooms WHERE name = 'Pilates Machines Room')),
(14, (SELECT id FROM rooms WHERE name = 'Pilates Machines Room')),
(15, (SELECT id FROM rooms WHERE name = 'Pilates Machines Room'));


CREATE TABLE session_seats (
  id INT AUTO_INCREMENT PRIMARY KEY,
  session_id INT,
  seat_number INT,
  user_id INT NULL,
  status ENUM('available', 'occupied') DEFAULT 'available',
  FOREIGN KEY (session_id) REFERENCES class_sessions(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

