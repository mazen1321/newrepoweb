-- ============================================
-- SQL INSERT QUERIES FOR OXYGEN GYM & SPA
-- Run these in phpMyAdmin after creating tables
-- ============================================

-- ============================================
-- 1. SERVICES (4 services)
-- ============================================
INSERT INTO services (id, name, description, image_url) VALUES
(1, 'Swimming', 'Swimming Lessons help children feel comfortable in water, learn basic swim skills, and stay safe. It''s a fun and healthy activity that builds confidence and coordination.', '/gymImage/swimming.jpg'),
(2, 'Karate', 'Unleash your strength and discipline — join our Karate classes today and start your journey to confidence, focus, and self-defense!', '/gymImage/karate.jpg'),
(3, 'Gym', 'Transform your body, boost your energy, and unlock your best self — join our gym today and take the first step toward a healthier, stronger you!', '/gymImage/gym.jpg'),
(4, 'Football', 'Football is more than just a sport — it''s a way of life. It helps improve physical fitness, strengthens the heart, and enhances teamwork and coordination skills.', '/gymImage/football.jpeg');

-- ============================================
-- 2. SCHEDULES (4 schedules - one per service)
-- ============================================
INSERT INTO schedules (id, service_id, days, morning_time, evening_time, notes) VALUES
(1, 1, 'Sunday, Tuesday, Thursday', '09:00:00', '16:00:00', 'Morning: 9:00 AM – 11:00 AM, Evening: 4:00 PM – 6:00 PM. Classes suitable for all ages.'),
(2, 2, 'Monday, Wednesday, Friday', '10:00:00', '18:00:00', 'Morning: 10:00 AM – 11:30 AM, Evening: 6:00 PM – 7:30 PM'),
(3, 3, 'Daily', '07:00:00', '15:00:00', 'Open daily. Morning: 7:00 AM – 1:00 PM, Evening: 3:00 PM – 10:00 PM. Fully equipped with modern machines.'),
(4, 4, 'Tuesday, Thursday, Saturday', '08:30:00', '17:30:00', 'Morning: 8:30 AM – 10:00 AM, Evening: 5:30 PM – 7:00 PM. Field well-maintained for all levels.');

-- ============================================
-- 3. COACHES (12 coaches - all unique ones)
-- ============================================

-- Swimming Coaches (service_id = 1)
INSERT INTO coaches (id, service_id, name, experience, specialty, certification, style) VALUES
(1, 1, 'Sara Ahmed', 'Former national swimmer with 7 years coaching experience', 'Breaststroke and butterfly techniques', 'Red Cross Lifeguard & Swim Instructor', 'Focused on technique and discipline'),
(2, 1, 'Mark Johnson', '10 years in professional swimming training', 'Teaching children and beginners', 'Certified by the American Swimming Coaches Association (ASCA)', 'Friendly, patient, and highly motivational');

-- Karate Coaches (service_id = 2)
INSERT INTO coaches (id, service_id, name, experience, specialty, certification, style) VALUES
(3, 2, 'Hadi Nassar', '15+ years', 'Karate instruction', NULL, NULL),
(4, 2, 'Nour Saleh', 'National champion', 'Competitive karate', NULL, NULL),
(5, 2, 'Tarek Mahfouz', 'Expert instructor', 'Kata and kumite', NULL, NULL);

-- Gym Coaches (service_id = 3)
INSERT INTO coaches (id, service_id, name, experience, specialty, certification, style) VALUES
(6, 3, 'Nour El-Hajj', '8 years training women in strength, toning, and weight loss', 'Women''s fitness', 'Women''s Fitness Specialist – NASM', 'Empowering coaching approach'),
(7, 3, 'Rami Zahran', '10 years fitness & bodybuilding experience', 'Fat loss & muscle gain', 'ISSA Certified Fitness Trainer', NULL),
(8, 3, 'Hadi Nasr', '12+ years in athlete performance training', 'Biomechanics', 'NSCA CSCS Certified', NULL);

-- Football Coaches (service_id = 4)
INSERT INTO coaches (id, service_id, name, experience, specialty, certification, style) VALUES
(9, 4, 'Samir Haddad', '12 years coaching various age groups. Former Lebanese Premier League player.', 'Tactical planning', 'Certified AFC Level B', NULL),
(10, 4, 'Rami Suleiman', 'Strength & conditioning coach. Assistant coach for universities.', 'Agility and stamina training', 'Master''s in Sports Science', NULL),
(11, 4, 'Layla Mansour', 'Former Lebanese Women''s National Team player. 6 years coaching girls and youth teams.', 'Empowerment & confidence', 'UEFA C License', NULL);

-- ============================================
-- 4. FOOD CATEGORIES (3 categories)
-- ============================================
INSERT INTO food_categories (id, name) VALUES
(1, 'Chicken'),
(2, 'Beef'),
(3, 'Salad');

-- ============================================
-- 5. FOOD ITEMS (12 items)
-- ============================================

-- Chicken items (category_id = 1)
INSERT INTO food_items (id, category_id, name, price, image_url) VALUES
(1, 1, 'Lemon Garlic Chicken', 14.00, '/gymImage/llaymoun.jpg'),
(2, 1, 'Herb Grilled Chicken', 12.00, '/gymImage/djej mechwe bel aasheb.jpg'),
(3, 1, 'Chicken Curry with Vegetables', 16.00, '/gymImage/kari.jpg'),
(4, 1, 'Ginger Garlic Chicken with Broccoli', 15.00, '/gymImage/zanjabel.jpg');

-- Beef items (category_id = 2)
INSERT INTO food_items (id, category_id, name, price, image_url) VALUES
(5, 2, 'Stir-fried Beef with Mushrooms and Onions', 17.00, '/gymImage/mekle maa fotor.jpg'),
(6, 2, 'Beef with Sautéed Vegetables', 25.00, '/gymImage/lahem mechwe.jpg'),
(7, 2, 'Stew with Vegetables', 20.00, '/gymImage/yakhane.jpg'),
(8, 2, 'Grilled Kofta', 15.00, '/gymImage/kafta.jpg');

-- Salad items (category_id = 3)
INSERT INTO food_items (id, category_id, name, price, image_url) VALUES
(9, 3, 'Grilled Chicken Salad', 17.00, '/gymImage/Grilled Chicken Salad.jpeg'),
(10, 3, 'Tabbouleh Salad', 9.00, '/gymImage/taboule.jpg'),
(11, 3, 'Chickpea Salad', 12.00, '/gymImage/homos.jpg'),
(12, 3, 'Avocado Chicken', 15.00, '/gymImage/avoca.jpg');

-- ============================================
-- 6. SUBSCRIPTION PLANS (3 plans)
-- ============================================
INSERT INTO subscription_plans (id, title, description, features, included) VALUES
(1, 'Full Package', 'Join us for a month and experience flexible fitness with no long-term commitment.', '["karate", "football", "jacuzzi", "gym", "swimming"]', TRUE),
(2, 'Swimming', 'Join us for professional swimming lessons with certified instructors.', '["swimming"]', TRUE),
(3, 'Football', 'Join us for a month and experience flexible football training.', '["football"]', TRUE);

-- ============================================
-- 7. PLAN DURATIONS (9 durations - 3 per plan)
-- ============================================

-- Full Package durations
INSERT INTO plan_durations (id, plan_id, duration, price) VALUES
(1, 1, '1 Month', 49.99),
(2, 1, '3 Months', 149.99),
(3, 1, '12 Months', 549.99);

-- Swimming durations
INSERT INTO plan_durations (id, plan_id, duration, price) VALUES
(4, 2, '1 Month', 49.99),
(5, 2, '3 Months', 149.99),
(6, 2, '12 Months', 549.99);

-- Football durations
INSERT INTO plan_durations (id, plan_id, duration, price) VALUES
(7, 3, '1 Month', 49.99),
(8, 3, '3 Months', 149.99),
(9, 3, '12 Months', 549.99);

-- ============================================
-- 8. DIET PLANS (2 plans - men and women)
-- ============================================
INSERT INTO diet_plans (id, type, title, video_url, schedule) VALUES
(1, 'women', 'Women''s Diet Plan', '/videos/dumbbell-exercises.mp4', '{
  "Saturday": "Healthy breakfast + salad + light dinner",
  "Sunday": "Oats + grilled chicken + fruits",
  "Monday": "Eggs + tuna + vegetables",
  "Tuesday": "Yogurt + brown rice + fish",
  "Wednesday": "Nuts + salad + protein meal",
  "Thursday": "Soup + chicken + fruits",
  "Friday": "Controlled free day (no sugar)"
}'),
(2, 'men', 'Men''s Diet Plan', '/videos/dumbbell-exercises.mp4', '{
  "Saturday": "Eggs + oats + chicken",
  "Sunday": "Toast + grilled meat + potatoes",
  "Monday": "Yogurt + rice + fish",
  "Tuesday": "Eggs + pasta + protein",
  "Wednesday": "Nuts + salad + chicken",
  "Thursday": "Soup + tuna + vegetables",
  "Friday": "Light free meal"
}');

-- ============================================
-- DATA SUMMARY
-- ============================================
-- services: 4 records
-- schedules: 4 records
-- coaches: 11 records
-- food_categories: 3 records
-- food_items: 12 records
-- subscription_plans: 3 records
-- plan_durations: 9 records
-- diet_plans: 2 records
-- users: 0 records (will be created via signup)
-- questions: 0 records (will be created via contact form)
-- ============================================
