from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from typing import Optional
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from datetime import timedelta
from . import models, schemas, database, auth

# Initialize DB
models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="Vehicle Rental Management API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to the V-RENT Advanced Luxury API", "docs": "/docs", "status": "online"}

@app.post("/token", response_model=schemas.Token)
async def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(database.get_db)):
    user = db.query(models.User).filter(models.User.email == form_data.username).first()
    if not user or not auth.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token_expires = timedelta(minutes=auth.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = auth.create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

@app.post("/signup", response_model=schemas.User)
async def create_user(user: schemas.UserCreate, db: Session = Depends(database.get_db)):
    db_user = db.query(models.User).filter(models.User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = auth.get_password_hash(user.password)
    db_user = models.User(
        email=user.email,
        hashed_password=hashed_password,
        fullname=user.fullname,
        role=user.role
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

@app.get("/users/me", response_model=schemas.User)
async def read_users_me(current_user: models.User = Depends(auth.get_current_active_user)):
    return current_user

# Vehicles
@app.get("/vehicles", response_model=list[schemas.Vehicle])
def get_vehicles(
    type: Optional[str] = None, 
    fuel: Optional[str] = None, 
    min_price: Optional[float] = None, 
    max_price: Optional[float] = None, 
    db: Session = Depends(database.get_db)
):
    query = db.query(models.Vehicle)
    if type:
        query = query.filter(models.Vehicle.type == type)
    if fuel:
        query = query.filter(models.Vehicle.fuel_type == fuel)
    if min_price:
        query = query.filter(models.Vehicle.price_per_day >= min_price)
    if max_price:
        query = query.filter(models.Vehicle.price_per_day <= max_price)
    return query.all()

@app.post("/vehicles", response_model=schemas.Vehicle)
def add_vehicle(vehicle: schemas.VehicleCreate, current_user: models.User = Depends(auth.get_admin_user), db: Session = Depends(database.get_db)):
    db_vehicle = models.Vehicle(**vehicle.dict())
    db.add(db_vehicle)
    db.commit()
    db.refresh(db_vehicle)
    return db_vehicle

@app.put("/vehicles/{vehicle_id}/status")
def update_vehicle_status(vehicle_id: int, status_update: str, current_user: models.User = Depends(auth.get_fleet_manager), db: Session = Depends(database.get_db)):
    db_vehicle = db.query(models.Vehicle).filter(models.Vehicle.id == vehicle_id).first()
    if not db_vehicle:
        raise HTTPException(status_code=404, detail="Vehicle not found")
    db_vehicle.status = status_update
    db.commit()
    return db_vehicle

# Bookings
@app.post("/bookings", response_model=schemas.Booking)
def create_booking(booking: schemas.BookingCreate, current_user: models.User = Depends(auth.get_current_active_user), db: Session = Depends(database.get_db)):
    vehicle = db.query(models.Vehicle).filter(models.Vehicle.id == booking.vehicle_id).first()
    if not vehicle or vehicle.status != "available":
        raise HTTPException(status_code=400, detail="Vehicle not available")
    
    # Calculate price
    days = (booking.end_date - booking.start_date).days or 1
    total_price = vehicle.price_per_day * days
    
    db_booking = models.Booking(
        **booking.dict(),
        user_id=current_user.id,
        total_price=total_price,
        status="pending"
    )
    db.add(db_booking)
    # Mocking status change for vehicle
    vehicle.status = "rented"
    db.commit()
    db.refresh(db_booking)
    return db_booking

@app.get("/bookings/me", response_model=list[schemas.Booking])
def get_my_bookings(current_user: models.User = Depends(auth.get_current_active_user), db: Session = Depends(database.get_db)):
    return db.query(models.Booking).filter(models.Booking.user_id == current_user.id).all()

# Maintenance
@app.post("/maintenance", response_model=schemas.Maintenance)
def add_maintenance_log(log: schemas.MaintenanceCreate, current_user: models.User = Depends(auth.get_fleet_manager), db: Session = Depends(database.get_db)):
    db_log = models.MaintenanceLog(**log.dict())
    db.add(db_log)
    
    # Optionally update vehicle status to maintenance
    vehicle = db.query(models.Vehicle).filter(models.Vehicle.id == log.vehicle_id).first()
    if vehicle:
        vehicle.status = "maintenance"
    
    db.commit()
    db.refresh(db_log)
    return db_log
