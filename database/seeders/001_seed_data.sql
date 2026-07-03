INSERT INTO users (employee_id, first_name, last_name, full_name, username, email, password_hash, department, role, status, location, phone_number, avatar_color, last_login, created_at)
VALUES
  ('NET-001', 'Felix', 'Ramos', 'Felix Ramos', 'admin', 'felix.ramos@monitor.local', '$2b$10$d3d92LHlQYJwaJAPiE.aR.5PyTV1itJ4NtOBnc9bwgVR18pN9kmRu', 'Network Operations', 'Administrator', 'active', 'NOC Manila', '+63 917 100 1001', '#356FD9', '2026-05-02 07:40:00', '2025-09-14 08:00:00'),
  ('NET-002', 'Carla', 'Santos', 'Carla Santos', 'carla.santos', 'carla.santos@monitor.local', '$2b$10$mEf1r0.RsQROI4mwe9BtIuuomLLDxE1HkuiGEQP7nPFxz.7/.P/e2', 'Infrastructure', 'Network Engineer', 'active', 'Clark Hub', '+63 917 100 1002', '#138A63', '2026-05-02 05:15:00', '2025-10-08 08:00:00'),
  ('NET-003', 'Miguel', 'Reyes', 'Miguel Reyes', 'miguel.reyes', 'miguel.reyes@monitor.local', '$2b$10$dL.v265qaZvTmd5Rl.U09O42o.MnE7d/eZSr8HL23IJM07LZd.QoS', 'Service Desk', 'Support Specialist', 'active', 'Cebu Branch', '+63 917 100 1003', '#C87922', '2026-05-01 22:30:00', '2025-10-21 08:00:00'),
  ('NET-004', 'Aira', 'Mendoza', 'Aira Mendoza', 'aira.mendoza', 'aira.mendoza@monitor.local', '$2b$10$TejrBkCSY3NGlNfZECKRLuX0T5RHzv9xjZsKJU.t/NxOznGRafzU.', 'Security', 'Auditor', 'inactive', 'NOC Manila', '+63 917 100 1004', '#A84E76', '2026-04-27 10:10:00', '2025-11-04 08:00:00'),
  ('NET-005', 'Jared', 'Lim', 'Jared Lim', 'jared.lim', 'jared.lim@monitor.local', '$2b$10$4mYc1KTQ2uqH7D4DDxPcJewuGi44KbgP4f6W0auZlE.MXyURmmbF2', 'Field Operations', 'Technician', 'pending', 'Davao Node', '+63 917 100 1005', '#6B5AE0', '2026-04-29 16:00:00', '2026-01-12 08:00:00'),
  ('NET-006', 'Nina', 'Velasco', 'Nina Velasco', 'nina.velasco', 'nina.velasco@monitor.local', '$2b$10$bk8CwtOViPwA5c7txE7hwu2jiJkMWCIQpdZ5vDm2p4ubL.5k3aMDy', 'Network Operations', 'Supervisor', 'active', 'Iloilo Hub', '+63 917 100 1006', '#0F8B8D', '2026-05-02 06:48:00', '2025-12-02 08:00:00'),
  ('NET-007', 'Paolo', 'Garcia', 'Paolo Garcia', 'paolo.garcia', 'paolo.garcia@monitor.local', '$2b$10$Mprbda47U.MwLNsCMQ5f3O7FcHX6zhMVBnnQroIVw01./JgweBWy2', 'Infrastructure', 'Network Engineer', 'locked', 'Baguio Relay', '+63 917 100 1007', '#B45F06', '2026-04-24 13:30:00', '2025-12-15 08:00:00'),
  ('NET-008', 'Sofia', 'Torres', 'Sofia Torres', 'sofia.torres', 'sofia.torres@monitor.local', '$2b$10$jyXzm1EMkGGQQB0PcYAnYuQ9Nl0J3mmadc7ghvbQK/8.FQ6z4wPCy', 'Reporting', 'Analyst', 'active', 'NOC Manila', '+63 917 100 1008', '#8A63D2', '2026-05-01 18:05:00', '2026-01-22 08:00:00')
ON DUPLICATE KEY UPDATE
  first_name = VALUES(first_name),
  last_name = VALUES(last_name),
  full_name = VALUES(full_name),
  username = VALUES(username),
  email = VALUES(email),
  department = VALUES(department),
  role = VALUES(role),
  status = VALUES(status),
  location = VALUES(location),
  phone_number = VALUES(phone_number),
  avatar_color = VALUES(avatar_color),
  last_login = VALUES(last_login);

INSERT INTO alert_rules (rule_key, name, severity, threshold_value, cooldown_seconds, is_enabled, description)
VALUES
  ('device_offline', 'Device Offline', 'critical', NULL, 300, 1, 'Triggers when a device does not respond to SNMP polling.'),
  ('high_cpu', 'High CPU Usage', 'warning', 85, 300, 1, 'Triggers when CPU usage reaches 85 percent.'),
  ('high_memory', 'High Memory Usage', 'warning', 85, 300, 1, 'Triggers when memory usage reaches 85 percent.'),
  ('high_traffic', 'High Traffic', 'warning', 1000000, 300, 1, 'Triggers when inbound or outbound traffic reaches 1,000,000 bps.')
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  severity = VALUES(severity),
  threshold_value = VALUES(threshold_value),
  cooldown_seconds = VALUES(cooldown_seconds),
  is_enabled = VALUES(is_enabled),
  description = VALUES(description);

INSERT INTO devices (name, ip_address, port, snmp_version, community, profile, device_type, vendor, preferred_interface, is_active)
VALUES
  ('Docker SNMP Device 1', 'snmp_device_1', 161, '2c', 'public', 'docker_snmp', 'virtual', 'net-snmp', 'eth0', 1),
  ('Local Test Device 1611', '127.0.0.1', 1611, '2c', 'public', 'docker_snmp', 'virtual', 'net-snmp', 'eth0', 0),
  ('Local Test Device 1612', '127.0.0.1', 1612, '2c', 'public', 'docker_snmp', 'virtual', 'net-snmp', 'eth0', 0),
  ('Local Test Device 1613', '127.0.0.1', 1613, '2c', 'public', 'docker_snmp', 'virtual', 'net-snmp', 'eth0', 0),
  ('MikroTik Router', '192.168.88.1', 161, '2c', 'public', 'mikrotik', 'router', 'MikroTik', 'ether1', 0)
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  snmp_version = VALUES(snmp_version),
  community = VALUES(community),
  profile = VALUES(profile),
  device_type = VALUES(device_type),
  vendor = VALUES(vendor),
  preferred_interface = VALUES(preferred_interface),
  is_active = VALUES(is_active);

INSERT INTO system_settings (setting_key, setting_value, value_type, description)
VALUES
  ('polling_interval_seconds', '5', 'number', 'SNMP poller interval in seconds.'),
  ('cpu_threshold_percent', '85', 'number', 'Default CPU alert threshold percentage.'),
  ('memory_threshold_percent', '85', 'number', 'Default memory alert threshold percentage.'),
  ('traffic_threshold_bps', '1000000', 'number', 'Default traffic alert threshold in bits per second.'),
  ('alert_cooldown_seconds', '300', 'number', 'Alert cooldown before retriggering the same rule.'),
  ('device_metrics_retention_days', '7', 'number', 'Retention period for raw device metrics.'),
  ('sms_provider', 'mock', 'string', 'SMS provider mode.'),
  ('sms_api_url', 'http://sms-gateway-mock:8090/api/messages', 'string', 'SMS gateway API endpoint.'),
  ('sms_recipients', '+639170000000,+639180000000', 'string', 'Fallback comma-separated SMS recipients.'),
  ('sms_iprogsms_api_token', '', 'string', 'iProgSMS API token.'),
  ('sms_iprogsms_provider', '0', 'number', 'iProgSMS provider route number: 0, 1, or 2.')
ON DUPLICATE KEY UPDATE
  setting_value = VALUES(setting_value),
  value_type = VALUES(value_type),
  description = VALUES(description);
