# One document per rental
Database `cinegear_rentals_db` holds the original `equipment_rentals_raw` and a planned analytical copy `equipment_rentals_cleaned`. Never combine their rows.

```mermaid
flowchart TD
 R["Rental • rentalId"] --> C["Customer snapshot • customer.id"]
 R --> E["Equipment snapshot • equipment.id"]
 R --> P["Contract pricing"]
 R --> A["Return inspection"]
 R --> B["Payment and deposit"]
```

Each branch occurs once per rental. A customer and a physical item can each appear on many rentals. Their stable IDs support grouping. Embedding keeps agreed terms with the rental and avoids joins. Repetition requires checking consistency across bookings. There are no external references to resolve. The ingestion key _id identifies a source row even when the rentalId repeats.

## Example from raw_data.json
```json
{
  "_id": 1,
  "rentalId": "R0001",
  "start": "2025-01-03",
  "due": "2025-01-08",
  "customer": {
    "id": "C047",
    "segment": "Agency",
    "city": "Delhi"
  },
  "equipment": {
    "id": "E01",
    "category": "Camera",
    "model": "Cine 6K",
    "rate": 6000
  },
  "pricing": {
    "days": 5,
    "discountPct": 10,
    "amount": 27000
  },
  "returns": {
    "actual": "2025-01-08",
    "delay": 0,
    "condition": "Good"
  },
  "payment": {
    "status": "Paid",
    "method": "Card",
    "deposit": 12000
  }
}
```
