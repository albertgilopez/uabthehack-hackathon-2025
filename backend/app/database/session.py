from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

#postgresql://<username>:<password>@<host>:<port>/<database_name>

SQLALCHEMY_DATABASE_URL = "postgresql://postgres:uabthehack1234@localhost:5432/uabthehack"

engine = create_engine(SQLALCHEMY_DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()