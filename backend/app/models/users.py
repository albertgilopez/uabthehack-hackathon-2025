import uuid
from sqlalchemy import Column, String, Boolean, Text, ForeignKey, TIMESTAMP
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from ..database import Base
from sqlalchemy.sql import func

class User(Base):
    __tablename__ = "users"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    first_name = Column(String(100), nullable=False)
    last_name = Column(String(100), nullable=False)
    email = Column(String(150), unique=True, nullable=False)
    phone = Column(String(20), nullable=False)
    password_hash = Column(String(255), nullable=False)
    role = Column(String(25), nullable=False, default='explorer')
    position = Column(String(50), nullable=False)
    institution = Column(String(50), nullable=False)
    niu = Column(String(10), unique=True)
    profile = Column(Text, nullable=False)
    cv_file_path = Column(String(255))
    other_info = Column(Text)
    team_confirmed = Column(Boolean, default=False)
    photo_release = Column(Boolean, default=False)
    privacy_agreed = Column(Boolean, default=False)
    recognize_etcs = Column(Boolean, default=False)
    created_at = Column(TIMESTAMP, server_default=func.now())
    updated_at = Column(TIMESTAMP, server_default=func.now(), onupdate=func.now())

    social_media = relationship("SocialMedia", back_populates="user", cascade="all, delete")
    dietary_info = relationship("DietaryInfo", back_populates="user", cascade="all, delete")
    emergency_contacts = relationship("EmergencyContact", back_populates="user", cascade="all, delete")


class SocialMedia(Base):
    __tablename__ = "social_media"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    platform = Column(String(20), nullable=False)
    handle = Column(String(150))

    user = relationship("User", back_populates="social_media")


class DietaryInfo(Base):
    __tablename__ = "dietary_info"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    diet_type = Column(String(50), nullable=False)
    allergies = Column(Text)
    other_diet = Column(Text)

    user = relationship("User", back_populates="dietary_info")


class EmergencyContact(Base):
    __tablename__ = "emergency_contacts"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    contact_name = Column(String(100), nullable=False)
    contact_phone = Column(String(20), nullable=False)
    needs = Column(Text)

    user = relationship("User", back_populates="emergency_contacts")