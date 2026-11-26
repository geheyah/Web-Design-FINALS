# Database Plan

MongoDB Atlas, database `marketplace`, accessed with Mongoose. The rules below live in `src/models.js` and `src/orders.js`.

## Collections

| Collection | Purpose | Sample rows |
|---|---|---|
| `cities` | Every city the app serves | 4 |
| `sellers` | People who post listings | 2 |
| `customers` | People who place orders | 3 |
| `listings` | Items for sale, one item per listing | 12, 4 per category |
| `orders` | One purchase of one listing | 7, covering every status |
| `shippingfees` | Fixed fee from a seller city to a customer city | 16, every city pair |

`cities` was added so city links are real IDs and a renamed city can't break them.

## Relationships

```
cities ─┬─< sellers ──< listings ──< orders >── customers >─┬─ cities
        │                                                   │
        └──────────────< shippingfees >─────────────────────┘
          originCityId (seller city)   destinationCityId (customer city)
```

`shippingfees` is the many-to-many table: each origin city ships to many destinations, and each destination receives from many origins. One fee exists per pair, including same-city pairs, and the seed refuses to run if any pair is missing.

## Fields

**cities:** `name`, `province`. A name and province pair is unique.

**sellers** and **customers:** `fullName`, `username`, `cityId`, plus timestamps.
- Usernames are trimmed, lowercased and unique, with 3 to 20 letters, numbers or underscores.
- A seller and a customer can share a username, since they're separate collections.

**listings:** `sellerId`, `title`, `description`, `category`, `price`, `imageUrls` (up to 5), `allowsPickup`, `status`, plus timestamps.
- Categories: Electronics, Clothing, Home.
- Price is a whole number of pesos, at least 1.
- Status is `Available`, `Sold` or `Hidden`. Hide listings instead of deleting them.

**orders:** `customerId`, `sellerId`, `listingId`, `itemTitle`, `itemPrice`, `originCityId`, `destinationCityId`, `deliveryMethod`, `shippingFee`, `total`, `pickupLocation`, `status`, `statusHistory`, plus timestamps.
- Item, price and city details are copied onto the order and can't be edited later, so old orders stay correct after listings change or people move.
- `total` must equal `itemPrice + shippingFee`.
- `statusHistory` records every status with its time.

**shippingfees:** `originCityId`, `destinationCityId`, `fee` in whole pesos.

## Delivery methods

| Method | Shipping fee | Pickup location |
|---|---|---|
| Delivery | Looked up from `shippingfees` | Not allowed |
| Pick Up | Always 0 | Set by the seller before marking it ready |

A listing with `allowsPickup: false` can only be delivered.

## Order statuses

Every order starts as `Paid`. The seller moves it forward.

| From | Delivery can become | Pick Up can become |
|---|---|---|
| Paid | Shipped Out, Cancelled | Ready for Pick Up, Cancelled |
| Shipped Out | Delivered | Not used |
| Ready for Pick Up | Not used | Delivered, Cancelled |
| Delivered | Refunded | Refunded |
| Cancelled | Refunded | Refunded |
| Refunded | Nothing | Nothing |

- The screen can show "Picked Up" for a delivered pickup order.
- Cancelling puts the listing back to `Available`.
- A pickup can be cancelled after `Ready for Pick Up` if the customer doesn't show.

## How the app should use it

| Action | Call | Notes |
|---|---|---|
| Place an order | `placeOrder({ customerId, listingId, deliveryMethod })` | Never send a price or fee from the browser, since the server works them out |
| Change status | `updateOrderStatus({ orderId, sellerId, status, pickupLocation })` | Only the order's seller can change it |
| Show a person to others | `person.toPublic()` | Returns a masked name such as `J*** D*** C***` |
| Load sample data | `npm run seed` | Refuses if any data exists |
| Replace all data | `npm run seed:reset` | Erases the six collections first |

- Placing an order claims the listing in a transaction, so two buyers can't get the same item.
- Editing an order status with `updateOne` or `findOneAndUpdate` is blocked, so the status rules can't be skipped.
- Updates are validated too, so an edit can't save a negative price or an unknown status.

## Indexes

| Collection | Index | Used for |
|---|---|---|
| `listings` | `category`, `status` | Browsing a category |
| `listings` | `sellerId`, `status` | A seller's own listings |
| `orders` | `customerId`, newest first | A customer's order history |
| `orders` | `sellerId`, `status` | A seller's orders to handle |
| `shippingfees` | origin and destination, unique | Fee lookup |
| `sellers`, `customers` | `username`, unique | Login and profile lookup |
| `cities` | name and province, unique | Preventing duplicate cities |

## What makes it different

| Claim | How the database supports it |
|---|---|
| Optimized for categorized listings | Fixed category list with a category index |
| Location is prioritized | Every person and fee is tied to a city |
| Names are hidden for privacy | `toPublic()` masks full names and usernames |
| Fixed, no-BS shipping fees | Fees come only from the city table and can't be typed by sellers |

Say names are **masked** rather than hashed: a hash can't be shown back as `J*** D***`.

## Rules for the team

1. Change data through the app or the seed script, not by hand in Atlas or Compass. Manual edits skip every rule above.
2. When adding a city, add its fees to and from every other city first.
3. Never commit `.env`. Each groupmate uses their own Atlas user.

## Open questions

These change the design, so decide them before building screens.

1. **Paying on pickup.** Orders start as `Paid`. If pickup or delivery can be cash on hand, add a `Pending Payment` status before `Paid`.
2. **Delivery address.** Delivery orders store only the customer's city. Couriers need a street address, which only that order's seller should see.
3. **Customer cancelling.** Only sellers change statuses now. Decide whether customers can cancel while an order is `Paid`.
4. **Who refunds.** Sellers can mark refunds now. If refunds go through an admin, add an admin role.
5. **One person, both roles.** Separate seller and customer collections mean one person needs two accounts. A single `users` collection with roles is common in buy-and-sell apps, but your plan names two tables, so check with your teacher.
6. **Logins.** No passwords are stored yet. If added, store only hashes, for example with bcrypt.
7. **Listing search by distance.** To show listings with the lowest shipping fee first, join listings to sellers and `shippingfees` for the customer's city.
8. **Quantity.** Each listing is one item. If sellers stock several of the same item, add a quantity field.
