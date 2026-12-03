-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 03, 2026 at 05:28 PM
-- Wersja serwera: 10.4.32-MariaDB
-- Wersja PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `testuj_polske`
--

-- --------------------------------------------------------

--
-- Struktura tabeli dla tabeli `answer_options`
--

CREATE TABLE `answer_options` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `question_id` bigint(20) UNSIGNED NOT NULL,
  `answer_text` text NOT NULL,
  `is_correct` tinyint(1) NOT NULL DEFAULT 0,
  `position` int(10) UNSIGNED NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_polish_ci;

--
-- Dumping data for table `answer_options`
--

INSERT INTO `answer_options` (`id`, `question_id`, `answer_text`, `is_correct`, `position`) VALUES
(1, 1, '966 rok', 1, 1),
(2, 1, '1000 rok', 0, 2),
(3, 1, '1025 rok', 0, 3),
(4, 1, '1410 rok', 0, 4),
(5, 2, 'Mieszko I', 0, 1),
(6, 2, 'Boleslaw Chrobry', 1, 2),
(7, 2, 'Kazimierz Wielki', 0, 3),
(8, 2, 'Wladyslaw Jagiello', 0, 4),
(9, 3, 'Piastowie', 1, 1),
(10, 3, 'Jagiellonowie', 0, 2),
(11, 3, 'Wazowie', 0, 3),
(12, 3, 'Sobiescy', 0, 4);

-- --------------------------------------------------------

--
-- Struktura tabeli dla tabeli `attempt_answers`
--

CREATE TABLE `attempt_answers` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `attempt_id` bigint(20) UNSIGNED NOT NULL,
  `question_id` bigint(20) UNSIGNED NOT NULL,
  `selected_option_id` bigint(20) UNSIGNED DEFAULT NULL,
  `is_correct` tinyint(1) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_polish_ci;

-- --------------------------------------------------------

--
-- Struktura tabeli dla tabeli `categories`
--

CREATE TABLE `categories` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_polish_ci;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`id`, `name`, `description`, `created_at`) VALUES
(1, 'Historia', 'Historia Polski od poczatkow panstwa do wspolczesnosci', '2026-10-22 13:33:04'),
(2, 'Geografia', 'Miasta, rzeki, regiony i granice Polski', '2026-10-22 13:33:04'),
(3, 'Symbole narodowe', 'Godlo, flaga, hymn i symbole Polski', '2026-10-22 13:33:04'),
(4, 'Przyroda', 'Polskie parki narodowe, zwierzeta i rosliny', '2026-10-22 13:33:04'),
(5, 'Kultura', 'Polska literatura, muzyka, sztuka i tradycje', '2026-10-22 13:33:04'),
(6, 'Wiedza ogolna', 'Rozne zagadnienia dotyczace Polski', '2026-10-22 13:33:04');

-- --------------------------------------------------------

--
-- Struktura tabeli dla tabeli `comments`
--

CREATE TABLE `comments` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `quiz_id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `parent_id` bigint(20) UNSIGNED DEFAULT NULL,
  `content` text NOT NULL,
  `status` enum('pending','published','hidden') NOT NULL DEFAULT 'published',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_polish_ci;

-- --------------------------------------------------------

--
-- Struktura tabeli dla tabeli `questions`
--

CREATE TABLE `questions` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `quiz_id` bigint(20) UNSIGNED NOT NULL,
  `question_text` text NOT NULL,
  `explanation` text DEFAULT NULL,
  `points` int(10) UNSIGNED NOT NULL DEFAULT 1,
  `position` int(10) UNSIGNED NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_polish_ci;

--
-- Dumping data for table `questions`
--

INSERT INTO `questions` (`id`, `quiz_id`, `question_text`, `explanation`, `points`, `position`) VALUES
(1, 1, 'W ktorym roku odbyl sie chrzest Polski?', 'Za tradycyjna date chrztu Polski uznaje sie 966 rok.', 1, 1),
(2, 1, 'Kto byl pierwszym koronowanym krolem Polski?', 'Boleslaw Chrobry zostal koronowany w 1025 roku.', 1, 2),
(3, 1, 'Jak nazywala sie pierwsza historyczna dynastia Polski?', 'Piastowie byli pierwsza historyczna dynastia panujaca w Polsce.', 1, 3);

-- --------------------------------------------------------

--
-- Struktura tabeli dla tabeli `quizzes`
--

CREATE TABLE `quizzes` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `category_id` bigint(20) UNSIGNED NOT NULL,
  `creator_id` bigint(20) UNSIGNED DEFAULT NULL,
  `title` varchar(200) NOT NULL,
  `description` text DEFAULT NULL,
  `difficulty` enum('latwy','sredni','trudny') NOT NULL DEFAULT 'sredni',
  `is_published` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_polish_ci;

--
-- Dumping data for table `quizzes`
--

INSERT INTO `quizzes` (`id`, `category_id`, `creator_id`, `title`, `description`, `difficulty`, `is_published`, `created_at`, `updated_at`) VALUES
(1, 1, NULL, 'Historia Polski - podstawy', 'Sprawdz swoja wiedze o najwazniejszych wydarzeniach historycznych.', 'latwy', 1, '2026-10-22 13:33:04', '2026-10-22 13:33:04'),
(2, 2, NULL, 'Geografia Polski', 'Pytania o miasta, rzeki i polskie regiony.', 'sredni', 1, '2026-10-22 13:33:04', '2026-10-22 13:33:04'),
(3, 3, NULL, 'Symbole narodowe Polski', 'Sprawdz znajomosc polskich symboli narodowych.', 'latwy', 1, '2026-10-22 13:33:04', '2026-10-22 13:33:04'),
(4, 4, NULL, 'Przyroda Polski', 'Poznaj polskie parki narodowe i swiat przyrody.', 'sredni', 1, '2026-10-22 13:33:04', '2026-10-22 13:33:04'),
(5, 5, NULL, 'Kultura Polski', 'Literatura, muzyka i polskie tradycje.', 'sredni', 1, '2026-10-22 13:33:04', '2026-10-22 13:33:04'),
(6, 6, NULL, 'Wiedza ogolna o Polsce', 'Rozne pytania o naszym kraju.', 'sredni', 1, '2026-10-22 13:33:04', '2026-10-22 13:33:04');

-- --------------------------------------------------------

--
-- Struktura tabeli dla tabeli `quiz_attempts`
--

CREATE TABLE `quiz_attempts` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `quiz_id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `score` int(10) UNSIGNED NOT NULL DEFAULT 0,
  `max_score` int(10) UNSIGNED NOT NULL DEFAULT 0,
  `completed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_polish_ci;

-- --------------------------------------------------------

--
-- Zastąpiona struktura widoku `quiz_overview`
-- (See below for the actual view)
--
CREATE TABLE `quiz_overview` (
`id` bigint(20) unsigned
,`title` varchar(200)
,`description` text
,`difficulty` enum('latwy','sredni','trudny')
,`category_name` varchar(100)
,`question_count` bigint(21)
,`attempt_count` bigint(21)
,`average_rating` decimal(6,2)
,`rating_count` bigint(21)
,`comment_count` bigint(21)
);

-- --------------------------------------------------------

--
-- Struktura tabeli dla tabeli `quiz_ratings`
--

CREATE TABLE `quiz_ratings` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `quiz_id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `rating` tinyint(3) UNSIGNED NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ;

-- --------------------------------------------------------

--
-- Struktura tabeli dla tabeli `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `username` varchar(40) NOT NULL,
  `email` varchar(190) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `role` enum('user','admin') NOT NULL DEFAULT 'user',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_polish_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `email`, `password_hash`, `role`, `created_at`) VALUES
(1, 'dsffsfsd', 'kzdunek870@gmail.com', '$2y$10$nlZOOA.bytYJX3i1LETSI.FgD7BHmvoFoLxMhmsOaqAYMD6P/2YYS', 'user', '2026-11-22 21:51:47'),
(2, 'dsffsfsd1', 'twojastara123@gmail.com', '$2y$10$3X5wvyY0ZU/kbKyGJfo7OOIjpAvx8ovZr9qg/cscVdnDVvXj.lxci', 'user', '2026-11-29 21:49:49');

-- --------------------------------------------------------

--
-- Struktura tabeli dla tabeli `user_stats`
--

CREATE TABLE `user_stats` (
  `user_id` int(11) NOT NULL,
  `points` int(11) NOT NULL DEFAULT 0,
  `solved` int(11) NOT NULL DEFAULT 0,
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `user_stats`
--

INSERT INTO `user_stats` (`user_id`, `points`, `solved`, `updated_at`) VALUES
(2, 1, 2, '2026-11-29 21:50:18');

-- --------------------------------------------------------

--
-- Struktura widoku `quiz_overview`
--
DROP TABLE IF EXISTS `quiz_overview`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `quiz_overview`  AS SELECT `q`.`id` AS `id`, `q`.`title` AS `title`, `q`.`description` AS `description`, `q`.`difficulty` AS `difficulty`, `c`.`name` AS `category_name`, count(distinct `qu`.`id`) AS `question_count`, count(distinct `a`.`id`) AS `attempt_count`, round(avg(`r`.`rating`),2) AS `average_rating`, count(distinct `r`.`id`) AS `rating_count`, count(distinct `cm`.`id`) AS `comment_count` FROM (((((`quizzes` `q` join `categories` `c` on(`c`.`id` = `q`.`category_id`)) left join `questions` `qu` on(`qu`.`quiz_id` = `q`.`id`)) left join `quiz_attempts` `a` on(`a`.`quiz_id` = `q`.`id`)) left join `quiz_ratings` `r` on(`r`.`quiz_id` = `q`.`id`)) left join `comments` `cm` on(`cm`.`quiz_id` = `q`.`id` and `cm`.`status` = 'published')) WHERE `q`.`is_published` = 1 GROUP BY `q`.`id`, `q`.`title`, `q`.`description`, `q`.`difficulty`, `c`.`name` ;

--
-- Indeksy dla zrzutów tabel
--

--
-- Indeksy dla tabeli `answer_options`
--
ALTER TABLE `answer_options`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_option_position` (`question_id`,`position`),
  ADD UNIQUE KEY `uq_option_question_id` (`id`,`question_id`);

--
-- Indeksy dla tabeli `attempt_answers`
--
ALTER TABLE `attempt_answers`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_attempt_question` (`attempt_id`,`question_id`),
  ADD KEY `fk_answer_question` (`question_id`),
  ADD KEY `fk_answer_selected_option` (`selected_option_id`,`question_id`);

--
-- Indeksy dla tabeli `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Indeksy dla tabeli `comments`
--
ALTER TABLE `comments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_comment_parent` (`parent_id`),
  ADD KEY `idx_comments_quiz` (`quiz_id`,`status`,`created_at`),
  ADD KEY `idx_comments_user` (`user_id`);

--
-- Indeksy dla tabeli `questions`
--
ALTER TABLE `questions`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_question_position` (`quiz_id`,`position`);

--
-- Indeksy dla tabeli `quizzes`
--
ALTER TABLE `quizzes`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_quiz_creator` (`creator_id`),
  ADD KEY `idx_quiz_category` (`category_id`),
  ADD KEY `idx_quiz_title` (`title`),
  ADD KEY `idx_quiz_published` (`is_published`);

--
-- Indeksy dla tabeli `quiz_attempts`
--
ALTER TABLE `quiz_attempts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_attempt_quiz` (`quiz_id`),
  ADD KEY `idx_attempt_user` (`user_id`),
  ADD KEY `idx_attempt_date` (`completed_at`);

--
-- Indeksy dla tabeli `quiz_ratings`
--
ALTER TABLE `quiz_ratings`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_rating_user_quiz` (`user_id`,`quiz_id`),
  ADD KEY `fk_rating_quiz` (`quiz_id`);

--
-- Indeksy dla tabeli `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indeksy dla tabeli `user_stats`
--
ALTER TABLE `user_stats`
  ADD PRIMARY KEY (`user_id`),
  ADD KEY `idx_user_stats_points` (`points`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `answer_options`
--
ALTER TABLE `answer_options`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `attempt_answers`
--
ALTER TABLE `attempt_answers`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `categories`
--
ALTER TABLE `categories`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `comments`
--
ALTER TABLE `comments`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `questions`
--
ALTER TABLE `questions`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `quizzes`
--
ALTER TABLE `quizzes`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `quiz_attempts`
--
ALTER TABLE `quiz_attempts`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `quiz_ratings`
--
ALTER TABLE `quiz_ratings`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `answer_options`
--
ALTER TABLE `answer_options`
  ADD CONSTRAINT `fk_option_question` FOREIGN KEY (`question_id`) REFERENCES `questions` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `attempt_answers`
--
ALTER TABLE `attempt_answers`
  ADD CONSTRAINT `fk_answer_attempt` FOREIGN KEY (`attempt_id`) REFERENCES `quiz_attempts` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_answer_question` FOREIGN KEY (`question_id`) REFERENCES `questions` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_answer_selected_option` FOREIGN KEY (`selected_option_id`,`question_id`) REFERENCES `answer_options` (`id`, `question_id`) ON DELETE CASCADE;

--
-- Constraints for table `comments`
--
ALTER TABLE `comments`
  ADD CONSTRAINT `fk_comment_parent` FOREIGN KEY (`parent_id`) REFERENCES `comments` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_comment_quiz` FOREIGN KEY (`quiz_id`) REFERENCES `quizzes` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_comment_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `questions`
--
ALTER TABLE `questions`
  ADD CONSTRAINT `fk_question_quiz` FOREIGN KEY (`quiz_id`) REFERENCES `quizzes` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `quizzes`
--
ALTER TABLE `quizzes`
  ADD CONSTRAINT `fk_quiz_category` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`),
  ADD CONSTRAINT `fk_quiz_creator` FOREIGN KEY (`creator_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `quiz_attempts`
--
ALTER TABLE `quiz_attempts`
  ADD CONSTRAINT `fk_attempt_quiz` FOREIGN KEY (`quiz_id`) REFERENCES `quizzes` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_attempt_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `quiz_ratings`
--
ALTER TABLE `quiz_ratings`
  ADD CONSTRAINT `fk_rating_quiz` FOREIGN KEY (`quiz_id`) REFERENCES `quizzes` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_rating_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
