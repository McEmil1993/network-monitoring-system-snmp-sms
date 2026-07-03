-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: mysql:3306
-- Generation Time: May 06, 2026 at 03:21 AM
-- Server version: 11.4.10-MariaDB-ubu2404
-- PHP Version: 8.3.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `network_monitoring`
--

-- --------------------------------------------------------

--
-- Table structure for table `alerts`
--

CREATE TABLE `alerts` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `device_id` int(10) UNSIGNED NOT NULL,
  `rule_key` varchar(100) NOT NULL,
  `severity` enum('info','warning','critical') NOT NULL DEFAULT 'warning',
  `title` varchar(200) NOT NULL,
  `message` text NOT NULL,
  `status` enum('open','acknowledged','resolved') NOT NULL DEFAULT 'open',
  `triggered_at` datetime NOT NULL,
  `acknowledged_at` datetime DEFAULT NULL,
  `acknowledged_by_user_id` int(10) UNSIGNED DEFAULT NULL,
  `resolved_at` datetime DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `deleted_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `alerts`
--

INSERT INTO `alerts` (`id`, `device_id`, `rule_key`, `severity`, `title`, `message`, `status`, `triggered_at`, `resolved_at`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 1, 'high_traffic', 'warning', 'Docker SNMP Device 1 traffic threshold exceeded', 'Traffic peaked at 1163518.66 bps and crossed the 1000000.00 bps threshold.', 'resolved', '2026-05-04 13:18:31', '2026-05-04 13:19:01', '2026-05-04 13:18:36', '2026-05-04 13:19:01', NULL),
(2, 1, 'high_traffic', 'warning', 'Docker SNMP Device 1 traffic threshold exceeded', 'Traffic peaked at 1111406.66 bps and crossed the 1000000.00 bps threshold.', 'resolved', '2026-05-04 13:24:01', '2026-05-04 13:25:04', '2026-05-04 13:24:05', '2026-05-04 13:25:04', NULL),
(3, 1, 'high_traffic', 'warning', 'Docker SNMP Device 1 traffic threshold exceeded', 'Traffic peaked at 1123822.03 bps and crossed the 1000000.00 bps threshold.', 'resolved', '2026-05-04 13:29:01', '2026-05-04 13:35:35', '2026-05-04 13:29:04', '2026-05-04 13:35:35', NULL),
(4, 1, 'high_traffic', 'warning', 'Docker SNMP Device 1 traffic threshold exceeded', 'Traffic peaked at 1163424.82 bps and crossed the 1000000.00 bps threshold.', 'resolved', '2026-05-04 13:36:01', '2026-05-04 13:38:04', '2026-05-04 13:36:04', '2026-05-04 13:38:04', NULL),
(5, 1, 'high_traffic', 'warning', 'Docker SNMP Device 1 traffic threshold exceeded', 'Traffic peaked at 1317089.17 bps and crossed the 1000000.00 bps threshold.', 'resolved', '2026-05-04 13:41:01', '2026-05-04 13:50:04', '2026-05-04 13:41:04', '2026-05-04 13:50:04', NULL),
(6, 1, 'high_traffic', 'warning', 'Docker SNMP Device 1 traffic threshold exceeded', 'Traffic peaked at 1311063.21 bps and crossed the 1000000.00 bps threshold.', 'resolved', '2026-05-04 13:50:30', '2026-05-04 13:53:34', '2026-05-04 13:50:33', '2026-05-04 13:53:34', NULL),
(7, 6, 'device_offline', 'critical', 'My Laptop WiFi is offline', 'No SNMP response received before timeout', 'resolved', '2026-05-04 13:50:34', '2026-05-04 14:44:17', '2026-05-04 13:50:38', '2026-05-04 14:44:17', NULL),
(8, 1, 'high_traffic', 'warning', 'Docker SNMP Device 1 traffic threshold exceeded', 'Traffic peaked at 1143405.23 bps and crossed the 1000000.00 bps threshold.', 'resolved', '2026-05-04 13:56:00', '2026-05-04 13:56:36', '2026-05-04 13:56:04', '2026-05-04 13:56:36', NULL),
(9, 1, 'high_traffic', 'warning', 'Docker SNMP Device 1 traffic threshold exceeded', 'Traffic peaked at 1141175.91 bps and crossed the 1000000.00 bps threshold.', 'resolved', '2026-05-04 14:01:00', '2026-05-04 14:02:06', '2026-05-04 14:01:04', '2026-05-04 14:02:06', NULL),
(10, 1, 'high_traffic', 'warning', 'Docker SNMP Device 1 traffic threshold exceeded', 'Traffic peaked at 1059551.03 bps and crossed the 1000000.00 bps threshold.', 'resolved', '2026-05-04 14:07:30', '2026-05-04 14:08:05', '2026-05-04 14:07:37', '2026-05-04 14:08:05', NULL),
(11, 1, 'high_traffic', 'warning', 'Docker SNMP Device 1 traffic threshold exceeded', 'Traffic peaked at 1059356.96 bps and crossed the 1000000.00 bps threshold.', 'resolved', '2026-05-04 14:12:30', '2026-05-04 14:13:05', '2026-05-04 14:12:34', '2026-05-04 14:13:05', NULL),
(12, 1, 'high_traffic', 'warning', 'Docker SNMP Device 1 traffic threshold exceeded', 'Traffic peaked at 1131274.46 bps and crossed the 1000000.00 bps threshold.', 'resolved', '2026-05-04 14:17:30', '2026-05-04 14:18:05', '2026-05-04 14:17:37', '2026-05-04 14:18:05', NULL),
(13, 1, 'high_traffic', 'warning', 'Docker SNMP Device 1 traffic threshold exceeded', 'Traffic peaked at 1118539.39 bps and crossed the 1000000.00 bps threshold.', 'resolved', '2026-05-04 14:39:00', '2026-05-04 14:40:36', '2026-05-04 14:39:06', '2026-05-04 14:40:36', NULL),
(14, 1, 'high_traffic', 'warning', 'Docker SNMP Device 1 traffic threshold exceeded', 'Traffic peaked at 1274512.06 bps and crossed the 1000000.00 bps threshold.', 'resolved', '2026-05-04 14:44:00', '2026-05-04 14:44:44', '2026-05-04 14:44:04', '2026-05-04 14:44:44', NULL),
(15, 6, 'device_offline', 'critical', 'My Laptop WiFi is offline', 'No SNMP response received before timeout', 'resolved', '2026-05-04 14:44:34', '2026-05-04 14:45:01', '2026-05-04 14:44:38', '2026-05-04 14:45:01', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `alert_rules`
--

CREATE TABLE `alert_rules` (
  `id` int(10) UNSIGNED NOT NULL,
  `rule_key` varchar(100) NOT NULL,
  `name` varchar(150) NOT NULL,
  `severity` enum('info','warning','critical') NOT NULL DEFAULT 'warning',
  `threshold_value` bigint(20) DEFAULT NULL,
  `cooldown_seconds` int(11) NOT NULL DEFAULT 300,
  `is_enabled` tinyint(1) NOT NULL DEFAULT 1,
  `description` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `deleted_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `alert_rules`
--

INSERT INTO `alert_rules` (`id`, `rule_key`, `name`, `severity`, `threshold_value`, `cooldown_seconds`, `is_enabled`, `description`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 'device_offline', 'Device Offline', 'critical', NULL, 300, 1, 'Triggers when a device does not respond to SNMP polling.', '2026-05-04 05:16:43', '2026-05-04 05:16:43', NULL),
(2, 'high_traffic', 'High Traffic', 'warning', 1000000, 300, 1, 'Triggers when inbound or outbound traffic reaches 1,000,000 bps.', '2026-05-04 05:16:43', '2026-05-04 05:16:43', NULL),
(3, 'high_cpu', 'High CPU Usage', 'warning', 85, 300, 1, 'Triggers when CPU usage reaches 85 percent.', '2026-05-04 05:16:43', '2026-05-04 05:16:43', NULL),
(4, 'high_memory', 'High Memory Usage', 'warning', 85, 300, 1, 'Triggers when memory usage reaches 85 percent.', '2026-05-04 05:16:43', '2026-05-04 05:16:43', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `devices`
--

CREATE TABLE `devices` (
  `id` int(10) UNSIGNED NOT NULL,
  `name` varchar(150) NOT NULL,
  `ip_address` varchar(100) NOT NULL,
  `port` int(11) NOT NULL DEFAULT 161,
  `snmp_version` varchar(10) NOT NULL DEFAULT '2c',
  `community` varchar(100) NOT NULL DEFAULT 'public',
  `profile` varchar(50) NOT NULL DEFAULT 'docker_snmp',
  `device_type` varchar(50) NOT NULL DEFAULT 'router',
  `vendor` varchar(100) DEFAULT NULL,
  `preferred_interface` varchar(150) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `last_status` enum('online','offline','unknown') NOT NULL DEFAULT 'unknown',
  `last_polled_at` datetime DEFAULT NULL,
  `last_error` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `deleted_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `devices`
--

INSERT INTO `devices` (`id`, `name`, `ip_address`, `port`, `snmp_version`, `community`, `profile`, `device_type`, `vendor`, `preferred_interface`, `is_active`, `last_status`, `last_polled_at`, `last_error`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 'Docker SNMP Device 1', 'snmp_device_1', 161, '2c', 'public', 'docker_snmp', 'router', 'net-snmp', 'eth0', 1, 'online', '2026-05-04 14:46:00', NULL, '2026-05-04 05:16:43', '2026-05-04 14:46:04', NULL),
(2, 'Local Test Device 1611', '127.0.0.1', 1611, '2c', 'public', 'docker_snmp', 'router', 'net-snmp', 'eth0', 0, 'unknown', NULL, NULL, '2026-05-04 05:16:43', '2026-05-04 14:22:30', NULL),
(3, 'Local Test Device 1612', '127.0.0.1', 1612, '2c', 'public', 'docker_snmp', 'router', 'net-snmp', 'eth0', 0, 'unknown', NULL, NULL, '2026-05-04 05:16:43', '2026-05-04 14:22:30', NULL),
(4, 'Local Test Device 1613', '127.0.0.1', 1613, '2c', 'public', 'docker_snmp', 'router', 'net-snmp', 'eth0', 0, 'unknown', NULL, NULL, '2026-05-04 05:16:43', '2026-05-04 14:22:30', NULL),
(5, 'MikroTik Router', '192.168.88.1', 161, '2c', 'public', 'mikrotik', 'router', 'MikroTik', 'ether1', 0, 'unknown', NULL, NULL, '2026-05-04 05:16:43', '2026-05-04 14:22:30', NULL),
(6, 'My Laptop WiFi', '192.168.254.104', 161, '2c', 'public', 'generic_router', 'wireless', 'Generic', 'Wi-Fi', 1, 'offline', '2026-05-04 14:46:04', 'No SNMP response received before timeout', '2026-05-04 13:50:01', '2026-05-04 14:46:09', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `device_metrics`
--

CREATE TABLE `device_metrics` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `device_id` int(10) UNSIGNED NOT NULL,
  `recorded_at` datetime NOT NULL,
  `system_name` varchar(150) DEFAULT NULL,
  `uptime_seconds` bigint(20) UNSIGNED DEFAULT NULL,
  `cpu_usage_percent` double DEFAULT NULL,
  `memory_usage_percent` double DEFAULT NULL,
  `traffic_in_bps` double DEFAULT NULL,
  `traffic_out_bps` double DEFAULT NULL,
  `status` enum('online','offline') NOT NULL,
  `error_message` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `deleted_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `device_metrics`
--

INSERT INTO `device_metrics` (`id`, `device_id`, `recorded_at`, `system_name`, `uptime_seconds`, `traffic_in_bps`, `traffic_out_bps`, `status`, `error_message`, `created_at`, `deleted_at`) VALUES
(1, 1, '2026-05-04 13:18:01', 'snmp_device_1', 28874, 897129.2, 972085.33, 'online', NULL, '2026-05-04 13:18:04', NULL),
(2, 1, '2026-05-04 13:18:31', 'snmp_device_1', 28905, 1025299.3, 1163518.66, 'online', NULL, '2026-05-04 13:18:36', NULL),
(3, 1, '2026-05-04 13:19:01', 'snmp_device_1', 28933, 1043997, 1078710.65, 'online', NULL, '2026-05-04 13:19:04', NULL),
(4, 1, '2026-05-04 13:19:31', 'snmp_device_1', 28964, 1142430.09, 1237739.43, 'online', NULL, '2026-05-04 13:19:35', NULL),
(5, 1, '2026-05-04 13:20:01', 'snmp_device_1', 28994, 808683.36, 876189.86, 'online', NULL, '2026-05-04 13:20:05', NULL),
(6, 1, '2026-05-04 13:20:31', 'snmp_device_1', 29023, 994503.97, 1077616.83, 'online', NULL, '2026-05-04 13:20:34', NULL),
(7, 1, '2026-05-04 13:21:01', 'snmp_device_1', 29053, 1125170, 1219195.6, 'online', NULL, '2026-05-04 13:21:04', NULL),
(8, 1, '2026-05-04 13:21:31', 'snmp_device_1', 29083, 939734.74, 1018221.03, 'online', NULL, '2026-05-04 13:21:34', NULL),
(9, 1, '2026-05-04 13:22:01', 'snmp_device_1', 29114, 1034378.2, 1120764.05, 'online', NULL, '2026-05-04 13:22:04', NULL),
(10, 1, '2026-05-04 13:22:31', 'snmp_device_1', 29143, 1032726.88, 1118903.6, 'online', NULL, '2026-05-04 13:22:34', NULL),
(11, 1, '2026-05-04 13:23:31', 'snmp_device_1', 29204, 906291.04, 981979.86, 'online', NULL, '2026-05-04 13:23:35', NULL),
(12, 1, '2026-05-04 13:24:01', 'snmp_device_1', 29234, 1025740.59, 1111406.66, 'online', NULL, '2026-05-04 13:24:05', NULL),
(13, 1, '2026-05-04 13:24:31', 'snmp_device_1', 29264, 979160.78, 1114231.72, 'online', NULL, '2026-05-04 13:24:36', NULL),
(14, 1, '2026-05-04 13:25:01', 'snmp_device_1', 29293, 691561.7, 696013.64, 'online', NULL, '2026-05-04 13:25:04', NULL),
(15, 1, '2026-05-04 13:25:31', 'snmp_device_1', 29326, 867514.31, 1017685.46, 'online', NULL, '2026-05-04 13:25:36', NULL),
(16, 1, '2026-05-04 13:26:01', 'snmp_device_1', 29353, 1020735.76, 1028346.5, 'online', NULL, '2026-05-04 13:26:04', NULL),
(17, 1, '2026-05-04 13:26:31', 'snmp_device_1', 29383, 1091441.77, 1182537.1, 'online', NULL, '2026-05-04 13:26:34', NULL),
(18, 1, '2026-05-04 13:27:01', 'snmp_device_1', 29413, 1031256.83, 1117423.91, 'online', NULL, '2026-05-04 13:27:04', NULL),
(19, 1, '2026-05-04 13:27:31', 'snmp_device_1', 29443, 1072394.31, 1162019.37, 'online', NULL, '2026-05-04 13:27:35', NULL),
(20, 1, '2026-05-04 13:28:31', 'snmp_device_1', 29504, 1005875.53, 1089821.71, 'online', NULL, '2026-05-04 13:28:34', NULL),
(21, 1, '2026-05-04 13:29:01', 'snmp_device_1', 29533, 1037220.01, 1123822.03, 'online', NULL, '2026-05-04 13:29:03', NULL),
(22, 1, '2026-05-04 13:29:31', 'snmp_device_1', 29564, 1435259.74, 1555211.66, 'online', NULL, '2026-05-04 13:29:34', NULL),
(23, 1, '2026-05-04 13:30:01', 'snmp_device_1', 29594, 1682447.15, 1823018.53, 'online', NULL, '2026-05-04 13:30:04', NULL),
(24, 1, '2026-05-04 13:30:31', 'snmp_device_1', 29623, 1365328.74, 1479227.55, 'online', NULL, '2026-05-04 13:30:33', NULL),
(25, 1, '2026-05-04 13:31:01', 'snmp_device_1', 29653, 1237959.44, 1341342.49, 'online', NULL, '2026-05-04 13:31:04', NULL),
(26, 1, '2026-05-04 13:31:31', 'snmp_device_1', 29683, 1010080.36, 1094560.1, 'online', NULL, '2026-05-04 13:31:33', NULL),
(27, 1, '2026-05-04 13:32:01', 'snmp_device_1', 29713, 1252859.52, 1357426.47, 'online', NULL, '2026-05-04 13:32:03', NULL),
(28, 1, '2026-05-04 13:32:31', 'snmp_device_1', 29744, 1067161.25, 1156297.78, 'online', NULL, '2026-05-04 13:32:34', NULL),
(29, 1, '2026-05-04 13:33:01', 'snmp_device_1', 29773, 1009864.29, 1094187.04, 'online', NULL, '2026-05-04 13:33:03', NULL),
(30, 1, '2026-05-04 13:33:31', 'snmp_device_1', 29804, 1011484.09, 1095966.15, 'online', NULL, '2026-05-04 13:33:35', NULL),
(31, 1, '2026-05-04 13:34:01', 'snmp_device_1', 29833, 1014857.22, 1099614.32, 'online', NULL, '2026-05-04 13:34:04', NULL),
(32, 1, '2026-05-04 13:35:01', 'snmp_device_1', 29894, 1051716.68, 1163260.56, 'online', NULL, '2026-05-04 13:35:06', NULL),
(33, 1, '2026-05-04 13:35:31', 'snmp_device_1', 29924, 947782.57, 979449.28, 'online', NULL, '2026-05-04 13:35:35', NULL),
(34, 1, '2026-05-04 13:36:01', 'snmp_device_1', 29953, 1073745.87, 1163424.82, 'online', NULL, '2026-05-04 13:36:04', NULL),
(35, 1, '2026-05-04 13:36:31', 'snmp_device_1', 29983, 1124310.31, 1218299.68, 'online', NULL, '2026-05-04 13:36:34', NULL),
(36, 1, '2026-05-04 13:37:01', 'snmp_device_1', 30013, 1075991.42, 1165842.76, 'online', NULL, '2026-05-04 13:37:04', NULL),
(37, 1, '2026-05-04 13:37:31', 'snmp_device_1', 30044, 974165.56, 1101151.47, 'online', NULL, '2026-05-04 13:37:36', NULL),
(38, 1, '2026-05-04 13:38:01', 'snmp_device_1', 30073, 928253.31, 960092.78, 'online', NULL, '2026-05-04 13:38:03', NULL),
(39, 1, '2026-05-04 13:38:31', 'snmp_device_1', 30104, 1107179.89, 1199643.95, 'online', NULL, '2026-05-04 13:38:34', NULL),
(40, 1, '2026-05-04 13:39:01', 'snmp_device_1', 30133, 1148656.77, 1244586.6, 'online', NULL, '2026-05-04 13:39:04', NULL),
(41, 1, '2026-05-04 13:39:31', 'snmp_device_1', 30163, 1065076.02, 1153988.08, 'online', NULL, '2026-05-04 13:39:34', NULL),
(42, 1, '2026-05-04 13:40:01', 'snmp_device_1', 30195, 1030838.76, 1116967.46, 'online', NULL, '2026-05-04 13:40:07', NULL),
(43, 1, '2026-05-04 13:40:31', 'snmp_device_1', 30223, 1045070.09, 1132413.32, 'online', NULL, '2026-05-04 13:40:34', NULL),
(44, 1, '2026-05-04 13:41:01', 'snmp_device_1', 30253, 1215567.5, 1317089.17, 'online', NULL, '2026-05-04 13:41:04', NULL),
(45, 1, '2026-05-04 13:41:31', 'snmp_device_1', 30283, 1128260.21, 1222358.52, 'online', NULL, '2026-05-04 13:41:33', NULL),
(46, 1, '2026-05-04 13:42:01', 'snmp_device_1', 30313, 1093653.7, 1185111.02, 'online', NULL, '2026-05-04 13:42:04', NULL),
(47, 1, '2026-05-04 13:42:31', 'snmp_device_1', 30343, 961154.84, 1041296.46, 'online', NULL, '2026-05-04 13:42:34', NULL),
(48, 1, '2026-05-04 13:43:01', 'snmp_device_1', 30373, 1190491.64, 1289913.6, 'online', NULL, '2026-05-04 13:43:04', NULL),
(49, 1, '2026-05-04 13:43:31', 'snmp_device_1', 30403, 1207215.95, 1308034.31, 'online', NULL, '2026-05-04 13:43:33', NULL),
(50, 1, '2026-05-04 13:44:01', 'snmp_device_1', 30435, 1111496.59, 1204378.2, 'online', NULL, '2026-05-04 13:44:06', NULL),
(51, 1, '2026-05-04 13:44:31', 'snmp_device_1', 30463, 1104605.64, 1196801.48, 'online', NULL, '2026-05-04 13:44:34', NULL),
(52, 1, '2026-05-04 13:45:01', 'snmp_device_1', 30493, 1225021.44, 1327443.73, 'online', NULL, '2026-05-04 13:45:04', NULL),
(53, 1, '2026-05-04 13:45:30', 'snmp_device_1', 30524, 1083491.99, 1230295.98, 'online', NULL, '2026-05-04 13:45:36', NULL),
(54, 1, '2026-05-04 13:46:00', 'snmp_device_1', 30553, 1139725.36, 1178565.58, 'online', NULL, '2026-05-04 13:46:04', NULL),
(55, 1, '2026-05-04 13:46:31', 'snmp_device_1', 30583, 1179536.82, 1277993.13, 'online', NULL, '2026-05-04 13:46:34', NULL),
(56, 1, '2026-05-04 13:47:01', 'snmp_device_1', 30615, 1090085.14, 1181256.05, 'online', NULL, '2026-05-04 13:47:05', NULL),
(57, 1, '2026-05-04 13:47:30', 'snmp_device_1', 30643, 1158760.66, 1255518.67, 'online', NULL, '2026-05-04 13:47:35', NULL),
(58, 1, '2026-05-04 13:48:00', 'snmp_device_1', 30673, 1184075.24, 1282862.43, 'online', NULL, '2026-05-04 13:48:03', NULL),
(59, 1, '2026-05-04 13:48:30', 'snmp_device_1', 30703, 1285165.05, 1392472.77, 'online', NULL, '2026-05-04 13:48:33', NULL),
(60, 1, '2026-05-04 13:49:00', 'snmp_device_1', 30733, 1228024.92, 1330641.05, 'online', NULL, '2026-05-04 13:49:03', NULL),
(61, 1, '2026-05-04 13:49:31', 'snmp_device_1', 30765, 1116412.6, 1291678.77, 'online', NULL, '2026-05-04 13:49:36', NULL),
(62, 1, '2026-05-04 13:50:00', 'snmp_device_1', 30793, 974891.03, 972973.55, 'online', NULL, '2026-05-04 13:50:04', NULL),
(63, 1, '2026-05-04 13:50:30', 'snmp_device_1', 30823, 1209992, 1311063.21, 'online', NULL, '2026-05-04 13:50:33', NULL),
(64, 6, '2026-05-04 13:50:34', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 13:50:38', NULL),
(65, 1, '2026-05-04 13:51:00', 'snmp_device_1', 30853, 1084559.56, 1175111.08, 'online', NULL, '2026-05-04 13:51:04', NULL),
(66, 6, '2026-05-04 13:51:04', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 13:51:09', NULL),
(67, 1, '2026-05-04 13:51:30', 'snmp_device_1', 30883, 1103251.06, 1195445.77, 'online', NULL, '2026-05-04 13:51:34', NULL),
(68, 6, '2026-05-04 13:51:34', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 13:51:38', NULL),
(69, 1, '2026-05-04 13:52:00', 'snmp_device_1', 30913, 1082662.04, 1173016.84, 'online', NULL, '2026-05-04 13:52:03', NULL),
(70, 6, '2026-05-04 13:52:03', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 13:52:08', NULL),
(71, 1, '2026-05-04 13:52:30', 'snmp_device_1', 30943, 995269.45, 1078388.87, 'online', NULL, '2026-05-04 13:52:34', NULL),
(72, 6, '2026-05-04 13:52:34', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 13:52:38', NULL),
(73, 1, '2026-05-04 13:53:00', 'snmp_device_1', 30975, 1160848.19, 1257883.39, 'online', NULL, '2026-05-04 13:53:07', NULL),
(74, 6, '2026-05-04 13:53:07', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 13:53:11', NULL),
(75, 1, '2026-05-04 13:53:30', 'snmp_device_1', 31003, 885655.6, 959524.02, 'online', NULL, '2026-05-04 13:53:34', NULL),
(76, 6, '2026-05-04 13:53:34', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 13:53:38', NULL),
(77, 1, '2026-05-04 13:54:00', 'snmp_device_1', 31033, 1214690.67, 1316166.35, 'online', NULL, '2026-05-04 13:54:03', NULL),
(78, 6, '2026-05-04 13:54:03', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 13:54:09', NULL),
(79, 1, '2026-05-04 13:54:30', 'snmp_device_1', 31064, 888618.06, 962880.62, 'online', NULL, '2026-05-04 13:54:35', NULL),
(80, 6, '2026-05-04 13:54:35', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 13:54:41', NULL),
(81, 1, '2026-05-04 13:55:00', 'snmp_device_1', 31093, 1078725.03, 1168853.05, 'online', NULL, '2026-05-04 13:55:03', NULL),
(82, 6, '2026-05-04 13:55:03', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 13:55:08', NULL),
(83, 1, '2026-05-04 13:55:30', 'snmp_device_1', 31123, 910836.28, 986778.63, 'online', NULL, '2026-05-04 13:55:34', NULL),
(84, 6, '2026-05-04 13:55:34', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 13:55:38', NULL),
(85, 1, '2026-05-04 13:56:00', 'snmp_device_1', 31154, 1055221.34, 1143405.23, 'online', NULL, '2026-05-04 13:56:04', NULL),
(86, 6, '2026-05-04 13:56:04', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 13:56:09', NULL),
(87, 1, '2026-05-04 13:56:30', 'snmp_device_1', 31186, 860851.57, 998515.5, 'online', NULL, '2026-05-04 13:56:36', NULL),
(88, 6, '2026-05-04 13:56:36', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 13:56:41', NULL),
(89, 1, '2026-05-04 13:57:00', 'snmp_device_1', 31214, 1102323.23, 1128617.46, 'online', NULL, '2026-05-04 13:57:04', NULL),
(90, 6, '2026-05-04 13:57:04', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 13:57:09', NULL),
(91, 1, '2026-05-04 13:57:30', 'snmp_device_1', 31243, 918168.47, 1045292.71, 'online', NULL, '2026-05-04 13:57:36', NULL),
(92, 6, '2026-05-04 13:57:36', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 13:57:41', NULL),
(93, 1, '2026-05-04 13:58:00', 'snmp_device_1', 31275, 1012275.71, 1138216.81, 'online', NULL, '2026-05-04 13:58:06', NULL),
(94, 6, '2026-05-04 13:58:06', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 13:58:10', NULL),
(95, 1, '2026-05-04 13:58:30', 'snmp_device_1', 31303, 905838.63, 889507.16, 'online', NULL, '2026-05-04 13:58:34', NULL),
(96, 6, '2026-05-04 13:58:34', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 13:58:38', NULL),
(97, 1, '2026-05-04 13:59:00', 'snmp_device_1', 31333, 910846.75, 986969.72, 'online', NULL, '2026-05-04 13:59:04', NULL),
(98, 6, '2026-05-04 13:59:04', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 13:59:08', NULL),
(99, 1, '2026-05-04 13:59:30', 'snmp_device_1', 31363, 1057552.71, 1145815.05, 'online', NULL, '2026-05-04 13:59:34', NULL),
(100, 6, '2026-05-04 13:59:34', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 13:59:38', NULL),
(101, 1, '2026-05-04 14:00:00', 'snmp_device_1', 31396, 842565.74, 913053.99, 'online', NULL, '2026-05-04 14:00:07', NULL),
(102, 6, '2026-05-04 14:00:07', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:00:12', NULL),
(103, 1, '2026-05-04 14:00:30', 'snmp_device_1', 31423, 924284.23, 1001407.12, 'online', NULL, '2026-05-04 14:00:33', NULL),
(104, 6, '2026-05-04 14:00:33', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:00:38', NULL),
(105, 1, '2026-05-04 14:01:00', 'snmp_device_1', 31454, 1053190.59, 1141175.91, 'online', NULL, '2026-05-04 14:01:04', NULL),
(106, 6, '2026-05-04 14:01:04', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:01:09', NULL),
(107, 1, '2026-05-04 14:01:30', 'snmp_device_1', 31483, 1027455.44, 1113175.93, 'online', NULL, '2026-05-04 14:01:34', NULL),
(108, 6, '2026-05-04 14:01:34', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:01:39', NULL),
(109, 1, '2026-05-04 14:02:00', 'snmp_device_1', 31515, 848367.52, 919339.81, 'online', NULL, '2026-05-04 14:02:06', NULL),
(110, 6, '2026-05-04 14:02:06', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:02:11', NULL),
(111, 1, '2026-05-04 14:02:30', 'snmp_device_1', 31545, 737180.63, 798675.08, 'online', NULL, '2026-05-04 14:02:38', NULL),
(112, 6, '2026-05-04 14:02:38', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:02:43', NULL),
(113, 1, '2026-05-04 14:03:00', 'snmp_device_1', 31574, 670001.74, 725896.28, 'online', NULL, '2026-05-04 14:03:06', NULL),
(114, 6, '2026-05-04 14:03:06', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:03:11', NULL),
(115, 1, '2026-05-04 14:03:30', 'snmp_device_1', 31605, 687817.92, 806543.4, 'online', NULL, '2026-05-04 14:03:36', NULL),
(116, 6, '2026-05-04 14:03:36', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:03:41', NULL),
(117, 1, '2026-05-04 14:04:00', 'snmp_device_1', 31634, 803114.28, 808956.41, 'online', NULL, '2026-05-04 14:04:05', NULL),
(118, 6, '2026-05-04 14:04:05', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:04:10', NULL),
(119, 1, '2026-05-04 14:04:30', 'snmp_device_1', 31666, 647644.37, 701669.55, 'online', NULL, '2026-05-04 14:04:38', NULL),
(120, 6, '2026-05-04 14:04:38', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:04:44', NULL),
(121, 1, '2026-05-04 14:05:00', 'snmp_device_1', 31694, 630785.53, 683527.91, 'online', NULL, '2026-05-04 14:05:05', NULL),
(122, 6, '2026-05-04 14:05:05', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:05:10', NULL),
(123, 1, '2026-05-04 14:05:30', 'snmp_device_1', 31725, 696530.58, 828257.96, 'online', NULL, '2026-05-04 14:05:36', NULL),
(124, 6, '2026-05-04 14:05:36', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:05:41', NULL),
(125, 1, '2026-05-04 14:06:00', 'snmp_device_1', 31755, 784319.96, 849028.96, 'online', NULL, '2026-05-04 14:06:06', NULL),
(126, 6, '2026-05-04 14:06:06', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:06:11', NULL),
(127, 1, '2026-05-04 14:06:30', 'snmp_device_1', 31784, 755444.47, 745812.12, 'online', NULL, '2026-05-04 14:06:36', NULL),
(128, 6, '2026-05-04 14:06:36', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:06:41', NULL),
(129, 1, '2026-05-04 14:07:00', 'snmp_device_1', 31814, 905630.05, 981148.28, 'online', NULL, '2026-05-04 14:07:05', NULL),
(130, 6, '2026-05-04 14:07:05', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:07:10', NULL),
(131, 1, '2026-05-04 14:07:30', 'snmp_device_1', 31844, 932147.05, 1059551.03, 'online', NULL, '2026-05-04 14:07:37', NULL),
(132, 6, '2026-05-04 14:07:37', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:07:43', NULL),
(133, 1, '2026-05-04 14:08:00', 'snmp_device_1', 31874, 775573.31, 790802.07, 'online', NULL, '2026-05-04 14:08:05', NULL),
(134, 6, '2026-05-04 14:08:05', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:08:10', NULL),
(135, 1, '2026-05-04 14:08:30', 'snmp_device_1', 31904, 912366.08, 988542.38, 'online', NULL, '2026-05-04 14:08:34', NULL),
(136, 6, '2026-05-04 14:08:35', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:08:39', NULL),
(137, 1, '2026-05-04 14:09:00', 'snmp_device_1', 31934, 904120.52, 979569.74, 'online', NULL, '2026-05-04 14:09:05', NULL),
(138, 6, '2026-05-04 14:09:05', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:09:09', NULL),
(139, 1, '2026-05-04 14:09:31', 'snmp_device_1', 31965, 847368.87, 994673.58, 'online', NULL, '2026-05-04 14:09:36', NULL),
(140, 6, '2026-05-04 14:09:36', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:09:41', NULL),
(141, 1, '2026-05-04 14:10:00', 'snmp_device_1', 31994, 748891.9, 732648.35, 'online', NULL, '2026-05-04 14:10:05', NULL),
(142, 6, '2026-05-04 14:10:05', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:10:10', NULL),
(143, 1, '2026-05-04 14:10:30', 'snmp_device_1', 32024, 892653.53, 967202.98, 'online', NULL, '2026-05-04 14:10:35', NULL),
(144, 6, '2026-05-04 14:10:35', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:10:40', NULL),
(145, 1, '2026-05-04 14:11:00', 'snmp_device_1', 32055, 865696.67, 1008238.21, 'online', NULL, '2026-05-04 14:11:06', NULL),
(146, 6, '2026-05-04 14:11:06', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:11:11', NULL),
(147, 1, '2026-05-04 14:11:30', 'snmp_device_1', 32084, 747009.21, 739184.85, 'online', NULL, '2026-05-04 14:11:34', NULL),
(148, 6, '2026-05-04 14:11:34', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:11:39', NULL),
(149, 1, '2026-05-04 14:12:00', 'snmp_device_1', 32114, 1000169.67, 1083762.35, 'online', NULL, '2026-05-04 14:12:04', NULL),
(150, 6, '2026-05-04 14:12:04', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:12:09', NULL),
(151, 1, '2026-05-04 14:12:30', 'snmp_device_1', 32144, 977819.05, 1059356.96, 'online', NULL, '2026-05-04 14:12:34', NULL),
(152, 6, '2026-05-04 14:12:35', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:12:39', NULL),
(153, 1, '2026-05-04 14:13:00', 'snmp_device_1', 32174, 913570.62, 989899.68, 'online', NULL, '2026-05-04 14:13:05', NULL),
(154, 6, '2026-05-04 14:13:05', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:13:10', NULL),
(155, 1, '2026-05-04 14:13:30', 'snmp_device_1', 32204, 948041.86, 1027239.32, 'online', NULL, '2026-05-04 14:13:34', NULL),
(156, 6, '2026-05-04 14:13:34', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:13:39', NULL),
(157, 1, '2026-05-04 14:14:00', 'snmp_device_1', 32234, 1031699.78, 1117847.36, 'online', NULL, '2026-05-04 14:14:04', NULL),
(158, 6, '2026-05-04 14:14:04', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:14:09', NULL),
(159, 1, '2026-05-04 14:14:30', 'snmp_device_1', 32264, 1014461.94, 1099188.61, 'online', NULL, '2026-05-04 14:14:34', NULL),
(160, 6, '2026-05-04 14:14:34', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:14:39', NULL),
(161, 1, '2026-05-04 14:15:00', 'snmp_device_1', 32294, 1018743.59, 1103773.27, 'online', NULL, '2026-05-04 14:15:04', NULL),
(162, 6, '2026-05-04 14:15:04', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:15:09', NULL),
(163, 1, '2026-05-04 14:15:30', 'snmp_device_1', 32324, 974842.45, 1056314.17, 'online', NULL, '2026-05-04 14:15:35', NULL),
(164, 6, '2026-05-04 14:15:35', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:15:40', NULL),
(165, 1, '2026-05-04 14:16:00', 'snmp_device_1', 32354, 971374.69, 1052444.04, 'online', NULL, '2026-05-04 14:16:04', NULL),
(166, 6, '2026-05-04 14:16:04', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:16:09', NULL),
(167, 1, '2026-05-04 14:16:30', 'snmp_device_1', 32385, 909467.84, 1046583.12, 'online', NULL, '2026-05-04 14:16:36', NULL),
(168, 6, '2026-05-04 14:16:37', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:16:41', NULL),
(169, 1, '2026-05-04 14:17:00', 'snmp_device_1', 32414, 877119.03, 889191.07, 'online', NULL, '2026-05-04 14:17:04', NULL),
(170, 6, '2026-05-04 14:17:04', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:17:09', NULL),
(171, 1, '2026-05-04 14:17:30', 'snmp_device_1', 32444, 1005374.16, 1131274.46, 'online', NULL, '2026-05-04 14:17:37', NULL),
(172, 6, '2026-05-04 14:17:37', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:17:42', NULL),
(173, 1, '2026-05-04 14:18:00', 'snmp_device_1', 32474, 950277.24, 987816.45, 'online', NULL, '2026-05-04 14:18:05', NULL),
(174, 6, '2026-05-04 14:18:05', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:18:10', NULL),
(175, 1, '2026-05-04 14:18:30', 'snmp_device_1', 32505, 804780.33, 927114.46, 'online', NULL, '2026-05-04 14:18:37', NULL),
(176, 6, '2026-05-04 14:18:37', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:18:42', NULL),
(177, 1, '2026-05-04 14:19:00', 'snmp_device_1', 32534, 867307.72, 884469.37, 'online', NULL, '2026-05-04 14:19:05', NULL),
(178, 6, '2026-05-04 14:19:05', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:19:10', NULL),
(179, 1, '2026-05-04 14:19:30', 'snmp_device_1', 32564, 956331.72, 1036196.35, 'online', NULL, '2026-05-04 14:19:35', NULL),
(180, 6, '2026-05-04 14:19:35', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:19:39', NULL),
(181, 1, '2026-05-04 14:20:00', 'snmp_device_1', 32594, 841966.51, 912278.97, 'online', NULL, '2026-05-04 14:20:05', NULL),
(182, 6, '2026-05-04 14:20:05', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:20:10', NULL),
(183, 1, '2026-05-04 14:20:30', 'snmp_device_1', 32625, 820160.33, 888656.99, 'online', NULL, '2026-05-04 14:20:37', NULL),
(184, 6, '2026-05-04 14:20:38', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:20:43', NULL),
(185, 1, '2026-05-04 14:21:00', 'snmp_device_1', 32654, 593336.17, 642871.35, 'online', NULL, '2026-05-04 14:21:05', NULL),
(186, 6, '2026-05-04 14:21:05', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:21:10', NULL),
(187, 1, '2026-05-04 14:21:30', 'snmp_device_1', 32684, 904381.99, 980044.32, 'online', NULL, '2026-05-04 14:21:36', NULL),
(188, 6, '2026-05-04 14:21:36', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:21:41', NULL),
(189, 1, '2026-05-04 14:22:00', 'snmp_device_1', 32715, 835537.12, 905188.57, 'online', NULL, '2026-05-04 14:22:05', NULL),
(190, 6, '2026-05-04 14:22:06', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:22:10', NULL),
(191, 1, '2026-05-04 14:39:00', 'snmp_device_1', 33734, 1030247.87, 1118539.39, 'online', NULL, '2026-05-04 14:39:06', NULL),
(192, 1, '2026-05-04 14:40:30', 'snmp_device_1', 33825, 773669.03, 836294.83, 'online', NULL, '2026-05-04 14:40:36', NULL),
(193, 6, '2026-05-04 14:40:37', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:40:41', NULL),
(194, 1, '2026-05-04 14:41:00', 'snmp_device_1', 33853, 840418.32, 852058.63, 'online', NULL, '2026-05-04 14:41:04', NULL),
(195, 6, '2026-05-04 14:41:04', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:41:09', NULL),
(196, 1, '2026-05-04 14:41:30', 'snmp_device_1', 33884, 995380.14, 1078888.91, 'online', NULL, '2026-05-04 14:41:34', NULL),
(197, 6, '2026-05-04 14:41:35', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:41:39', NULL),
(198, 1, '2026-05-04 14:42:00', 'snmp_device_1', 33914, 1007334.63, 1091784.7, 'online', NULL, '2026-05-04 14:42:05', NULL),
(199, 6, '2026-05-04 14:42:06', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:42:11', NULL),
(200, 1, '2026-05-04 14:42:30', 'snmp_device_1', 33943, 1062348.02, 1151450.63, 'online', NULL, '2026-05-04 14:42:33', NULL),
(201, 6, '2026-05-04 14:42:33', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:42:38', NULL),
(202, 1, '2026-05-04 14:43:00', 'snmp_device_1', 33974, 1156097.66, 1253168.12, 'online', NULL, '2026-05-04 14:43:04', NULL),
(203, 6, '2026-05-04 14:43:04', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:43:09', NULL),
(204, 1, '2026-05-04 14:43:30', 'snmp_device_1', 34003, 1160125.81, 1257423.04, 'online', NULL, '2026-05-04 14:43:34', NULL),
(205, 6, '2026-05-04 14:43:34', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:43:39', NULL),
(206, 1, '2026-05-04 14:44:00', 'snmp_device_1', 34033, 1175833.51, 1274512.06, 'online', NULL, '2026-05-04 14:44:04', NULL),
(207, 6, '2026-05-04 14:44:04', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:44:09', NULL),
(208, 1, '2026-05-04 14:44:30', 'snmp_device_1', 34063, 1128130.08, 1222720.83, 'online', NULL, '2026-05-04 14:44:34', NULL),
(209, 6, '2026-05-04 14:44:34', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:44:38', NULL),
(210, 1, '2026-05-04 14:45:00', 'snmp_device_1', 34093, 1125074.68, 1219517.23, 'online', NULL, '2026-05-04 14:45:04', NULL),
(211, 6, '2026-05-04 14:45:04', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:45:09', NULL),
(212, 1, '2026-05-04 14:45:30', 'snmp_device_1', 34124, 1019375.75, 1104926.23, 'online', NULL, '2026-05-04 14:45:35', NULL),
(213, 6, '2026-05-04 14:45:35', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:45:39', NULL),
(214, 1, '2026-05-04 14:46:00', 'snmp_device_1', 34153, 971678.47, 1053116.96, 'online', NULL, '2026-05-04 14:46:04', NULL),
(215, 6, '2026-05-04 14:46:04', NULL, NULL, NULL, NULL, 'offline', 'No SNMP response received before timeout', '2026-05-04 14:46:09', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `sms_logs`
--

CREATE TABLE `sms_logs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `alert_id` bigint(20) UNSIGNED DEFAULT NULL,
  `recipient` varchar(30) NOT NULL,
  `provider` varchar(50) NOT NULL,
  `message` text NOT NULL,
  `status` varchar(50) NOT NULL,
  `response_body` text DEFAULT NULL,
  `sent_at` datetime NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `deleted_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sms_logs`
--

INSERT INTO `sms_logs` (`id`, `alert_id`, `recipient`, `provider`, `message`, `status`, `response_body`, `sent_at`, `created_at`, `deleted_at`) VALUES
(1, 1, '+639170000000', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163518.66 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":1,\"phoneNumber\":\"+639170000000\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163518.66 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:18:37.353Z\",\"provider\":\"mock\"}}', '2026-05-04 13:18:37', '2026-05-04 13:18:37', NULL),
(2, 1, '+639180000000', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163518.66 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":2,\"phoneNumber\":\"+639180000000\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163518.66 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:18:37.433Z\",\"provider\":\"mock\"}}', '2026-05-04 13:18:37', '2026-05-04 13:18:37', NULL),
(3, 1, '+63 917 100 1001', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163518.66 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":3,\"phoneNumber\":\"+63 917 100 1001\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163518.66 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:18:37.440Z\",\"provider\":\"mock\"}}', '2026-05-04 13:18:37', '2026-05-04 13:18:37', NULL),
(4, 1, '+63 917 100 1002', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163518.66 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":4,\"phoneNumber\":\"+63 917 100 1002\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163518.66 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:18:37.444Z\",\"provider\":\"mock\"}}', '2026-05-04 13:18:37', '2026-05-04 13:18:37', NULL),
(5, 1, '+63 917 100 1004', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163518.66 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":6,\"phoneNumber\":\"+63 917 100 1004\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163518.66 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:18:37.451Z\",\"provider\":\"mock\"}}', '2026-05-04 13:18:37', '2026-05-04 13:18:37', NULL),
(6, 1, '+63 917 100 1005', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163518.66 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":7,\"phoneNumber\":\"+63 917 100 1005\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163518.66 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:18:37.457Z\",\"provider\":\"mock\"}}', '2026-05-04 13:18:37', '2026-05-04 13:18:37', NULL),
(7, 1, '+63 917 100 1003', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163518.66 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":5,\"phoneNumber\":\"+63 917 100 1003\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163518.66 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:18:37.448Z\",\"provider\":\"mock\"}}', '2026-05-04 13:18:37', '2026-05-04 13:18:37', NULL),
(8, 1, '+63 917 100 1006', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163518.66 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":8,\"phoneNumber\":\"+63 917 100 1006\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163518.66 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:18:37.460Z\",\"provider\":\"mock\"}}', '2026-05-04 13:18:37', '2026-05-04 13:18:37', NULL),
(9, 1, '+63 917 100 1007', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163518.66 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":9,\"phoneNumber\":\"+63 917 100 1007\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163518.66 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:18:37.465Z\",\"provider\":\"mock\"}}', '2026-05-04 13:18:37', '2026-05-04 13:18:37', NULL),
(10, 1, '+63 917 100 1008', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163518.66 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":10,\"phoneNumber\":\"+63 917 100 1008\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163518.66 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:18:37.483Z\",\"provider\":\"mock\"}}', '2026-05-04 13:18:37', '2026-05-04 13:18:37', NULL),
(11, 2, '+63 917 100 1001', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1111406.66 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":11,\"phoneNumber\":\"+63 917 100 1001\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1111406.66 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:24:05.148Z\",\"provider\":\"mock\"}}', '2026-05-04 13:24:05', '2026-05-04 13:24:05', NULL),
(12, 2, '+639170000000', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1111406.66 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":12,\"phoneNumber\":\"+639170000000\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1111406.66 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:24:05.151Z\",\"provider\":\"mock\"}}', '2026-05-04 13:24:05', '2026-05-04 13:24:05', NULL),
(13, 2, '+639180000000', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1111406.66 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":13,\"phoneNumber\":\"+639180000000\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1111406.66 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:24:05.153Z\",\"provider\":\"mock\"}}', '2026-05-04 13:24:05', '2026-05-04 13:24:05', NULL),
(14, 2, '+63 917 100 1004', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1111406.66 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":14,\"phoneNumber\":\"+63 917 100 1004\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1111406.66 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:24:05.156Z\",\"provider\":\"mock\"}}', '2026-05-04 13:24:05', '2026-05-04 13:24:05', NULL),
(15, 2, '+63 917 100 1005', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1111406.66 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":17,\"phoneNumber\":\"+63 917 100 1005\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1111406.66 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:24:05.166Z\",\"provider\":\"mock\"}}', '2026-05-04 13:24:05', '2026-05-04 13:24:05', NULL),
(16, 2, '+63 917 100 1002', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1111406.66 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":15,\"phoneNumber\":\"+63 917 100 1002\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1111406.66 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:24:05.159Z\",\"provider\":\"mock\"}}', '2026-05-04 13:24:05', '2026-05-04 13:24:05', NULL),
(17, 2, '+63 917 100 1006', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1111406.66 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":18,\"phoneNumber\":\"+63 917 100 1006\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1111406.66 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:24:05.171Z\",\"provider\":\"mock\"}}', '2026-05-04 13:24:05', '2026-05-04 13:24:05', NULL),
(18, 2, '+63 917 100 1003', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1111406.66 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":16,\"phoneNumber\":\"+63 917 100 1003\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1111406.66 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:24:05.162Z\",\"provider\":\"mock\"}}', '2026-05-04 13:24:05', '2026-05-04 13:24:05', NULL),
(19, 2, '+63 917 100 1008', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1111406.66 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":19,\"phoneNumber\":\"+63 917 100 1008\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1111406.66 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:24:05.173Z\",\"provider\":\"mock\"}}', '2026-05-04 13:24:05', '2026-05-04 13:24:05', NULL),
(20, 2, '+63 917 100 1007', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1111406.66 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":20,\"phoneNumber\":\"+63 917 100 1007\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1111406.66 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:24:05.190Z\",\"provider\":\"mock\"}}', '2026-05-04 13:24:05', '2026-05-04 13:24:05', NULL),
(21, 3, '+639170000000', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1123822.03 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":21,\"phoneNumber\":\"+639170000000\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1123822.03 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:29:04.066Z\",\"provider\":\"mock\"}}', '2026-05-04 13:29:04', '2026-05-04 13:29:04', NULL),
(22, 3, '+639180000000', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1123822.03 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":22,\"phoneNumber\":\"+639180000000\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1123822.03 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:29:04.068Z\",\"provider\":\"mock\"}}', '2026-05-04 13:29:04', '2026-05-04 13:29:04', NULL),
(23, 3, '+63 917 100 1001', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1123822.03 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":23,\"phoneNumber\":\"+63 917 100 1001\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1123822.03 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:29:04.072Z\",\"provider\":\"mock\"}}', '2026-05-04 13:29:04', '2026-05-04 13:29:04', NULL),
(24, 3, '+63 917 100 1005', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1123822.03 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":27,\"phoneNumber\":\"+63 917 100 1005\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1123822.03 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:29:04.080Z\",\"provider\":\"mock\"}}', '2026-05-04 13:29:04', '2026-05-04 13:29:04', NULL),
(25, 3, '+63 917 100 1007', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1123822.03 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":29,\"phoneNumber\":\"+63 917 100 1007\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1123822.03 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:29:04.084Z\",\"provider\":\"mock\"}}', '2026-05-04 13:29:04', '2026-05-04 13:29:04', NULL),
(26, 3, '+63 917 100 1008', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1123822.03 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":30,\"phoneNumber\":\"+63 917 100 1008\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1123822.03 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:29:04.088Z\",\"provider\":\"mock\"}}', '2026-05-04 13:29:04', '2026-05-04 13:29:04', NULL),
(27, 3, '+63 917 100 1002', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1123822.03 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":24,\"phoneNumber\":\"+63 917 100 1002\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1123822.03 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:29:04.074Z\",\"provider\":\"mock\"}}', '2026-05-04 13:29:04', '2026-05-04 13:29:04', NULL),
(28, 3, '+63 917 100 1003', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1123822.03 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":25,\"phoneNumber\":\"+63 917 100 1003\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1123822.03 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:29:04.076Z\",\"provider\":\"mock\"}}', '2026-05-04 13:29:04', '2026-05-04 13:29:04', NULL),
(29, 3, '+63 917 100 1004', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1123822.03 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":26,\"phoneNumber\":\"+63 917 100 1004\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1123822.03 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:29:04.078Z\",\"provider\":\"mock\"}}', '2026-05-04 13:29:04', '2026-05-04 13:29:04', NULL),
(30, 3, '+63 917 100 1006', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1123822.03 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":28,\"phoneNumber\":\"+63 917 100 1006\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1123822.03 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:29:04.081Z\",\"provider\":\"mock\"}}', '2026-05-04 13:29:04', '2026-05-04 13:29:04', NULL),
(31, 4, '+639170000000', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163424.82 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":31,\"phoneNumber\":\"+639170000000\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163424.82 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:36:04.331Z\",\"provider\":\"mock\"}}', '2026-05-04 13:36:04', '2026-05-04 13:36:04', NULL),
(32, 4, '+639180000000', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163424.82 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":32,\"phoneNumber\":\"+639180000000\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163424.82 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:36:04.334Z\",\"provider\":\"mock\"}}', '2026-05-04 13:36:04', '2026-05-04 13:36:04', NULL),
(33, 4, '+63 917 100 1001', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163424.82 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":33,\"phoneNumber\":\"+63 917 100 1001\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163424.82 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:36:04.335Z\",\"provider\":\"mock\"}}', '2026-05-04 13:36:04', '2026-05-04 13:36:04', NULL),
(34, 4, '+63 917 100 1006', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163424.82 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":38,\"phoneNumber\":\"+63 917 100 1006\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163424.82 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:36:04.352Z\",\"provider\":\"mock\"}}', '2026-05-04 13:36:04', '2026-05-04 13:36:04', NULL),
(35, 4, '+63 917 100 1007', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163424.82 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":39,\"phoneNumber\":\"+63 917 100 1007\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163424.82 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:36:04.357Z\",\"provider\":\"mock\"}}', '2026-05-04 13:36:04', '2026-05-04 13:36:04', NULL),
(36, 4, '+63 917 100 1008', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163424.82 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":40,\"phoneNumber\":\"+63 917 100 1008\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163424.82 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:36:04.359Z\",\"provider\":\"mock\"}}', '2026-05-04 13:36:04', '2026-05-04 13:36:04', NULL),
(37, 4, '+63 917 100 1002', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163424.82 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":34,\"phoneNumber\":\"+63 917 100 1002\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163424.82 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:36:04.337Z\",\"provider\":\"mock\"}}', '2026-05-04 13:36:04', '2026-05-04 13:36:04', NULL),
(38, 4, '+63 917 100 1003', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163424.82 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":35,\"phoneNumber\":\"+63 917 100 1003\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163424.82 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:36:04.344Z\",\"provider\":\"mock\"}}', '2026-05-04 13:36:04', '2026-05-04 13:36:04', NULL),
(39, 4, '+63 917 100 1005', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163424.82 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":37,\"phoneNumber\":\"+63 917 100 1005\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163424.82 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:36:04.350Z\",\"provider\":\"mock\"}}', '2026-05-04 13:36:04', '2026-05-04 13:36:04', NULL),
(40, 4, '+63 917 100 1004', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163424.82 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":36,\"phoneNumber\":\"+63 917 100 1004\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1163424.82 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:36:04.348Z\",\"provider\":\"mock\"}}', '2026-05-04 13:36:04', '2026-05-04 13:36:04', NULL),
(41, 5, '+639180000000', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1317089.17 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":41,\"phoneNumber\":\"+639180000000\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1317089.17 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:41:04.475Z\",\"provider\":\"mock\"}}', '2026-05-04 13:41:04', '2026-05-04 13:41:04', NULL),
(42, 5, '+639170000000', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1317089.17 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":42,\"phoneNumber\":\"+639170000000\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1317089.17 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:41:04.477Z\",\"provider\":\"mock\"}}', '2026-05-04 13:41:04', '2026-05-04 13:41:04', NULL),
(43, 5, '+63 917 100 1001', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1317089.17 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":43,\"phoneNumber\":\"+63 917 100 1001\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1317089.17 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:41:04.480Z\",\"provider\":\"mock\"}}', '2026-05-04 13:41:04', '2026-05-04 13:41:04', NULL),
(44, 5, '+63 917 100 1002', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1317089.17 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":44,\"phoneNumber\":\"+63 917 100 1002\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1317089.17 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:41:04.481Z\",\"provider\":\"mock\"}}', '2026-05-04 13:41:04', '2026-05-04 13:41:04', NULL),
(45, 5, '+63 917 100 1004', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1317089.17 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":45,\"phoneNumber\":\"+63 917 100 1004\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1317089.17 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:41:04.486Z\",\"provider\":\"mock\"}}', '2026-05-04 13:41:04', '2026-05-04 13:41:04', NULL),
(46, 5, '+63 917 100 1005', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1317089.17 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":46,\"phoneNumber\":\"+63 917 100 1005\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1317089.17 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:41:04.487Z\",\"provider\":\"mock\"}}', '2026-05-04 13:41:04', '2026-05-04 13:41:04', NULL),
(47, 5, '+63 917 100 1006', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1317089.17 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":47,\"phoneNumber\":\"+63 917 100 1006\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1317089.17 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:41:04.490Z\",\"provider\":\"mock\"}}', '2026-05-04 13:41:04', '2026-05-04 13:41:04', NULL),
(48, 5, '+63 917 100 1007', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1317089.17 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":49,\"phoneNumber\":\"+63 917 100 1007\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1317089.17 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:41:04.496Z\",\"provider\":\"mock\"}}', '2026-05-04 13:41:04', '2026-05-04 13:41:04', NULL),
(49, 5, '+63 917 100 1008', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1317089.17 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":50,\"phoneNumber\":\"+63 917 100 1008\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1317089.17 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:41:04.503Z\",\"provider\":\"mock\"}}', '2026-05-04 13:41:04', '2026-05-04 13:41:04', NULL),
(50, 5, '+63 917 100 1003', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1317089.17 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":48,\"phoneNumber\":\"+63 917 100 1003\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1317089.17 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:41:04.492Z\",\"provider\":\"mock\"}}', '2026-05-04 13:41:04', '2026-05-04 13:41:04', NULL),
(51, 6, '+639170000000', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1311063.21 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":51,\"phoneNumber\":\"+639170000000\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1311063.21 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:50:34.007Z\",\"provider\":\"mock\"}}', '2026-05-04 13:50:34', '2026-05-04 13:50:34', NULL),
(52, 6, '+63 917 100 1004', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1311063.21 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":55,\"phoneNumber\":\"+63 917 100 1004\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1311063.21 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:50:34.014Z\",\"provider\":\"mock\"}}', '2026-05-04 13:50:34', '2026-05-04 13:50:34', NULL),
(53, 6, '+63 917 100 1003', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1311063.21 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":56,\"phoneNumber\":\"+63 917 100 1003\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1311063.21 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:50:34.016Z\",\"provider\":\"mock\"}}', '2026-05-04 13:50:34', '2026-05-04 13:50:34', NULL),
(54, 6, '+63 917 100 1006', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1311063.21 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":59,\"phoneNumber\":\"+63 917 100 1006\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1311063.21 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:50:34.022Z\",\"provider\":\"mock\"}}', '2026-05-04 13:50:34', '2026-05-04 13:50:34', NULL),
(55, 6, '+63 917 100 1005', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1311063.21 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":57,\"phoneNumber\":\"+63 917 100 1005\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1311063.21 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:50:34.019Z\",\"provider\":\"mock\"}}', '2026-05-04 13:50:34', '2026-05-04 13:50:34', NULL),
(56, 6, '+639180000000', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1311063.21 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":53,\"phoneNumber\":\"+639180000000\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1311063.21 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:50:34.011Z\",\"provider\":\"mock\"}}', '2026-05-04 13:50:34', '2026-05-04 13:50:34', NULL),
(57, 6, '+63 917 100 1007', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1311063.21 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":58,\"phoneNumber\":\"+63 917 100 1007\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1311063.21 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:50:34.020Z\",\"provider\":\"mock\"}}', '2026-05-04 13:50:34', '2026-05-04 13:50:34', NULL),
(58, 6, '+63 917 100 1002', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1311063.21 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":54,\"phoneNumber\":\"+63 917 100 1002\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1311063.21 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:50:34.013Z\",\"provider\":\"mock\"}}', '2026-05-04 13:50:34', '2026-05-04 13:50:34', NULL),
(59, 6, '+63 917 100 1001', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1311063.21 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":52,\"phoneNumber\":\"+63 917 100 1001\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1311063.21 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:50:34.009Z\",\"provider\":\"mock\"}}', '2026-05-04 13:50:34', '2026-05-04 13:50:34', NULL),
(60, 6, '+63 917 100 1008', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1311063.21 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":60,\"phoneNumber\":\"+63 917 100 1008\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1311063.21 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:50:34.024Z\",\"provider\":\"mock\"}}', '2026-05-04 13:50:34', '2026-05-04 13:50:34', NULL),
(61, 7, '+639180000000', 'mock', '[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":61,\"phoneNumber\":\"+639180000000\",\"message\":\"[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout\",\"acceptedAt\":\"2026-05-04T13:50:38.801Z\",\"provider\":\"mock\"}}', '2026-05-04 13:50:38', '2026-05-04 13:50:38', NULL),
(62, 7, '+639170000000', 'mock', '[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":62,\"phoneNumber\":\"+639170000000\",\"message\":\"[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout\",\"acceptedAt\":\"2026-05-04T13:50:38.802Z\",\"provider\":\"mock\"}}', '2026-05-04 13:50:38', '2026-05-04 13:50:38', NULL),
(63, 7, '+63 917 100 1001', 'mock', '[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":63,\"phoneNumber\":\"+63 917 100 1001\",\"message\":\"[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout\",\"acceptedAt\":\"2026-05-04T13:50:38.804Z\",\"provider\":\"mock\"}}', '2026-05-04 13:50:38', '2026-05-04 13:50:38', NULL),
(64, 7, '+63 917 100 1002', 'mock', '[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":64,\"phoneNumber\":\"+63 917 100 1002\",\"message\":\"[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout\",\"acceptedAt\":\"2026-05-04T13:50:38.805Z\",\"provider\":\"mock\"}}', '2026-05-04 13:50:38', '2026-05-04 13:50:38', NULL),
(65, 7, '+63 917 100 1004', 'mock', '[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":65,\"phoneNumber\":\"+63 917 100 1004\",\"message\":\"[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout\",\"acceptedAt\":\"2026-05-04T13:50:38.806Z\",\"provider\":\"mock\"}}', '2026-05-04 13:50:38', '2026-05-04 13:50:38', NULL),
(66, 7, '+63 917 100 1006', 'mock', '[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":66,\"phoneNumber\":\"+63 917 100 1006\",\"message\":\"[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout\",\"acceptedAt\":\"2026-05-04T13:50:38.808Z\",\"provider\":\"mock\"}}', '2026-05-04 13:50:38', '2026-05-04 13:50:38', NULL),
(67, 7, '+63 917 100 1003', 'mock', '[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":67,\"phoneNumber\":\"+63 917 100 1003\",\"message\":\"[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout\",\"acceptedAt\":\"2026-05-04T13:50:38.809Z\",\"provider\":\"mock\"}}', '2026-05-04 13:50:38', '2026-05-04 13:50:38', NULL),
(68, 7, '+63 917 100 1005', 'mock', '[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":68,\"phoneNumber\":\"+63 917 100 1005\",\"message\":\"[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout\",\"acceptedAt\":\"2026-05-04T13:50:38.811Z\",\"provider\":\"mock\"}}', '2026-05-04 13:50:38', '2026-05-04 13:50:38', NULL),
(69, 7, '+63 917 100 1007', 'mock', '[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":69,\"phoneNumber\":\"+63 917 100 1007\",\"message\":\"[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout\",\"acceptedAt\":\"2026-05-04T13:50:38.812Z\",\"provider\":\"mock\"}}', '2026-05-04 13:50:38', '2026-05-04 13:50:38', NULL),
(70, 7, '+63 917 100 1008', 'mock', '[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":70,\"phoneNumber\":\"+63 917 100 1008\",\"message\":\"[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout\",\"acceptedAt\":\"2026-05-04T13:50:38.814Z\",\"provider\":\"mock\"}}', '2026-05-04 13:50:38', '2026-05-04 13:50:38', NULL),
(71, 8, '+639170000000', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1143405.23 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":71,\"phoneNumber\":\"+639170000000\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1143405.23 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:56:04.652Z\",\"provider\":\"mock\"}}', '2026-05-04 13:56:04', '2026-05-04 13:56:04', NULL),
(72, 8, '+639180000000', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1143405.23 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":72,\"phoneNumber\":\"+639180000000\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1143405.23 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:56:04.654Z\",\"provider\":\"mock\"}}', '2026-05-04 13:56:04', '2026-05-04 13:56:04', NULL),
(73, 8, '+63 917 100 1001', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1143405.23 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":73,\"phoneNumber\":\"+63 917 100 1001\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1143405.23 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:56:04.656Z\",\"provider\":\"mock\"}}', '2026-05-04 13:56:04', '2026-05-04 13:56:04', NULL),
(74, 8, '+63 917 100 1002', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1143405.23 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":74,\"phoneNumber\":\"+63 917 100 1002\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1143405.23 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:56:04.658Z\",\"provider\":\"mock\"}}', '2026-05-04 13:56:04', '2026-05-04 13:56:04', NULL),
(75, 8, '+63 917 100 1003', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1143405.23 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":75,\"phoneNumber\":\"+63 917 100 1003\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1143405.23 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:56:04.662Z\",\"provider\":\"mock\"}}', '2026-05-04 13:56:04', '2026-05-04 13:56:04', NULL),
(76, 8, '+63 917 100 1005', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1143405.23 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":76,\"phoneNumber\":\"+63 917 100 1005\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1143405.23 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:56:04.664Z\",\"provider\":\"mock\"}}', '2026-05-04 13:56:04', '2026-05-04 13:56:04', NULL),
(77, 8, '+63 917 100 1007', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1143405.23 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":77,\"phoneNumber\":\"+63 917 100 1007\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1143405.23 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:56:04.666Z\",\"provider\":\"mock\"}}', '2026-05-04 13:56:04', '2026-05-04 13:56:04', NULL),
(78, 8, '+63 917 100 1004', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1143405.23 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":78,\"phoneNumber\":\"+63 917 100 1004\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1143405.23 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:56:04.667Z\",\"provider\":\"mock\"}}', '2026-05-04 13:56:04', '2026-05-04 13:56:04', NULL),
(79, 8, '+63 917 100 1008', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1143405.23 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":79,\"phoneNumber\":\"+63 917 100 1008\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1143405.23 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:56:04.669Z\",\"provider\":\"mock\"}}', '2026-05-04 13:56:04', '2026-05-04 13:56:04', NULL),
(80, 8, '+63 917 100 1006', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1143405.23 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":80,\"phoneNumber\":\"+63 917 100 1006\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1143405.23 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T13:56:04.672Z\",\"provider\":\"mock\"}}', '2026-05-04 13:56:04', '2026-05-04 13:56:04', NULL),
(81, 9, '+639180000000', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1141175.91 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":81,\"phoneNumber\":\"+639180000000\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1141175.91 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:01:04.733Z\",\"provider\":\"mock\"}}', '2026-05-04 14:01:04', '2026-05-04 14:01:04', NULL),
(82, 9, '+639170000000', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1141175.91 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":82,\"phoneNumber\":\"+639170000000\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1141175.91 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:01:04.739Z\",\"provider\":\"mock\"}}', '2026-05-04 14:01:04', '2026-05-04 14:01:04', NULL),
(83, 9, '+63 917 100 1001', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1141175.91 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":83,\"phoneNumber\":\"+63 917 100 1001\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1141175.91 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:01:04.742Z\",\"provider\":\"mock\"}}', '2026-05-04 14:01:04', '2026-05-04 14:01:04', NULL);
INSERT INTO `sms_logs` (`id`, `alert_id`, `recipient`, `provider`, `message`, `status`, `response_body`, `sent_at`, `created_at`, `deleted_at`) VALUES
(84, 9, '+63 917 100 1002', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1141175.91 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":84,\"phoneNumber\":\"+63 917 100 1002\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1141175.91 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:01:04.746Z\",\"provider\":\"mock\"}}', '2026-05-04 14:01:04', '2026-05-04 14:01:04', NULL),
(85, 9, '+63 917 100 1003', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1141175.91 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":85,\"phoneNumber\":\"+63 917 100 1003\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1141175.91 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:01:04.749Z\",\"provider\":\"mock\"}}', '2026-05-04 14:01:04', '2026-05-04 14:01:04', NULL),
(86, 9, '+63 917 100 1005', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1141175.91 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":86,\"phoneNumber\":\"+63 917 100 1005\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1141175.91 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:01:04.751Z\",\"provider\":\"mock\"}}', '2026-05-04 14:01:04', '2026-05-04 14:01:04', NULL),
(87, 9, '+63 917 100 1006', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1141175.91 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":87,\"phoneNumber\":\"+63 917 100 1006\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1141175.91 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:01:04.753Z\",\"provider\":\"mock\"}}', '2026-05-04 14:01:04', '2026-05-04 14:01:04', NULL),
(88, 9, '+63 917 100 1004', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1141175.91 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":88,\"phoneNumber\":\"+63 917 100 1004\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1141175.91 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:01:04.756Z\",\"provider\":\"mock\"}}', '2026-05-04 14:01:04', '2026-05-04 14:01:04', NULL),
(89, 9, '+63 917 100 1008', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1141175.91 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":89,\"phoneNumber\":\"+63 917 100 1008\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1141175.91 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:01:04.759Z\",\"provider\":\"mock\"}}', '2026-05-04 14:01:04', '2026-05-04 14:01:04', NULL),
(90, 9, '+63 917 100 1007', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1141175.91 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":90,\"phoneNumber\":\"+63 917 100 1007\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1141175.91 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:01:04.768Z\",\"provider\":\"mock\"}}', '2026-05-04 14:01:04', '2026-05-04 14:01:04', NULL),
(91, 10, '+639170000000', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059551.03 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":91,\"phoneNumber\":\"+639170000000\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059551.03 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:07:37.241Z\",\"provider\":\"mock\"}}', '2026-05-04 14:07:37', '2026-05-04 14:07:37', NULL),
(92, 10, '+63 917 100 1007', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059551.03 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":95,\"phoneNumber\":\"+63 917 100 1007\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059551.03 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:07:37.343Z\",\"provider\":\"mock\"}}', '2026-05-04 14:07:37', '2026-05-04 14:07:37', NULL),
(93, 10, '+639180000000', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059551.03 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":92,\"phoneNumber\":\"+639180000000\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059551.03 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:07:37.337Z\",\"provider\":\"mock\"}}', '2026-05-04 14:07:37', '2026-05-04 14:07:37', NULL),
(94, 10, '+63 917 100 1005', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059551.03 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":94,\"phoneNumber\":\"+63 917 100 1005\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059551.03 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:07:37.341Z\",\"provider\":\"mock\"}}', '2026-05-04 14:07:37', '2026-05-04 14:07:37', NULL),
(95, 10, '+63 917 100 1001', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059551.03 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":93,\"phoneNumber\":\"+63 917 100 1001\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059551.03 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:07:37.339Z\",\"provider\":\"mock\"}}', '2026-05-04 14:07:37', '2026-05-04 14:07:37', NULL),
(96, 10, '+63 917 100 1004', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059551.03 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":96,\"phoneNumber\":\"+63 917 100 1004\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059551.03 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:07:37.355Z\",\"provider\":\"mock\"}}', '2026-05-04 14:07:37', '2026-05-04 14:07:37', NULL),
(97, 10, '+63 917 100 1006', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059551.03 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":98,\"phoneNumber\":\"+63 917 100 1006\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059551.03 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:07:37.358Z\",\"provider\":\"mock\"}}', '2026-05-04 14:07:37', '2026-05-04 14:07:37', NULL),
(98, 10, '+63 917 100 1002', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059551.03 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":99,\"phoneNumber\":\"+63 917 100 1002\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059551.03 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:07:37.360Z\",\"provider\":\"mock\"}}', '2026-05-04 14:07:37', '2026-05-04 14:07:37', NULL),
(99, 10, '+63 917 100 1003', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059551.03 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":97,\"phoneNumber\":\"+63 917 100 1003\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059551.03 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:07:37.356Z\",\"provider\":\"mock\"}}', '2026-05-04 14:07:37', '2026-05-04 14:07:37', NULL),
(100, 10, '+63 917 100 1008', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059551.03 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":100,\"phoneNumber\":\"+63 917 100 1008\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059551.03 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:07:37.370Z\",\"provider\":\"mock\"}}', '2026-05-04 14:07:37', '2026-05-04 14:07:37', NULL),
(101, 11, '+63 917 100 1001', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059356.96 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":101,\"phoneNumber\":\"+63 917 100 1001\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059356.96 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:12:35.013Z\",\"provider\":\"mock\"}}', '2026-05-04 14:12:35', '2026-05-04 14:12:35', NULL),
(102, 11, '+639170000000', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059356.96 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":102,\"phoneNumber\":\"+639170000000\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059356.96 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:12:35.014Z\",\"provider\":\"mock\"}}', '2026-05-04 14:12:35', '2026-05-04 14:12:35', NULL),
(103, 11, '+63 917 100 1006', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059356.96 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":105,\"phoneNumber\":\"+63 917 100 1006\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059356.96 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:12:35.019Z\",\"provider\":\"mock\"}}', '2026-05-04 14:12:35', '2026-05-04 14:12:35', NULL),
(104, 11, '+63 917 100 1002', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059356.96 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":104,\"phoneNumber\":\"+63 917 100 1002\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059356.96 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:12:35.017Z\",\"provider\":\"mock\"}}', '2026-05-04 14:12:35', '2026-05-04 14:12:35', NULL),
(105, 11, '+63 917 100 1004', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059356.96 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":106,\"phoneNumber\":\"+63 917 100 1004\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059356.96 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:12:35.026Z\",\"provider\":\"mock\"}}', '2026-05-04 14:12:35', '2026-05-04 14:12:35', NULL),
(106, 11, '+639180000000', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059356.96 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":103,\"phoneNumber\":\"+639180000000\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059356.96 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:12:35.016Z\",\"provider\":\"mock\"}}', '2026-05-04 14:12:35', '2026-05-04 14:12:35', NULL),
(107, 11, '+63 917 100 1005', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059356.96 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":107,\"phoneNumber\":\"+63 917 100 1005\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059356.96 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:12:35.029Z\",\"provider\":\"mock\"}}', '2026-05-04 14:12:35', '2026-05-04 14:12:35', NULL),
(108, 11, '+63 917 100 1003', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059356.96 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":108,\"phoneNumber\":\"+63 917 100 1003\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059356.96 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:12:35.031Z\",\"provider\":\"mock\"}}', '2026-05-04 14:12:35', '2026-05-04 14:12:35', NULL),
(109, 11, '+63 917 100 1007', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059356.96 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":109,\"phoneNumber\":\"+63 917 100 1007\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059356.96 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:12:35.033Z\",\"provider\":\"mock\"}}', '2026-05-04 14:12:35', '2026-05-04 14:12:35', NULL),
(110, 11, '+63 917 100 1008', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059356.96 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":110,\"phoneNumber\":\"+63 917 100 1008\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1059356.96 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:12:35.035Z\",\"provider\":\"mock\"}}', '2026-05-04 14:12:35', '2026-05-04 14:12:35', NULL),
(111, 12, '+639170000000', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1131274.46 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":111,\"phoneNumber\":\"+639170000000\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1131274.46 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:17:37.368Z\",\"provider\":\"mock\"}}', '2026-05-04 14:17:37', '2026-05-04 14:17:37', NULL),
(112, 12, '+639180000000', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1131274.46 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":112,\"phoneNumber\":\"+639180000000\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1131274.46 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:17:37.371Z\",\"provider\":\"mock\"}}', '2026-05-04 14:17:37', '2026-05-04 14:17:37', NULL),
(113, 12, '+63 917 100 1001', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1131274.46 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":113,\"phoneNumber\":\"+63 917 100 1001\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1131274.46 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:17:37.376Z\",\"provider\":\"mock\"}}', '2026-05-04 14:17:37', '2026-05-04 14:17:37', NULL),
(114, 12, '+63 917 100 1002', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1131274.46 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":114,\"phoneNumber\":\"+63 917 100 1002\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1131274.46 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:17:37.378Z\",\"provider\":\"mock\"}}', '2026-05-04 14:17:37', '2026-05-04 14:17:37', NULL),
(115, 12, '+63 917 100 1004', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1131274.46 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":115,\"phoneNumber\":\"+63 917 100 1004\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1131274.46 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:17:37.380Z\",\"provider\":\"mock\"}}', '2026-05-04 14:17:37', '2026-05-04 14:17:37', NULL),
(116, 12, '+63 917 100 1003', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1131274.46 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":116,\"phoneNumber\":\"+63 917 100 1003\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1131274.46 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:17:37.382Z\",\"provider\":\"mock\"}}', '2026-05-04 14:17:37', '2026-05-04 14:17:37', NULL),
(117, 12, '+63 917 100 1007', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1131274.46 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":119,\"phoneNumber\":\"+63 917 100 1007\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1131274.46 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:17:37.390Z\",\"provider\":\"mock\"}}', '2026-05-04 14:17:37', '2026-05-04 14:17:37', NULL),
(118, 12, '+63 917 100 1008', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1131274.46 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":120,\"phoneNumber\":\"+63 917 100 1008\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1131274.46 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:17:37.392Z\",\"provider\":\"mock\"}}', '2026-05-04 14:17:37', '2026-05-04 14:17:37', NULL),
(119, 12, '+63 917 100 1005', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1131274.46 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":117,\"phoneNumber\":\"+63 917 100 1005\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1131274.46 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:17:37.384Z\",\"provider\":\"mock\"}}', '2026-05-04 14:17:37', '2026-05-04 14:17:37', NULL),
(120, 12, '+63 917 100 1006', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1131274.46 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":118,\"phoneNumber\":\"+63 917 100 1006\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1131274.46 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:17:37.386Z\",\"provider\":\"mock\"}}', '2026-05-04 14:17:37', '2026-05-04 14:17:37', NULL),
(121, 13, '+63 917 100 1002', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1118539.39 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":121,\"phoneNumber\":\"+63 917 100 1002\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1118539.39 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:39:06.500Z\",\"provider\":\"mock\"}}', '2026-05-04 14:39:06', '2026-05-04 14:39:06', NULL),
(122, 13, '+639170000000', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1118539.39 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":122,\"phoneNumber\":\"+639170000000\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1118539.39 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:39:06.605Z\",\"provider\":\"mock\"}}', '2026-05-04 14:39:06', '2026-05-04 14:39:06', NULL),
(123, 13, '+63 917 100 1001', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1118539.39 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":123,\"phoneNumber\":\"+63 917 100 1001\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1118539.39 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:39:06.607Z\",\"provider\":\"mock\"}}', '2026-05-04 14:39:06', '2026-05-04 14:39:06', NULL),
(124, 13, '+639180000000', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1118539.39 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":124,\"phoneNumber\":\"+639180000000\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1118539.39 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:39:06.610Z\",\"provider\":\"mock\"}}', '2026-05-04 14:39:06', '2026-05-04 14:39:06', NULL),
(125, 13, '+63 917 100 1003', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1118539.39 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":125,\"phoneNumber\":\"+63 917 100 1003\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1118539.39 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:39:06.620Z\",\"provider\":\"mock\"}}', '2026-05-04 14:39:06', '2026-05-04 14:39:06', NULL),
(126, 13, '+63 917 100 1006', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1118539.39 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":128,\"phoneNumber\":\"+63 917 100 1006\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1118539.39 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:39:06.627Z\",\"provider\":\"mock\"}}', '2026-05-04 14:39:06', '2026-05-04 14:39:06', NULL),
(127, 13, '+63 917 100 1004', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1118539.39 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":126,\"phoneNumber\":\"+63 917 100 1004\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1118539.39 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:39:06.623Z\",\"provider\":\"mock\"}}', '2026-05-04 14:39:06', '2026-05-04 14:39:06', NULL),
(128, 13, '+63 917 100 1007', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1118539.39 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":129,\"phoneNumber\":\"+63 917 100 1007\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1118539.39 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:39:06.629Z\",\"provider\":\"mock\"}}', '2026-05-04 14:39:06', '2026-05-04 14:39:06', NULL),
(129, 13, '+63 917 100 1008', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1118539.39 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":130,\"phoneNumber\":\"+63 917 100 1008\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1118539.39 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:39:06.631Z\",\"provider\":\"mock\"}}', '2026-05-04 14:39:06', '2026-05-04 14:39:06', NULL),
(130, 13, '+63 917 100 1005', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1118539.39 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":127,\"phoneNumber\":\"+63 917 100 1005\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1118539.39 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:39:06.625Z\",\"provider\":\"mock\"}}', '2026-05-04 14:39:06', '2026-05-04 14:39:06', NULL),
(131, 14, '+639170000000', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1274512.06 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":131,\"phoneNumber\":\"+639170000000\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1274512.06 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:44:04.174Z\",\"provider\":\"mock\"}}', '2026-05-04 14:44:04', '2026-05-04 14:44:04', NULL),
(132, 14, '+639180000000', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1274512.06 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":132,\"phoneNumber\":\"+639180000000\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1274512.06 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:44:04.181Z\",\"provider\":\"mock\"}}', '2026-05-04 14:44:04', '2026-05-04 14:44:04', NULL),
(133, 14, '+63 917 100 1005', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1274512.06 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":137,\"phoneNumber\":\"+63 917 100 1005\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1274512.06 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:44:04.195Z\",\"provider\":\"mock\"}}', '2026-05-04 14:44:04', '2026-05-04 14:44:04', NULL),
(134, 14, '+63 917 100 1003', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1274512.06 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":135,\"phoneNumber\":\"+63 917 100 1003\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1274512.06 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:44:04.189Z\",\"provider\":\"mock\"}}', '2026-05-04 14:44:04', '2026-05-04 14:44:04', NULL),
(135, 14, '+63 917 100 1001', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1274512.06 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":133,\"phoneNumber\":\"+63 917 100 1001\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1274512.06 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:44:04.184Z\",\"provider\":\"mock\"}}', '2026-05-04 14:44:04', '2026-05-04 14:44:04', NULL),
(136, 14, '+63 917 100 1002', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1274512.06 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":134,\"phoneNumber\":\"+63 917 100 1002\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1274512.06 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:44:04.186Z\",\"provider\":\"mock\"}}', '2026-05-04 14:44:04', '2026-05-04 14:44:04', NULL),
(137, 14, '+63 917 100 1004', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1274512.06 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":136,\"phoneNumber\":\"+63 917 100 1004\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1274512.06 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:44:04.192Z\",\"provider\":\"mock\"}}', '2026-05-04 14:44:04', '2026-05-04 14:44:04', NULL),
(138, 14, '+63 917 100 1006', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1274512.06 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":138,\"phoneNumber\":\"+63 917 100 1006\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1274512.06 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:44:04.199Z\",\"provider\":\"mock\"}}', '2026-05-04 14:44:04', '2026-05-04 14:44:04', NULL),
(139, 14, '+63 917 100 1007', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1274512.06 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":139,\"phoneNumber\":\"+63 917 100 1007\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1274512.06 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:44:04.202Z\",\"provider\":\"mock\"}}', '2026-05-04 14:44:04', '2026-05-04 14:44:04', NULL),
(140, 14, '+63 917 100 1008', 'mock', '[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1274512.06 bps and crossed the 1000000.00 bps threshold.', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":140,\"phoneNumber\":\"+63 917 100 1008\",\"message\":\"[WARNING] Docker SNMP Device 1 traffic threshold exceeded | Device: Docker SNMP Device 1 | Traffic peaked at 1274512.06 bps and crossed the 1000000.00 bps threshold.\",\"acceptedAt\":\"2026-05-04T14:44:04.204Z\",\"provider\":\"mock\"}}', '2026-05-04 14:44:04', '2026-05-04 14:44:04', NULL),
(141, 15, '+639180000000', 'mock', '[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":141,\"phoneNumber\":\"+639180000000\",\"message\":\"[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout\",\"acceptedAt\":\"2026-05-04T14:44:38.805Z\",\"provider\":\"mock\"}}', '2026-05-04 14:44:38', '2026-05-04 14:44:38', NULL),
(142, 15, '+639170000000', 'mock', '[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":142,\"phoneNumber\":\"+639170000000\",\"message\":\"[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout\",\"acceptedAt\":\"2026-05-04T14:44:38.806Z\",\"provider\":\"mock\"}}', '2026-05-04 14:44:38', '2026-05-04 14:44:38', NULL),
(143, 15, '+63 917 100 1002', 'mock', '[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":143,\"phoneNumber\":\"+63 917 100 1002\",\"message\":\"[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout\",\"acceptedAt\":\"2026-05-04T14:44:38.807Z\",\"provider\":\"mock\"}}', '2026-05-04 14:44:38', '2026-05-04 14:44:38', NULL),
(144, 15, '+63 917 100 1001', 'mock', '[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":144,\"phoneNumber\":\"+63 917 100 1001\",\"message\":\"[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout\",\"acceptedAt\":\"2026-05-04T14:44:38.808Z\",\"provider\":\"mock\"}}', '2026-05-04 14:44:38', '2026-05-04 14:44:38', NULL),
(145, 15, '+63 917 100 1003', 'mock', '[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":145,\"phoneNumber\":\"+63 917 100 1003\",\"message\":\"[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout\",\"acceptedAt\":\"2026-05-04T14:44:38.809Z\",\"provider\":\"mock\"}}', '2026-05-04 14:44:38', '2026-05-04 14:44:38', NULL),
(146, 15, '+63 917 100 1004', 'mock', '[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":146,\"phoneNumber\":\"+63 917 100 1004\",\"message\":\"[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout\",\"acceptedAt\":\"2026-05-04T14:44:38.811Z\",\"provider\":\"mock\"}}', '2026-05-04 14:44:38', '2026-05-04 14:44:38', NULL),
(147, 15, '+63 917 100 1005', 'mock', '[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":147,\"phoneNumber\":\"+63 917 100 1005\",\"message\":\"[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout\",\"acceptedAt\":\"2026-05-04T14:44:38.817Z\",\"provider\":\"mock\"}}', '2026-05-04 14:44:38', '2026-05-04 14:44:38', NULL),
(148, 15, '+63 917 100 1008', 'mock', '[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":149,\"phoneNumber\":\"+63 917 100 1008\",\"message\":\"[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout\",\"acceptedAt\":\"2026-05-04T14:44:38.822Z\",\"provider\":\"mock\"}}', '2026-05-04 14:44:38', '2026-05-04 14:44:38', NULL),
(149, 15, '+63 917 100 1006', 'mock', '[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":148,\"phoneNumber\":\"+63 917 100 1006\",\"message\":\"[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout\",\"acceptedAt\":\"2026-05-04T14:44:38.820Z\",\"provider\":\"mock\"}}', '2026-05-04 14:44:38', '2026-05-04 14:44:38', NULL),
(150, 15, '+63 917 100 1007', 'mock', '[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout', 'sent', '{\"success\":true,\"provider\":\"mock\",\"record\":{\"id\":150,\"phoneNumber\":\"+63 917 100 1007\",\"message\":\"[CRITICAL] My Laptop WiFi is offline | Device: My Laptop WiFi | No SNMP response received before timeout\",\"acceptedAt\":\"2026-05-04T14:44:38.823Z\",\"provider\":\"mock\"}}', '2026-05-04 14:44:38', '2026-05-04 14:44:38', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(10) UNSIGNED NOT NULL,
  `employee_id` varchar(50) DEFAULT NULL,
  `first_name` varchar(100) DEFAULT NULL,
  `last_name` varchar(100) DEFAULT NULL,
  `full_name` varchar(150) NOT NULL,
  `username` varchar(100) NOT NULL,
  `email` varchar(150) DEFAULT NULL,
  `password_hash` varchar(255) NOT NULL,
  `department` varchar(100) DEFAULT NULL,
  `phone_number` varchar(30) NOT NULL,
  `avatar_color` varchar(20) DEFAULT NULL,
  `last_login` datetime DEFAULT NULL,
  `role` varchar(50) NOT NULL DEFAULT 'admin',
  `status` enum('active','inactive','pending','locked') DEFAULT 'active',
  `location` varchar(150) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `deleted_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `employee_id`, `first_name`, `last_name`, `full_name`, `username`, `email`, `password_hash`, `department`, `phone_number`, `avatar_color`, `last_login`, `role`, `status`, `location`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 'NET-001', 'Felix', 'Ramos', 'Felix Ramos', 'admin', 'felix.ramos@monitor.local', '$2b$10$d3d92LHlQYJwaJAPiE.aR.5PyTV1itJ4NtOBnc9bwgVR18pN9kmRu', 'Network Operations', '+63 917 100 1001', '#356FD9', '2026-05-02 07:40:00', 'Administrator', 'active', 'NOC Manila', '2026-05-04 05:16:43', '2026-05-04 11:32:19', NULL),
(2, 'NET-002', 'Carla', 'Santos', 'Carla Santos', 'carla.santos', 'carla.santos@monitor.local', '$2b$10$mEf1r0.RsQROI4mwe9BtIuuomLLDxE1HkuiGEQP7nPFxz.7/.P/e2', 'Infrastructure', '+63 917 100 1002', '#138A63', '2026-05-02 05:15:00', 'Network Engineer', 'active', 'Clark Hub', '2025-10-08 08:00:00', '2026-05-04 11:32:19', NULL),
(3, 'NET-003', 'Miguel', 'Reyes', 'Miguel Reyes', 'miguel.reyes', 'miguel.reyes@monitor.local', '$2b$10$dL.v265qaZvTmd5Rl.U09O42o.MnE7d/eZSr8HL23IJM07LZd.QoS', 'Service Desk', '+63 917 100 1003', '#C87922', '2026-05-01 22:30:00', 'Support Specialist', 'active', 'Cebu Branch', '2025-10-21 08:00:00', '2026-05-04 11:32:19', NULL),
(4, 'NET-004', 'Aira', 'Mendoza', 'Aira Mendoza', 'aira.mendoza', 'aira.mendoza@monitor.local', '$2b$10$TejrBkCSY3NGlNfZECKRLuX0T5RHzv9xjZsKJU.t/NxOznGRafzU.', 'Security', '+63 917 100 1004', '#A84E76', '2026-04-27 10:10:00', 'Auditor', 'inactive', 'NOC Manila', '2025-11-04 08:00:00', '2026-05-04 11:32:19', NULL),
(5, 'NET-005', 'Jared', 'Lim', 'Jared Lim', 'jared.lim', 'jared.lim@monitor.local', '$2b$10$4mYc1KTQ2uqH7D4DDxPcJewuGi44KbgP4f6W0auZlE.MXyURmmbF2', 'Field Operations', '+63 917 100 1005', '#6B5AE0', '2026-04-29 16:00:00', 'Technician', 'pending', 'Davao Node', '2026-01-12 08:00:00', '2026-05-04 11:32:19', NULL),
(6, 'NET-006', 'Nina', 'Velasco', 'Nina Velasco', 'nina.velasco', 'nina.velasco@monitor.local', '$2b$10$bk8CwtOViPwA5c7txE7hwu2jiJkMWCIQpdZ5vDm2p4ubL.5k3aMDy', 'Network Operations', '+63 917 100 1006', '#0F8B8D', '2026-05-02 06:48:00', 'Supervisor', 'active', 'Iloilo Hub', '2025-12-02 08:00:00', '2026-05-04 11:32:19', NULL),
(7, 'NET-007', 'Paolo', 'Garcia', 'Paolo Garcia', 'paolo.garcia', 'paolo.garcia@monitor.local', '$2b$10$Mprbda47U.MwLNsCMQ5f3O7FcHX6zhMVBnnQroIVw01./JgweBWy2', 'Infrastructure', '+63 917 100 1007', '#B45F06', '2026-04-24 13:30:00', 'Network Engineer', 'locked', 'Baguio Relay', '2025-12-15 08:00:00', '2026-05-04 11:32:19', NULL),
(8, 'NET-008', 'Sofia', 'Torres', 'Sofia Torres', 'sofia.torres', 'sofia.torres@monitor.local', '$2b$10$jyXzm1EMkGGQQB0PcYAnYuQ9Nl0J3mmadc7ghvbQK/8.FQ6z4wPCy', 'Reporting', '+63 917 100 1008', '#8A63D2', '2026-05-01 18:05:00', 'Analyst', 'active', 'NOC Manila', '2026-01-22 08:00:00', '2026-05-04 11:32:19', NULL);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `alerts`
--
ALTER TABLE `alerts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_alerts_device_status` (`device_id`,`status`),
  ADD KEY `idx_alerts_rule_status` (`rule_key`,`status`);

--
-- Indexes for table `alert_rules`
--
ALTER TABLE `alert_rules`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `rule_key` (`rule_key`);

--
-- Indexes for table `devices`
--
ALTER TABLE `devices`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_device_endpoint` (`ip_address`,`port`);

--
-- Indexes for table `device_metrics`
--
ALTER TABLE `device_metrics`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_metrics_device_time` (`device_id`,`recorded_at`),
  ADD KEY `idx_metrics_status` (`status`),
  ADD KEY `idx_device_metrics_device_active` (`device_id`,`deleted_at`,`recorded_at`),
  ADD KEY `idx_device_metrics_recorded_at` (`recorded_at`,`deleted_at`);

--
-- Indexes for table `sms_logs`
--
ALTER TABLE `sms_logs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_sms_alert` (`alert_id`),
  ADD KEY `idx_sms_sent_at` (`sent_at`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`),
  ADD UNIQUE KEY `uq_users_employee_id` (`employee_id`),
  ADD UNIQUE KEY `uq_users_email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `alerts`
--
ALTER TABLE `alerts`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `alert_rules`
--
ALTER TABLE `alert_rules`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `devices`
--
ALTER TABLE `devices`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `device_metrics`
--
ALTER TABLE `device_metrics`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=216;

--
-- AUTO_INCREMENT for table `sms_logs`
--
ALTER TABLE `sms_logs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=151;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `alerts`
--
ALTER TABLE `alerts`
  ADD CONSTRAINT `fk_alerts_device` FOREIGN KEY (`device_id`) REFERENCES `devices` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_alerts_rule` FOREIGN KEY (`rule_key`) REFERENCES `alert_rules` (`rule_key`);

--
-- Constraints for table `device_metrics`
--
ALTER TABLE `device_metrics`
  ADD CONSTRAINT `fk_metrics_device` FOREIGN KEY (`device_id`) REFERENCES `devices` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `sms_logs`
--
ALTER TABLE `sms_logs`
  ADD CONSTRAINT `fk_sms_alert` FOREIGN KEY (`alert_id`) REFERENCES `alerts` (`id`) ON DELETE SET NULL;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
