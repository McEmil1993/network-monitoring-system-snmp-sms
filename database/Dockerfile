FROM mariadb:11.4

COPY config/my.cnf /etc/mysql/conf.d/custom.cnf
COPY seeders/001_seed_data.sql /docker-entrypoint-initdb.d/network_monitoring.sql