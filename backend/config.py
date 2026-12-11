import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY', 'pozhil_environmental_conservation_secret_key_2026')
    JWT_SECRET = os.environ.get('JWT_SECRET', 'pozhil_jwt_auth_secret_key_tamilnadu_2026')
    
    # DB configuration
    DB_TYPE = os.environ.get('DB_TYPE', 'sqlite') # 'sqlite' or 'mysql'
    
    # SQLite
    SQLITE_DB_PATH = os.path.join(os.path.dirname(__file__), 'pozhil.db')
    
    # MySQL
    MYSQL_HOST = os.environ.get('MYSQL_HOST', 'localhost')
    MYSQL_USER = os.environ.get('MYSQL_USER', 'root')
    MYSQL_PASSWORD = os.environ.get('MYSQL_PASSWORD', '')
    MYSQL_DB = os.environ.get('MYSQL_DB', 'pozhil_db')
    MYSQL_PORT = int(os.environ.get('MYSQL_PORT', 3306))
    
    # Uploads
    UPLOAD_FOLDER = os.path.join(os.path.dirname(__file__), 'uploads')
    MAX_CONTENT_LENGTH = 16 * 1024 * 1024 # 16 MB
