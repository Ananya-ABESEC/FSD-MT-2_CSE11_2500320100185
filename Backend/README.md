# Hotel Room Booking Management System
## Module 1: Room Management REST API

### 1. Requirements
- Node.js (LTS)
- MongoDB Community Server or MongoDB Atlas
- Postman (for API testing)

### 2. Installation
```bash
npm install
```

Copy `.env.example` to `.env` and configure the MongoDB connection string:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/hotel_booking_db
```

Start MongoDB locally, then run:
```bash
npm run dev
```
Or:
```bash
npm start
```

Base URL: `http://localhost:5000`

### 3. Room fields
- `roomNumber`: unique string
- `roomType`: `Single`, `Double`, or `Deluxe`
- `pricePerNight`: non-negative number
- `capacity`: positive whole number
- `amenities`: array of strings
- `status`: `Available` or `Maintenance` (defaults to `Available`)
- `createdAt`: generated automatically by Mongoose

### 4. REST API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/rooms` | Create a room |
| GET | `/api/rooms` | Get all rooms |
| GET | `/api/rooms/:id` | Get a room by MongoDB ID |
| PUT | `/api/rooms/:id` | Update a room |
| DELETE | `/api/rooms/:id` | Delete a room |

### 5. Postman testing

#### Create room
POST `http://localhost:5000/api/rooms`

Body -> raw -> JSON:
```json
{
  "roomNumber": "101",
  "roomType": "Deluxe",
  "pricePerNight": 2500,
  "capacity": 2,
  "amenities": ["WiFi", "Air Conditioning", "TV", "Room Service"],
  "status": "Available"
}
```

#### Get all rooms
GET `http://localhost:5000/api/rooms`

#### Get room by ID
GET `http://localhost:5000/api/rooms/ROOM_MONGODB_ID`

Replace `ROOM_MONGODB_ID` with the `_id` returned when creating a room.

#### Update room
PUT `http://localhost:5000/api/rooms/ROOM_MONGODB_ID`

```json
{
  "pricePerNight": 3000,
  "status": "Maintenance"
}
```

#### Delete room
DELETE `http://localhost:5000/api/rooms/ROOM_MONGODB_ID`

### 6. Example successful response
```json
{
  "message": "Room created successfully",
  "data": {
    "_id": "generated_mongodb_id",
    "roomNumber": "101",
    "roomType": "Deluxe",
    "pricePerNight": 2500,
    "capacity": 2,
    "amenities": ["WiFi", "Air Conditioning", "TV", "Room Service"],
    "status": "Available",
    "createdAt": "generated_date"
  }
}
```

### 7. Validation and error handling
- Room number is required and must be unique.
- Room type must be Single, Double, or Deluxe.
- Price cannot be negative.
- Capacity must be a positive whole number.
- Status must be Available or Maintenance.
- Invalid IDs return HTTP 400.
- Missing rooms return HTTP 404.
- Duplicate room numbers return HTTP 409.
- Invalid request data returns HTTP 400.
