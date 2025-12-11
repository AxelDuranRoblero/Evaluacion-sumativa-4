import pymysql

pymysql.install_as_MySQLdb()

# Solución para versión de PyMySQL
pymysql.version_info = (2, 2, 1, "final", 0)