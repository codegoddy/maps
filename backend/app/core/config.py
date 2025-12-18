"""
Application configuration settings.
Loads environment variables using pydantic-settings.
"""

from pydantic_settings import BaseSettings
from functools import lru_cache


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""
    
    # Application
    app_name: str = "Road Management API"
    debug: bool = False
    
    # Supabase
    supabase_url: str
    supabase_key: str
    
    # Database (Direct PostgreSQL)
    database_user: str
    database_password: str
    database_host: str
    database_port: int = 6543
    database_name: str = "postgres"
    
    # CORS
    cors_origins: str = "http://localhost:3000"
    
    @property
    def database_url(self) -> str:
        """Construct the async database URL."""
        return (
            f"postgresql+asyncpg://{self.database_user}:{self.database_password}"
            f"@{self.database_host}:{self.database_port}/{self.database_name}"
        )
    
    @property
    def cors_origins_list(self) -> list[str]:
        """Parse CORS origins from comma-separated string."""
        return [origin.strip() for origin in self.cors_origins.split(",")]
    
    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


@lru_cache
def get_settings() -> Settings:
    """Get cached settings instance."""
    return Settings()


settings = get_settings()
