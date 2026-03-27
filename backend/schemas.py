from pydantic import BaseModel, EmailStr
from typing import List, Optional
from datetime import datetime

class UserBase(BaseModel):
    email: EmailStr
    fullname: Optional[str] = None
    role: str

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

class VehicleBase(BaseModel):
    make: str
    model: str
    year: int
    image_url: str
    price_per_day: float
    type: str
    fuel_type: str
    transmission: str
    seats: int
    hp: Optional[int] = None
    top_speed: Optional[str] = None
    acceleration: Optional[str] = None
    description: Optional[str] = None
    features: Optional[str] = None # JSON string representation

class VehicleCreate(VehicleBase):
    pass

class Vehicle(VehicleBase):
    id: int
    status: str
    class Config:
        from_attributes = True

class BookingBase(BaseModel):
    vehicle_id: int
    start_date: datetime
    end_date: datetime

class BookingCreate(BookingBase):
    pass

class Booking(BookingBase):
    id: int
    user_id: int
    status: str
    total_price: float
    class Config:
        from_attributes = True

class PaymentBase(BaseModel):
    booking_id: int
    amount: float

class Payment(PaymentBase):
    id: int
    status: str
    timestamp: datetime
    class Config:
        from_attributes = True

class MaintenanceBase(BaseModel):
    vehicle_id: int
    description: str
    cost: float

class MaintenanceCreate(MaintenanceBase):
    pass

class Maintenance(MaintenanceBase):
    id: int
    date: datetime
    class Config:
        from_attributes = True
