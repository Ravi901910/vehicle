import json
from sqlalchemy.orm import Session
from .database import SessionLocal, engine
from . import models, auth
from datetime import datetime, timedelta

def seed():
    print("Dropping all tables...")
    models.Base.metadata.drop_all(bind=engine)
    print("Creating all tables...")
    models.Base.metadata.create_all(bind=engine)
    
    db = SessionLocal()
    
    # 1. Create Users
    print("Seeding users...")
    users = [
        {"email": "customer@example.com", "password": "password123", "fullname": "John Customer", "role": "customer"},
        {"email": "admin@example.com", "password": "adminpassword", "fullname": "Alice Admin", "role": "admin"},
        {"email": "fleet@example.com", "password": "fleetpassword", "fullname": "Bob Fleet", "role": "fleet_manager"},
    ]
    
    for u in users:
        hashed_password = auth.get_password_hash(u["password"])
        db_user = models.User(
            email=u["email"],
            hashed_password=hashed_password,
            fullname=u["fullname"],
            role=u["role"]
        )
        db.add(db_user)
    
    # 2. Premium Fleet Data (25+ Vehicles)
    print("Seeding premium fleet...")
    fleet_data = [
        {
            "make": "Lamborghini", "model": "Aventador SVJ", "year": 2023, "type": "Supercar",
            "price_per_day": 2500, "fuel_type": "Gasoline", "transmission": "Automatic", "seats": 2,
            "hp": 770, "top_speed": "217 mph", "acceleration": "2.8s (0-60)",
            "image_url": "https://images.unsplash.com/photo-1544636331-e268592033c2",
            "description": "The pinnacle of Italian engineering, featuring an naturally aspirated V12.",
            "features": json.dumps(["Active Aero", "V12 Engine", "Carbon Fiber Chassis", "AWD"])
        },
        {
            "make": "Ferrari", "model": "SF90 Stradale", "year": 2023, "type": "Supercar",
            "price_per_day": 2800, "fuel_type": "Hybrid", "transmission": "Automatic", "seats": 2,
            "hp": 1000, "top_speed": "211 mph", "acceleration": "2.5s (0-60)",
            "image_url": "https://images.unsplash.com/photo-1592198084033-aade902d1aae",
            "description": "A hybrid masterpiece that redefines performance with triple electric motors.",
            "features": json.dumps(["Hybrid Tech", "AWD", "eManettino", "Carbon Ceramics"])
        },
        {
            "make": "Porsche", "model": "911 GT3 RS", "year": 2024, "type": "Supercar",
            "price_per_day": 1500, "fuel_type": "Gasoline", "transmission": "PDK", "seats": 2,
            "hp": 518, "top_speed": "184 mph", "acceleration": "3.0s (0-60)",
            "image_url": "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e",
            "description": "The ultimate track weapon for the road, precision-engineered for downforce.",
            "features": json.dumps(["DRS", "Rear-Wheel Steering", "N/A Flat-Six"])
        },
        {
            "make": "Rolls-Royce", "model": "Ghost Black Badge", "year": 2023, "type": "Luxury",
            "price_per_day": 2200, "fuel_type": "Gasoline", "transmission": "Automatic", "seats": 5,
            "hp": 591, "top_speed": "155 mph", "acceleration": "4.5s (0-60)",
            "image_url": "https://images.unsplash.com/photo-1544636331-e268592033c2",
            "description": "The purest expression of luxury, providing a 'Magic Carpet Ride' experience.",
            "features": json.dumps(["Starlight Headliner", "Planar Suspension", "Whisper-Quiet Cabin"])
        },
        {
            "make": "Bentley", "model": "Bentayga Azure", "year": 2023, "type": "SUV",
            "price_per_day": 900, "fuel_type": "Gasoline", "transmission": "Automatic", "seats": 5,
            "hp": 542, "top_speed": "180 mph", "acceleration": "4.4s (0-60)",
            "image_url": "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb",
            "description": "Unmatched luxury meets all-terrain capability in the ultimate grand touring SUV.",
            "features": json.dumps(["V8 Engine", "Quilted Leather", "AWD", "Adaptive Air Suspension"])
        },
        {
            "make": "Lamborghini", "model": "Urus Performante", "year": 2023, "type": "SUV",
            "price_per_day": 1200, "fuel_type": "Gasoline", "transmission": "Automatic", "seats": 5,
            "hp": 657, "top_speed": "190 mph", "acceleration": "3.3s (0-60)",
            "image_url": "https://images.unsplash.com/photo-1520031441872-265e4ff70366",
            "description": "The soul of a supercar with the functionality of an SUV.",
            "features": json.dumps(["Carbon Hood", "Titanium Exhaust", "Rally Mode"])
        },
        {
            "make": "Tesla", "model": "Model S Plaid", "year": 2024, "type": "Electric",
            "price_per_day": 450, "fuel_type": "Electric", "transmission": "Automatic", "seats": 5,
            "hp": 1020, "top_speed": "200 mph", "acceleration": "1.99s (0-60)",
            "image_url": "https://images.unsplash.com/photo-1617788138017-80ad40651399",
            "description": "Experience the fastest-accelerating production car ever built.",
            "features": json.dumps(["Tri-Motor AWD", "Autopilot", "Yoke Steering", "Gaming Console"])
        },
        {
            "make": "Lucid", "model": "Air Sapphire", "year": 2024, "type": "Electric",
            "price_per_day": 800, "fuel_type": "Electric", "transmission": "Automatic", "seats": 5,
            "hp": 1234, "top_speed": "205 mph", "acceleration": "1.89s (0-60)",
            "image_url": "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6",
            "description": "The world's most powerful electric sedan, blending tech with luxury.",
            "features": json.dumps(["Three-Motor Powertrain", "Carbon-Ceramic Brakes", "500+ mile Range"])
        },
        {
            "make": "BMW", "model": "M8 Competition", "year": 2023, "type": "Luxury",
            "price_per_day": 650, "fuel_type": "Gasoline", "transmission": "Automatic", "seats": 4,
            "hp": 617, "top_speed": "190 mph", "acceleration": "3.0s (0-60)",
            "image_url": "https://images.unsplash.com/photo-1580273916550-e323be2ae537",
            "description": "Luxury meets raw performance in BMW's flagship grand tourer.",
            "features": json.dumps(["M xDrive", "Carbon Core", "Harman Kardon Audio"])
        },
        {
            "make": "Mercedes-AMG", "model": "GT 63 S", "year": 2023, "type": "Luxury",
            "price_per_day": 750, "fuel_type": "Gasoline", "transmission": "Automatic", "seats": 4,
            "hp": 630, "top_speed": "196 mph", "acceleration": "3.1s (0-60)",
            "image_url": "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8",
            "description": "Combining supercar performance with four-seater comfort.",
            "features": json.dumps(["AMG Performance AWD", "Drafting Logic", "Burmester Surround"])
        },
        {
            "make": "Ducati", "model": "Panigale V4 R", "year": 2024, "type": "Bike",
            "price_per_day": 350, "fuel_type": "Gasoline", "transmission": "Manual", "seats": 1,
            "hp": 218, "top_speed": "186 mph", "acceleration": "2.9s (0-60)",
            "image_url": "https://images.unsplash.com/photo-1568772585407-9ea6093634c4",
            "description": "Born on the track, built for the road. Pure racing DNA.",
            "features": json.dumps(["Öhlins Suspension", "Brembo Stylema", "Carbon Wings"])
        },
        {
            "make": "Kawasaki", "model": "Ninja H2 Carbon", "year": 2023, "type": "Bike",
            "price_per_day": 400, "fuel_type": "Gasoline", "transmission": "Manual", "seats": 1,
            "hp": 228, "top_speed": "209 mph", "acceleration": "2.6s (0-60)",
            "image_url": "https://images.unsplash.com/photo-1449495169669-7b118f960237",
            "description": "The world's only supercharged production motorcycle.",
            "features": json.dumps(["Supercharged Engine", "KYB Suspension", "Carbon Fairing"])
        },
        {
            "make": "Porsche", "model": "911 Carrera (1995)", "year": 1995, "type": "Luxury",
            "price_per_day": 500, "fuel_type": "Gasoline", "transmission": "Manual", "seats": 4,
            "hp": 270, "top_speed": "168 mph", "acceleration": "5.2s (0-60)",
            "image_url": "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
            "description": "The last of the air-cooled 911s. A purist's dream.",
            "features": json.dumps(["Air-Cooled Engine", "Classic Styling", "Manual Box"])
        },
        {
            "make": "Jaguar", "model": "E-Type Series I", "year": 1967, "type": "Luxury",
            "price_per_day": 850, "fuel_type": "Gasoline", "transmission": "Manual", "seats": 2,
            "hp": 265, "top_speed": "150 mph", "acceleration": "6.3s (0-60)",
            "image_url": "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d",
            "description": "The most beautiful car ever made, as per Enzo Ferrari.",
            "features": json.dumps(["Concours Condition", "Wooden Steering Wheel", "V12 Engine"])
        },
        {
            "make": "Mercedes-AMG", "model": "G 63", "year": 2024, "type": "SUV",
            "price_per_day": 800, "fuel_type": "Gasoline", "transmission": "Automatic", "seats": 5,
            "hp": 577, "top_speed": "137 mph", "acceleration": "4.5s (0-60)",
            "image_url": "https://images.unsplash.com/photo-1520031441872-265e4ff70366",
            "description": "The ultimate off-road icon, redefined with AMG performance.",
            "features": json.dumps(["Distronic", "Massage Seats", "Side-Pipe Exhaust"])
        },
        {
            "make": "Land Rover", "model": "Range Rover SV", "year": 2024, "type": "SUV",
            "price_per_day": 750, "fuel_type": "Hybrid", "transmission": "Automatic", "seats": 5,
            "hp": 606, "top_speed": "162 mph", "acceleration": "4.3s (0-60)",
            "image_url": "https://images.unsplash.com/photo-1606152424161-584988e00196",
            "description": "The pinnacle of British luxury SUVs.",
            "features": json.dumps(["Executive Seating", "Meridian Sound", "Terrain Response 2"])
        },
        {
            "make": "Audi", "model": "RS e-tron GT", "year": 2024, "type": "Electric",
            "price_per_day": 550, "fuel_type": "Electric", "transmission": "Automatic", "seats": 4,
            "hp": 637, "top_speed": "155 mph", "acceleration": "3.1s (0-60)",
            "image_url": "https://images.unsplash.com/photo-1614200187524-dc4b892acf16",
            "description": "The future of grand touring. Silent power.",
            "features": json.dumps(["Quattro AWD", "Matrix LED", "Sports Sound"])
        },
        {
            "make": "Porsche", "model": "Taycan Turbo GT", "year": 2024, "type": "Electric",
            "price_per_day": 900, "fuel_type": "Electric", "transmission": "Automatic", "seats": 4,
            "hp": 1019, "top_speed": "190 mph", "acceleration": "2.1s (0-60)",
            "image_url": "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e",
            "description": "Porsche performance, electrified to an extreme degree.",
            "features": json.dumps(["Active Ride", "Attack Mode", "Ceramic Brakes"])
        },
        {
            "make": "Aston Martin", "model": "DB12", "year": 2024, "type": "Luxury",
            "price_per_day": 1200, "fuel_type": "Gasoline", "transmission": "Automatic", "seats": 4,
            "hp": 671, "top_speed": "202 mph", "acceleration": "3.5s (0-60)",
            "image_url": "https://images.unsplash.com/photo-1592198084033-aade902d1aae",
            "description": "The world's first Super Tourer. Bold and elegant.",
            "features": json.dumps(["Hand-crafted Leather", "V8 Biturbo", "Bowers & Wilkins"])
        },
        {
            "make": "McLaren", "model": "750S", "year": 2024, "type": "Supercar",
            "price_per_day": 1800, "fuel_type": "Gasoline", "transmission": "Automatic", "seats": 2,
            "hp": 740, "top_speed": "206 mph", "acceleration": "2.7s (0-60)",
            "image_url": "https://images.unsplash.com/photo-1592198084033-aade902d1aae",
            "description": "Lightweight, relentless, and perfectly balanced.",
            "features": json.dumps(["Carbon Fiber Monocage", "Active Rear Wing", "Launch Control"])
        },
        {
            "make": "Ferrari", "model": "Roma", "year": 2023, "type": "Supercar",
            "price_per_day": 1100, "fuel_type": "Gasoline", "transmission": "Automatic", "seats": 4,
            "hp": 612, "top_speed": "199 mph", "acceleration": "3.4s (0-60)",
            "image_url": "https://images.unsplash.com/photo-1583445013765-d1c20ecf6bc2",
            "description": "La Nuova Dolce Vita. Timeless design.",
            "features": json.dumps(["V8 Turbo", "8-speed DCT", "Passenger Display"])
        },
        {
            "make": "BMW", "model": "S 1000 RR", "year": 2024, "type": "Bike",
            "price_per_day": 250, "fuel_type": "Gasoline", "transmission": "Manual", "seats": 1,
            "hp": 205, "top_speed": "188 mph", "acceleration": "3.1s (0-60)",
            "image_url": "https://images.unsplash.com/photo-1558981806-ec527fa84c39",
            "description": "The absolute benchmark for super sports motorcycles.",
            "features": json.dumps(["M Package", "Pro Riding Modes", "Dynamic Damping"])
        },
        {
            "make": "Yamaha", "model": "YZF-R1M", "year": 2023, "type": "Bike",
            "price_per_day": 280, "fuel_type": "Gasoline", "transmission": "Manual", "seats": 1,
            "hp": 200, "top_speed": "186 mph", "acceleration": "2.9s (0-60)",
            "image_url": "https://images.unsplash.com/photo-1568772585407-9ea6093634c4",
            "description": "The closest thing to a MotoGP bike for civilian riders.",
            "features": json.dumps(["Carbon bodywork", "Electronic Suspension", "GPS Datalogger"])
        },
        {
            "make": "Harley-Davidson", "model": "Low Rider ST", "year": 2024, "type": "Bike",
            "price_per_day": 200, "fuel_type": "Gasoline", "transmission": "Manual", "seats": 1,
            "hp": 103, "top_speed": "120 mph", "acceleration": "4.2s (0-60)",
            "image_url": "https://images.unsplash.com/photo-1558981403-c5f9899a28bc",
            "description": "West Coast performance style meets V-twin muscle.",
            "features": json.dumps(["Milwaukee-Eight 117", "Heavy Breather intake", "Rockford Fosgate Audio"])
        },
        {
            "make": "Triumph", "model": "Rocket 3 R", "year": 2024, "type": "Bike",
            "price_per_day": 300, "fuel_type": "Gasoline", "transmission": "Manual", "seats": 2,
            "hp": 165, "top_speed": "140 mph", "acceleration": "2.7s (0-60)",
            "image_url": "https://images.unsplash.com/photo-1558981403-c5f9899a28bc",
            "description": "The world's largest production motorcycle engine.",
            "features": json.dumps(["2500cc Engine", "Brembo Stylema", "Cornering ABS"])
        },
        {
            "make": "Tesla", "model": "Roadster", "year": 2025, "type": "Electric",
            "price_per_day": 1500, "fuel_type": "Electric", "transmission": "Automatic", "seats": 4,
            "hp": 1200, "top_speed": "250+ mph", "acceleration": "1.9s (0-60)",
            "image_url": "https://images.unsplash.com/photo-1560958089-b8a1929cea89",
            "description": "The quickest car in the world.",
            "features": json.dumps(["SpaceX Package", "Glass Roof", "Base AWD"])
        }
    ]
    
    for v in fleet_data:
        db_v = models.Vehicle(**v)
        db.add(db_v)
            
    db.commit()
    print(f"Database upgraded with {len(fleet_data)} luxury vehicles!")
    db.close()

if __name__ == "__main__":
    seed()
