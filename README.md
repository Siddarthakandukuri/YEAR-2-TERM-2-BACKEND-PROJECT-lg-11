# LG-11 Brief 37 – Canteen Orders API

Backend REST API for the LG-11 Canteen Orders project.

## Requirements
- Node.js (LTS)
- MongoDB local service or MongoDB Atlas account
- VS Code
- Postman (for API testing)

## Setup on macOS
1. Extract the project ZIP.
2. Open the `LG11_Canteen_Orders_Project` folder in VS Code.
3. Open Terminal → New Terminal.
4. Install packages:
   ```bash
   npm install
   ```
5. Create your local environment file:
   ```bash
   cp .env.example .env
   ```
6. Edit `.env` and set `MONGO_URI` and a long random `JWT_SECRET`.
7. Start the server:
   ```bash
   npm run dev
   ```
   Or:
   ```bash
   npm start
   ```

Expected startup messages include `MongoDB connected successfully` and `Server running at http://localhost:5000`.

## API endpoints
Base URL: `http://localhost:5000`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | API health check |
| POST | `/api/auth/register` | Register a customer or staff account |
| POST | `/api/auth/login` | Login and receive JWT |
| GET | `/api/items` | List items |
| GET | `/api/items/:id` | Get one item |
| POST | `/api/items` | Create item (staff token) |
| PUT | `/api/items/:id` | Update item (staff token) |
| DELETE | `/api/items/:id` | Delete item (staff token) |
| POST | `/api/orders` | Place an order (logged-in user) |
| GET | `/api/orders` | List caller's orders; staff sees all |
| GET | `/api/orders/:id` | Get an order |
| PATCH | `/api/orders/:id/status` | Update status (staff only) |
| PUT | `/api/orders/:id` | Update order (subject to rules) |
| DELETE | `/api/orders/:id` | Delete order (subject to rules) |

## Example request bodies

Register:
```json
{
  "name": "Canteen Staff",
  "email": "staff@example.com",
  "password": "change_me_123",
  "role": "staff"
}
```
For a normal customer, use `"role": "customer"` or omit role.

Login:
```json
{
  "email": "staff@example.com",
  "password": "change_me_123"
}
```

Create item (staff token required):
```json
{
  "name": "Veg Sandwich",
  "description": "Fresh vegetable sandwich",
  "price": 50,
  "stock": 20
}
```

Place order (Bearer token required):
```json
{
  "items": [
    { "itemId": "REPLACE_WITH_ITEM_OBJECT_ID", "quantity": 2 }
  ]
}
```

Update status (staff token required):
```json
{ "status": "prepared" }
```

## Business rules
- Access: only users with role `staff` can update order status.
- Data: item stock cannot go below zero. Order placement conditionally decrements stock only when enough stock exists.
- Limit: an order in `prepared` status is locked against further update or deletion.

## Important notes
- This is a teaching/demo implementation. Use a replica-set-enabled MongoDB deployment for transactions (MongoDB Atlas supports transactions). If using a standalone local MongoDB server, order creation's transaction may fail; use a replica set or adapt the stock/order logic for your local setup.
- Public registration accepts `role: "staff"` for easy classroom demonstration. In a real system, never allow public users to self-assign staff privileges; staff accounts must be created by an administrator.
- Confirm route names, schema fields, status names and grading requirements with your instructor and integrate with the team's final agreed code.
- Do not commit `.env`, share JWT tokens, or publish database credentials.
