CREATE TABLE IF NOT EXISTS employees (
    id INTEGER PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    manager_id INTEGER,
    salary DECIMAL(10, 2) NOT NULL
);

INSERT INTO employees (id, name, manager_id, salary) VALUES (1, '王老板', NULL, 50000);
INSERT INTO employees (id, name, manager_id, salary) VALUES (2, '李总监', 1, 30000);
INSERT INTO employees (id, name, manager_id, salary) VALUES (3, '张经理', 1, 22000);
INSERT INTO employees (id, name, manager_id, salary) VALUES (4, '陈主管', 2, 18000);
INSERT INTO employees (id, name, manager_id, salary) VALUES (5, '刘组长', 3, 15000);
INSERT INTO employees (id, name, manager_id, salary) VALUES (6, '黄员工', 4, 9000);
INSERT INTO employees (id, name, manager_id, salary) VALUES (7, '赵员工', 5, 8000);
INSERT INTO employees (id, name, manager_id, salary) VALUES (8, '孙小新', 5, 7500);
