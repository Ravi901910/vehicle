from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime, Boolean
from sqlalchemy.orm import relationship
from datetime import datetime
from .database import Base

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    role = Column(String)  # customer, admin, fleet_manager
    fullname = Column(String)
    bookings = relationship("Booking", back_populates="customer")

class Vehicle(Base):
    __tablename__ = "vehicles"
    id = Column(Integer, primary_key=True, index=True)
    make = Column(String)
    model = Column(String)
    year = Column(Integer)
    image_url = Column(String)
    status = Column(String, default="available")  # available, rented, maintenance
    price_per_day = Column(Float)
    type = Column(String)  # sedan, suv, bike, etc.
    fuel_type = Column(String)  # Gas, Electric, Hybrid
    transmission = Column(String)  # Automatic, Manual
    seats = Column(Integer)
    hp = Column(Integer, nullable=True)
    top_speed = Column(String, nullable=True)
    acceleration = Column(String, nullable=True)
    description = Column(String, nullable=True)
    features = Column(String, nullable=True) # JSON string representation
    bookings = relationship("Booking", back_populates="vehicle")
    maintenance_logs = relationship("MaintenanceLog", back_populates="vehicle")

class Booking(Base):
    __tablename__ = "bookings"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    vehicle_id = Column(Integer, ForeignKey("vehicles.id"))
    start_date = Column(DateTime)
    end_date = Column(DateTime)
    status = Column(String, default="pending")  # pending, confirmed, paid, cancelled
    total_price = Column(Float)
    customer = relationship("User", back_populates="bookings")
    vehicle = relationship("Vehicle", back_populates="bookings")
    payment = relationship("Payment", uselist=False, back_populates="booking")

class Payment(Base):
    __tablename__ = "payments"
    id = Column(Integer, primary_key=True, index=True)
    booking_id = Column(Integer, ForeignKey("bookings.id"))
    amount = Column(Float)
    status = Column(String, default="completed")
    timestamp = Column(DateTime, default=datetime.utcnow)
    booking = relationship("Booking", back_populates="payment")

class MaintenanceLog(Base):
    __tablename__ = "maintenance_logs"
    id = Column(Integer, primary_key=True, index=True)
    vehicle_id = Column(Integer, ForeignKey("vehicles.id"))
    description = Column(String)
    date = Column(DateTime, default=datetime.utcnow)
    cost = Column(Float)
    vehicle = relationship("Vehicle", back_populates="maintenance_logs")

class PricingRule(Base):
    __tablename__ = "pricing_rules"
    id = Column(Integer, primary_key=True, index=True)
    vehicle_type = Column(String)
    base_price = Column(Float)
    dynamic_multiplier = Column(Float, default=1.0)
    effective_from = Column(DateTime)
    effective_to = Column(DateTime)
