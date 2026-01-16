from app.db.session import Base
from sqlalchemy import Column, String, Text

class SiteSetting(Base):
    __tablename__ = "site_settings"

    key = Column(String(50), primary_key=True, index=True)
    value = Column(Text, nullable=False) # Storing JSON as text for flexibility
    description = Column(String(200), nullable=True)
