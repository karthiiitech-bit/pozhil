-- ============================================================
-- POZHIL Environmental Conservation & Sustainable Development Organization
-- Database Schema (MySQL / MariaDB Compatible)
-- ============================================================

CREATE DATABASE IF NOT EXISTS `pozhil_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `pozhil_db`;

-- 1. Admins Table
CREATE TABLE IF NOT EXISTS `admins` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(100) NOT NULL,
    `email` VARCHAR(150) NOT NULL UNIQUE,
    `password_hash` VARCHAR(255) NOT NULL,
    `role` VARCHAR(50) DEFAULT 'admin',
    `last_login` DATETIME NULL,
    `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
    `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. Website Settings Table
CREATE TABLE IF NOT EXISTS `website_settings` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `setting_key` VARCHAR(100) NOT NULL UNIQUE,
    `setting_value` TEXT NULL,
    `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. Impact Metrics Table
CREATE TABLE IF NOT EXISTS `impact_metrics` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `metric_key` VARCHAR(100) NOT NULL UNIQUE,
    `label` VARCHAR(150) NOT NULL,
    `value_number` INT NOT NULL DEFAULT 0,
    `unit` VARCHAR(50) DEFAULT '',
    `icon_name` VARCHAR(50) DEFAULT 'Trees',
    `description` VARCHAR(255) DEFAULT '',
    `is_verified` TINYINT(1) DEFAULT 1,
    `display_order` INT DEFAULT 0,
    `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. Projects Table
CREATE TABLE IF NOT EXISTS `projects` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `title` VARCHAR(200) NOT NULL,
    `slug` VARCHAR(220) NOT NULL UNIQUE,
    `category` VARCHAR(100) NOT NULL,
    `location` VARCHAR(150) NOT NULL,
    `district` VARCHAR(100) NOT NULL,
    `state` VARCHAR(100) DEFAULT 'Tamil Nadu',
    `latitude` DECIMAL(10, 8) NULL,
    `longitude` DECIMAL(11, 8) NULL,
    `start_date` DATE NULL,
    `end_date` DATE NULL,
    `status` ENUM('Ongoing', 'Completed', 'Upcoming', 'Planned') DEFAULT 'Ongoing',
    `short_description` TEXT NOT NULL,
    `problem` TEXT NULL,
    `approach` TEXT NULL,
    `impact_summary` TEXT NULL,
    `featured_image` VARCHAR(500) NULL,
    `before_image` VARCHAR(500) NULL,
    `after_image` VARCHAR(500) NULL,
    `is_featured` TINYINT(1) DEFAULT 0,
    `is_published` TINYINT(1) DEFAULT 1,
    `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
    `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 5. Project Updates Table
CREATE TABLE IF NOT EXISTS `project_updates` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `project_id` INT NOT NULL,
    `update_title` VARCHAR(200) NOT NULL,
    `update_date` DATE NOT NULL,
    `content` TEXT NOT NULL,
    `image_url` VARCHAR(500) NULL,
    `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 6. Project Gallery Table
CREATE TABLE IF NOT EXISTS `project_gallery` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `project_id` INT NULL,
    `image_url` VARCHAR(500) NOT NULL,
    `caption` VARCHAR(255) NULL,
    `category` VARCHAR(100) DEFAULT 'General',
    `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 7. Volunteers Table
CREATE TABLE IF NOT EXISTS `volunteers` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `full_name` VARCHAR(150) NOT NULL,
    `email` VARCHAR(150) NOT NULL,
    `phone` VARCHAR(20) NOT NULL,
    `city` VARCHAR(100) NOT NULL,
    `taluk` VARCHAR(100) NULL,
    `district` VARCHAR(100) NOT NULL,
    `state` VARCHAR(100) DEFAULT 'Tamil Nadu',
    `pincode` VARCHAR(10) NOT NULL,
    `area_of_interest` VARCHAR(100) NOT NULL,
    `motivation` TEXT NULL,
    `status` ENUM('New', 'Contacted', 'Approved', 'Rejected') DEFAULT 'New',
    `admin_notes` TEXT NULL,
    `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
    `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 8. Members Table
CREATE TABLE IF NOT EXISTS `members` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `full_name` VARCHAR(150) NOT NULL,
    `email` VARCHAR(150) NOT NULL,
    `phone` VARCHAR(20) NOT NULL,
    `address` TEXT NOT NULL,
    `city` VARCHAR(100) NOT NULL,
    `district` VARCHAR(100) NOT NULL,
    `state` VARCHAR(100) DEFAULT 'Tamil Nadu',
    `membership_type` VARCHAR(50) NOT NULL DEFAULT 'Ordinary',
    `reason_for_joining` TEXT NULL,
    `status` ENUM('Pending Approval', 'Approved', 'Rejected') DEFAULT 'Pending Approval',
    `admin_notes` TEXT NULL,
    `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
    `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 9. Donations Table
CREATE TABLE IF NOT EXISTS `donations` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `donor_name` VARCHAR(150) NOT NULL,
    `email` VARCHAR(150) NOT NULL,
    `phone` VARCHAR(20) NOT NULL,
    `address` TEXT NULL,
    `pan_number` VARCHAR(10) NULL,
    `amount` DECIMAL(10,2) NOT NULL,
    `currency` VARCHAR(10) DEFAULT 'INR',
    `payment_gateway` VARCHAR(50) DEFAULT 'Razorpay',
    `transaction_id` VARCHAR(100) NOT NULL UNIQUE,
    `payment_status` ENUM('Completed', 'Pending', 'Failed') DEFAULT 'Completed',
    `campaign_id` INT NULL,
    `receipt_number` VARCHAR(100) NULL,
    `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 10. Campaigns Table
CREATE TABLE IF NOT EXISTS `campaigns` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `title` VARCHAR(200) NOT NULL,
    `slug` VARCHAR(220) NOT NULL UNIQUE,
    `description` TEXT NOT NULL,
    `target_amount` DECIMAL(12,2) DEFAULT 0.00,
    `raised_amount` DECIMAL(12,2) DEFAULT 0.00,
    `start_date` DATE NULL,
    `end_date` DATE NULL,
    `featured_image` VARCHAR(500) NULL,
    `status` ENUM('Active', 'Completed', 'Upcoming') DEFAULT 'Active',
    `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 11. Events Table
CREATE TABLE IF NOT EXISTS `events` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `title` VARCHAR(200) NOT NULL,
    `slug` VARCHAR(220) NOT NULL UNIQUE,
    `category` VARCHAR(100) NOT NULL,
    `event_date` DATETIME NOT NULL,
    `location` VARCHAR(200) NOT NULL,
    `district` VARCHAR(100) DEFAULT 'Tamil Nadu',
    `description` TEXT NOT NULL,
    `featured_image` VARCHAR(500) NULL,
    `max_participants` INT DEFAULT 100,
    `status` ENUM('Upcoming', 'Ongoing', 'Completed') DEFAULT 'Upcoming',
    `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 12. Event Registrations Table
CREATE TABLE IF NOT EXISTS `event_registrations` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `event_id` INT NOT NULL,
    `full_name` VARCHAR(150) NOT NULL,
    `email` VARCHAR(150) NOT NULL,
    `phone` VARCHAR(20) NOT NULL,
    `organization` VARCHAR(150) NULL,
    `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`event_id`) REFERENCES `events`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 13. Stories Table
CREATE TABLE IF NOT EXISTS `stories` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `title` VARCHAR(200) NOT NULL,
    `slug` VARCHAR(220) NOT NULL UNIQUE,
    `category` VARCHAR(100) NOT NULL,
    `author` VARCHAR(100) DEFAULT 'POZHIL Team',
    `published_date` DATE NOT NULL,
    `short_description` TEXT NOT NULL,
    `content` TEXT NOT NULL,
    `featured_image` VARCHAR(500) NULL,
    `is_published` TINYINT(1) DEFAULT 1,
    `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 14. Team Members Table
CREATE TABLE IF NOT EXISTS `team_members` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(150) NOT NULL,
    `role` VARCHAR(100) NOT NULL,
    `bio` TEXT NULL,
    `image_url` VARCHAR(500) NULL,
    `display_order` INT DEFAULT 0,
    `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 15. Partners Table
CREATE TABLE IF NOT EXISTS `partners` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(150) NOT NULL,
    `partner_type` VARCHAR(100) DEFAULT 'CSR Partner',
    `logo_url` VARCHAR(500) NULL,
    `website_url` VARCHAR(255) NULL,
    `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 16. Contact Messages Table
CREATE TABLE IF NOT EXISTS `contact_messages` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(150) NOT NULL,
    `email` VARCHAR(150) NOT NULL,
    `phone` VARCHAR(20) NULL,
    `subject` VARCHAR(200) NOT NULL,
    `message` TEXT NOT NULL,
    `status` ENUM('Unread', 'Read', 'Replied') DEFAULT 'Unread',
    `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 17. CSR / Partnership Enquiries Table
CREATE TABLE IF NOT EXISTS `csr_enquiries` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `organization_name` VARCHAR(200) NOT NULL,
    `contact_person` VARCHAR(150) NOT NULL,
    `email` VARCHAR(150) NOT NULL,
    `phone` VARCHAR(20) NOT NULL,
    `organization_type` VARCHAR(100) NOT NULL,
    `area_of_interest` VARCHAR(150) NOT NULL,
    `message` TEXT NOT NULL,
    `status` ENUM('New', 'In Discussion', 'Closed') DEFAULT 'New',
    `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 18. Newsletter Subscribers Table
CREATE TABLE IF NOT EXISTS `newsletter_subscribers` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `email` VARCHAR(150) NOT NULL UNIQUE,
    `subscribed_at` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Default Admin User (Password: admin123)
-- Hash generated via werkzeug.security.generate_password_hash('admin123')
INSERT INTO `admins` (`name`, `email`, `password_hash`, `role`)
VALUES ('POZHIL Administrator', 'admin@pozhil.org', 'scrypt:32768:8:1$vT0K9yB2xM$a8647d6e643501bc581b7e61e05d2ee7f8a9e9e1c0c2e9b897914436814c330f', 'Super Admin')
ON DUPLICATE KEY UPDATE `id`=`id`;
