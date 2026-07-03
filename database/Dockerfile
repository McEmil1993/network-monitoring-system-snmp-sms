FROM mariadb:11.4

COPY config/my.cnf /etc/mysql/conf.d/custom.cnf
COPY migrations/001_create_schema.sql /docker-entrypoint-initdb.d/001_create_schema.sql
COPY seeders/001_seed_data.sql /docker-entrypoint-initdb.d/002_seed_data.sql
