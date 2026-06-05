from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    db_host: str = "localhost"
    db_port: int = 5433
    db_name: str = "lapazurbana_travel"
    db_user: str = "postgres"
    db_pass: str = "lapazurbana12345678"

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


settings = Settings()
