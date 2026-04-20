CREATE TABLE IF NOT EXISTS server_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ts VARCHAR(20) NOT NULL,
    service VARCHAR(32) NOT NULL,
    log_level VARCHAR(8) NOT NULL,
    message TEXT
);

INSERT INTO server_logs (ts, service, log_level, message) VALUES ('2026-04-20 02:00:00', 'auth', 'INFO', 'login ok');
INSERT INTO server_logs (ts, service, log_level, message) VALUES ('2026-04-20 02:01:00', 'auth', 'WARN', 'slow query');
INSERT INTO server_logs (ts, service, log_level, message) VALUES ('2026-04-20 02:02:00', 'auth', 'ERROR', 'db timeout');
INSERT INTO server_logs (ts, service, log_level, message) VALUES ('2026-04-20 02:03:00', 'auth', 'ERROR', 'db timeout');
INSERT INTO server_logs (ts, service, log_level, message) VALUES ('2026-04-20 02:04:00', 'auth', 'ERROR', 'db timeout');
INSERT INTO server_logs (ts, service, log_level, message) VALUES ('2026-04-20 02:05:00', 'auth', 'INFO', 'recovered');
INSERT INTO server_logs (ts, service, log_level, message) VALUES ('2026-04-20 02:00:30', 'order', 'INFO', 'order created');
INSERT INTO server_logs (ts, service, log_level, message) VALUES ('2026-04-20 02:01:30', 'order', 'ERROR', 'stock shortage');
INSERT INTO server_logs (ts, service, log_level, message) VALUES ('2026-04-20 02:02:30', 'order', 'INFO', 'order created');
INSERT INTO server_logs (ts, service, log_level, message) VALUES ('2026-04-20 02:03:30', 'order', 'ERROR', 'payment failed');
INSERT INTO server_logs (ts, service, log_level, message) VALUES ('2026-04-20 02:04:30', 'order', 'ERROR', 'payment failed');
INSERT INTO server_logs (ts, service, log_level, message) VALUES ('2026-04-20 02:05:30', 'order', 'INFO', 'payment ok');
