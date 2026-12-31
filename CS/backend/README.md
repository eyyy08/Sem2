# Event Booking API

## How to run
1. `npm install`
2. Create a `.env` file:
   ```
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET_KEY=your_secret_key
   ```
3. `npm run seed`
4. `npm start` (runs on http://localhost:3001)

## Sample accounts
| Role | Email | Password |
|---|---|---|
| Admin | admin@example.com | admin123 |
| User | aisha@example.com | password123 |
| User | ben@example.com | password123 |

## Routes
| Method | Route | Who can use it |
|---|---|---|
| POST | /user/register | Anyone |
| POST | /user/login | Anyone |
| GET | /user/me | Logged in |
| GET | /venues | Anyone |
| GET | /venues/:id | Anyone |
| POST | /venues | Admin |
| PUT | /venues/:id | Admin |
| DELETE | /venues/:id | Admin |
| GET | /events (filters: category, venue, from, to) | Anyone |
| GET | /events/:id | Anyone |
| POST | /events | Admin |
| PUT | /events/:id | Admin |
| DELETE | /events/:id | Admin |
| GET | /bookings | Logged in (own; admin sees all) |
| GET | /bookings/:id | Owner or admin |
| POST | /bookings | Logged in |
| PUT | /bookings/:id | Owner |
| DELETE | /bookings/:id | Owner or admin |