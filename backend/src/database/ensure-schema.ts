import type { RowDataPacket } from 'mysql2'

import { pool } from './pool'
import { env } from '../config/env'

type CountRow = RowDataPacket & {
  total: number
  seeded: number
}

const defaultUsers = [
  {
    employeeId: 'NET-002',
    firstName: 'Carla',
    lastName: 'Santos',
    username: 'carla.santos',
    email: 'carla.santos@monitor.local',
    passwordHash: '$2b$10$mEf1r0.RsQROI4mwe9BtIuuomLLDxE1HkuiGEQP7nPFxz.7/.P/e2',
    department: 'Infrastructure',
    role: 'Network Engineer',
    status: 'active',
    location: 'Clark Hub',
    phone: '+63 917 100 1002',
    avatarColor: '#138A63',
    lastLogin: '2026-05-02 05:15:00',
    createdAt: '2025-10-08 08:00:00',
  },
  {
    employeeId: 'NET-003',
    firstName: 'Miguel',
    lastName: 'Reyes',
    username: 'miguel.reyes',
    email: 'miguel.reyes@monitor.local',
    passwordHash: '$2b$10$dL.v265qaZvTmd5Rl.U09O42o.MnE7d/eZSr8HL23IJM07LZd.QoS',
    department: 'Service Desk',
    role: 'Support Specialist',
    status: 'active',
    location: 'Cebu Branch',
    phone: '+63 917 100 1003',
    avatarColor: '#C87922',
    lastLogin: '2026-05-01 22:30:00',
    createdAt: '2025-10-21 08:00:00',
  },
  {
    employeeId: 'NET-004',
    firstName: 'Aira',
    lastName: 'Mendoza',
    username: 'aira.mendoza',
    email: 'aira.mendoza@monitor.local',
    passwordHash: '$2b$10$TejrBkCSY3NGlNfZECKRLuX0T5RHzv9xjZsKJU.t/NxOznGRafzU.',
    department: 'Security',
    role: 'Auditor',
    status: 'inactive',
    location: 'NOC Manila',
    phone: '+63 917 100 1004',
    avatarColor: '#A84E76',
    lastLogin: '2026-04-27 10:10:00',
    createdAt: '2025-11-04 08:00:00',
  },
  {
    employeeId: 'NET-005',
    firstName: 'Jared',
    lastName: 'Lim',
    username: 'jared.lim',
    email: 'jared.lim@monitor.local',
    passwordHash: '$2b$10$4mYc1KTQ2uqH7D4DDxPcJewuGi44KbgP4f6W0auZlE.MXyURmmbF2',
    department: 'Field Operations',
    role: 'Technician',
    status: 'pending',
    location: 'Davao Node',
    phone: '+63 917 100 1005',
    avatarColor: '#6B5AE0',
    lastLogin: '2026-04-29 16:00:00',
    createdAt: '2026-01-12 08:00:00',
  },
  {
    employeeId: 'NET-006',
    firstName: 'Nina',
    lastName: 'Velasco',
    username: 'nina.velasco',
    email: 'nina.velasco@monitor.local',
    passwordHash: '$2b$10$bk8CwtOViPwA5c7txE7hwu2jiJkMWCIQpdZ5vDm2p4ubL.5k3aMDy',
    department: 'Network Operations',
    role: 'Supervisor',
    status: 'active',
    location: 'Iloilo Hub',
    phone: '+63 917 100 1006',
    avatarColor: '#0F8B8D',
    lastLogin: '2026-05-02 06:48:00',
    createdAt: '2025-12-02 08:00:00',
  },
  {
    employeeId: 'NET-007',
    firstName: 'Paolo',
    lastName: 'Garcia',
    username: 'paolo.garcia',
    email: 'paolo.garcia@monitor.local',
    passwordHash: '$2b$10$Mprbda47U.MwLNsCMQ5f3O7FcHX6zhMVBnnQroIVw01./JgweBWy2',
    department: 'Infrastructure',
    role: 'Network Engineer',
    status: 'locked',
    location: 'Baguio Relay',
    phone: '+63 917 100 1007',
    avatarColor: '#B45F06',
    lastLogin: '2026-04-24 13:30:00',
    createdAt: '2025-12-15 08:00:00',
  },
  {
    employeeId: 'NET-008',
    firstName: 'Sofia',
    lastName: 'Torres',
    username: 'sofia.torres',
    email: 'sofia.torres@monitor.local',
    passwordHash: '$2b$10$jyXzm1EMkGGQQB0PcYAnYuQ9Nl0J3mmadc7ghvbQK/8.FQ6z4wPCy',
    department: 'Reporting',
    role: 'Analyst',
    status: 'active',
    location: 'NOC Manila',
    phone: '+63 917 100 1008',
    avatarColor: '#8A63D2',
    lastLogin: '2026-05-01 18:05:00',
    createdAt: '2026-01-22 08:00:00',
  },
]

async function createIndexIfMissing(tableName: string, indexName: string, createSql: string) {
  const [rows] = await pool.query<RowDataPacket[]>(
    `SELECT 1
     FROM information_schema.statistics
     WHERE table_schema = DATABASE() AND table_name = ? AND index_name = ?
     LIMIT 1`,
    [tableName, indexName],
  )

  if (rows.length === 0) {
    await pool.query(createSql)
  }
}

export async function ensureSchema() {
  const softDeleteStatements = [
    `ALTER TABLE users ADD COLUMN IF NOT EXISTS deleted_at DATETIME NULL AFTER updated_at`,
    `ALTER TABLE devices ADD COLUMN IF NOT EXISTS deleted_at DATETIME NULL AFTER updated_at`,
    `ALTER TABLE device_metrics ADD COLUMN IF NOT EXISTS deleted_at DATETIME NULL AFTER created_at`,
    `ALTER TABLE alert_rules ADD COLUMN IF NOT EXISTS deleted_at DATETIME NULL AFTER updated_at`,
    `ALTER TABLE alerts ADD COLUMN IF NOT EXISTS deleted_at DATETIME NULL AFTER updated_at`,
    `ALTER TABLE sms_logs ADD COLUMN IF NOT EXISTS deleted_at DATETIME NULL AFTER created_at`,
  ]

  for (const statement of softDeleteStatements) {
    await pool.query(statement)
  }

  const userAlterStatements = [
    `ALTER TABLE users ADD COLUMN IF NOT EXISTS employee_id VARCHAR(50) NULL AFTER id`,
    `ALTER TABLE users ADD COLUMN IF NOT EXISTS first_name VARCHAR(100) NULL AFTER employee_id`,
    `ALTER TABLE users ADD COLUMN IF NOT EXISTS last_name VARCHAR(100) NULL AFTER first_name`,
    `ALTER TABLE users ADD COLUMN IF NOT EXISTS email VARCHAR(150) NULL AFTER username`,
    `ALTER TABLE users ADD COLUMN IF NOT EXISTS department VARCHAR(100) NULL AFTER password_hash`,
    `ALTER TABLE users ADD COLUMN IF NOT EXISTS status ENUM('active', 'inactive', 'pending', 'locked') NULL DEFAULT 'active' AFTER role`,
    `ALTER TABLE users ADD COLUMN IF NOT EXISTS location VARCHAR(150) NULL AFTER status`,
    `ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar_color VARCHAR(20) NULL AFTER phone_number`,
    `ALTER TABLE users ADD COLUMN IF NOT EXISTS last_login DATETIME NULL AFTER avatar_color`,
  ]

  for (const statement of userAlterStatements) {
    await pool.query(statement)
  }

  const deviceAlterStatements = [
    `ALTER TABLE devices ADD COLUMN IF NOT EXISTS device_type VARCHAR(50) NOT NULL DEFAULT 'router' AFTER profile`,
    `ALTER TABLE devices ADD COLUMN IF NOT EXISTS vendor VARCHAR(100) NULL AFTER device_type`,
    `ALTER TABLE devices ADD COLUMN IF NOT EXISTS preferred_interface VARCHAR(150) NULL AFTER vendor`,
    `ALTER TABLE device_metrics ADD COLUMN IF NOT EXISTS cpu_usage_percent DOUBLE NULL AFTER uptime_seconds`,
    `ALTER TABLE device_metrics ADD COLUMN IF NOT EXISTS memory_usage_percent DOUBLE NULL AFTER cpu_usage_percent`,
  ]

  for (const statement of deviceAlterStatements) {
    await pool.query(statement)
  }

  const alertAlterStatements = [
    `ALTER TABLE alerts MODIFY COLUMN status ENUM('open', 'acknowledged', 'resolved') NOT NULL DEFAULT 'open'`,
    `ALTER TABLE alerts ADD COLUMN IF NOT EXISTS acknowledged_at DATETIME NULL AFTER triggered_at`,
    `ALTER TABLE alerts ADD COLUMN IF NOT EXISTS acknowledged_by_user_id INT UNSIGNED NULL AFTER acknowledged_at`,
  ]

  for (const statement of alertAlterStatements) {
    await pool.query(statement)
  }

  await pool.query(
    `CREATE TABLE IF NOT EXISTS audit_logs (
      id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      user_id INT UNSIGNED NULL,
      username VARCHAR(100) NULL,
      category VARCHAR(50) NOT NULL,
      action VARCHAR(100) NOT NULL,
      entity_type VARCHAR(100) NULL,
      entity_id VARCHAR(100) NULL,
      description TEXT NOT NULL,
      metadata_json JSON NULL,
      ip_address VARCHAR(100) NULL,
      user_agent TEXT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      deleted_at DATETIME NULL,
      CONSTRAINT fk_audit_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
      INDEX idx_audit_created_at (created_at),
      INDEX idx_audit_user_created (user_id, created_at),
      INDEX idx_audit_category_action (category, action)
    )`,
  )

  await pool.query(
    `CREATE TABLE IF NOT EXISTS system_settings (
      setting_key VARCHAR(100) PRIMARY KEY,
      setting_value TEXT NOT NULL,
      value_type ENUM('string', 'number', 'boolean') NOT NULL DEFAULT 'string',
      description TEXT NULL,
      updated_by_user_id INT UNSIGNED NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      deleted_at DATETIME NULL,
      CONSTRAINT fk_settings_updated_by FOREIGN KEY (updated_by_user_id) REFERENCES users(id) ON DELETE SET NULL
    )`,
  )

  const defaultSettings = [
    ['polling_interval_seconds', '5', 'number', 'SNMP poller interval in seconds.'],
    ['cpu_threshold_percent', '85', 'number', 'Default CPU alert threshold percentage.'],
    ['memory_threshold_percent', '85', 'number', 'Default memory alert threshold percentage.'],
    ['traffic_threshold_bps', '1000000', 'number', 'Default traffic alert threshold in bits per second.'],
    ['alert_cooldown_seconds', '300', 'number', 'Alert cooldown before retriggering the same rule.'],
    ['device_metrics_retention_days', String(env.deviceMetricsRetentionDays), 'number', 'Retention period for raw device metrics.'],
    ['sms_provider', env.smsProvider, 'string', 'SMS provider mode.'],
    ['sms_api_url', env.smsApiUrl, 'string', 'SMS gateway API endpoint.'],
    ['sms_recipients', env.smsRecipients.join(','), 'string', 'Fallback comma-separated SMS recipients.'],
    ['sms_iprogsms_api_token', env.smsIprogsmsApiToken, 'string', 'iProgSMS API token.'],
    ['sms_iprogsms_provider', String(env.smsIprogsmsProvider), 'number', 'iProgSMS provider route number: 0, 1, or 2.'],
  ]

  for (const setting of defaultSettings) {
    await pool.execute(
      `INSERT INTO system_settings (setting_key, setting_value, value_type, description)
       VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         value_type = VALUES(value_type),
         description = VALUES(description)`,
      setting,
    )
  }

  await createIndexIfMissing(
    'alerts',
    'idx_alerts_acknowledged_by',
    'CREATE INDEX idx_alerts_acknowledged_by ON alerts (acknowledged_by_user_id)',
  )

  await pool.query(
    `UPDATE devices
     SET device_type = CASE
         WHEN profile = 'docker_snmp' THEN 'virtual'
         WHEN profile = 'mikrotik' THEN 'router'
         ELSE 'router'
       END
     WHERE device_type IS NULL OR device_type = ''`,
  )

  await pool.query(
    `UPDATE devices
     SET vendor = CASE
         WHEN profile = 'docker_snmp' THEN 'net-snmp'
         WHEN profile = 'mikrotik' THEN 'MikroTik'
         ELSE 'Generic'
       END
     WHERE vendor IS NULL OR vendor = ''`,
  )

  await pool.query(
    `UPDATE devices
     SET preferred_interface = CASE
         WHEN profile = 'docker_snmp' THEN 'eth0'
         WHEN profile = 'mikrotik' THEN 'ether1'
         ELSE preferred_interface
       END
     WHERE preferred_interface IS NULL OR preferred_interface = ''`,
  )

  await pool.query(
    `UPDATE users
     SET
       first_name = CASE
         WHEN first_name IS NULL OR first_name = '' THEN SUBSTRING_INDEX(TRIM(full_name), ' ', 1)
         ELSE first_name
       END,
       last_name = CASE
         WHEN last_name IS NULL OR last_name = '' THEN
           CASE
             WHEN TRIM(full_name) LIKE '% %' THEN TRIM(SUBSTRING(TRIM(full_name), LENGTH(SUBSTRING_INDEX(TRIM(full_name), ' ', 1)) + 1))
             ELSE 'User'
           END
         ELSE last_name
       END,
       email = CASE
         WHEN email IS NULL OR email = '' THEN CONCAT(username, '@monitor.local')
         ELSE email
       END,
       department = COALESCE(NULLIF(department, ''), 'Network Operations'),
       status = COALESCE(status, 'active'),
       location = COALESCE(NULLIF(location, ''), 'NOC Manila'),
       phone_number = COALESCE(NULLIF(phone_number, ''), '+639170000000'),
       avatar_color = COALESCE(NULLIF(avatar_color, ''), '#3481c2'),
       employee_id = CASE
         WHEN employee_id IS NULL OR employee_id = '' THEN CONCAT('USR-', LPAD(id, 3, '0'))
         ELSE employee_id
       END,
       full_name = CONCAT(
         COALESCE(NULLIF(first_name, ''), SUBSTRING_INDEX(TRIM(full_name), ' ', 1)),
         ' ',
         COALESCE(
           NULLIF(last_name, ''),
           CASE
             WHEN TRIM(full_name) LIKE '% %' THEN TRIM(SUBSTRING(TRIM(full_name), LENGTH(SUBSTRING_INDEX(TRIM(full_name), ' ', 1)) + 1))
             ELSE 'User'
           END
         )
       )`,
  )

  await pool.query(
    `UPDATE users
     SET employee_id = 'NET-001',
         first_name = 'Felix',
         last_name = 'Ramos',
         full_name = 'Felix Ramos',
         username = 'admin',
         email = 'felix.ramos@monitor.local',
         password_hash = '$2b$10$d3d92LHlQYJwaJAPiE.aR.5PyTV1itJ4NtOBnc9bwgVR18pN9kmRu',
         department = 'Network Operations',
         role = 'Administrator',
         status = 'active',
         location = 'NOC Manila',
         phone_number = '+63 917 100 1001',
         avatar_color = '#356FD9',
         last_login = '2026-05-02 07:40:00'
     WHERE username = 'admin' AND (employee_id = 'USR-001' OR employee_id IS NULL OR employee_id = '')`,
  )

  await createIndexIfMissing('users', 'uq_users_employee_id', 'CREATE UNIQUE INDEX uq_users_employee_id ON users (employee_id)')
  await createIndexIfMissing('users', 'uq_users_email', 'CREATE UNIQUE INDEX uq_users_email ON users (email)')
  await createIndexIfMissing(
    'device_metrics',
    'idx_device_metrics_device_active',
    'CREATE INDEX idx_device_metrics_device_active ON device_metrics (device_id, deleted_at, recorded_at)',
  )
  await createIndexIfMissing(
    'device_metrics',
    'idx_device_metrics_recorded_at',
    'CREATE INDEX idx_device_metrics_recorded_at ON device_metrics (recorded_at, deleted_at)',
  )

  await pool.execute(
    `INSERT INTO alert_rules (rule_key, name, severity, threshold_value, cooldown_seconds, is_enabled, description)
     VALUES ('high_cpu', 'High CPU Usage', 'warning', 85, 300, 1, 'Triggers when CPU usage reaches 85 percent.')
     ON DUPLICATE KEY UPDATE
       name = VALUES(name),
       severity = VALUES(severity),
       threshold_value = VALUES(threshold_value),
       cooldown_seconds = VALUES(cooldown_seconds),
       is_enabled = VALUES(is_enabled),
       description = VALUES(description)`,
  )

  await pool.execute(
    `INSERT INTO alert_rules (rule_key, name, severity, threshold_value, cooldown_seconds, is_enabled, description)
     VALUES ('high_memory', 'High Memory Usage', 'warning', 85, 300, 1, 'Triggers when memory usage reaches 85 percent.')
     ON DUPLICATE KEY UPDATE
       name = VALUES(name),
       severity = VALUES(severity),
       threshold_value = VALUES(threshold_value),
       cooldown_seconds = VALUES(cooldown_seconds),
       is_enabled = VALUES(is_enabled),
       description = VALUES(description)`,
  )

  const [[countRow]] = await pool.query<CountRow[]>(
    `SELECT COUNT(*) AS total,
            SUM(CASE WHEN employee_id LIKE 'NET-%' THEN 1 ELSE 0 END) AS seeded
     FROM users
     WHERE deleted_at IS NULL`,
  )

  if (countRow.total <= 1 || countRow.seeded === 0) {
    for (const user of defaultUsers) {
      await pool.execute(
        `INSERT IGNORE INTO users
         (employee_id, first_name, last_name, full_name, username, email, password_hash, department, role, status, location, phone_number, avatar_color, last_login, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          user.employeeId,
          user.firstName,
          user.lastName,
          `${user.firstName} ${user.lastName}`,
          user.username,
          user.email,
          user.passwordHash,
          user.department,
          user.role,
          user.status,
          user.location,
          user.phone,
          user.avatarColor,
          user.lastLogin,
          user.createdAt,
        ],
      )
    }
  }
}
