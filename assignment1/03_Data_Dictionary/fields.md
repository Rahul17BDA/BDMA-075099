# Rental fields
All fields required. Only payment.method may be null. Dotted names identify children of embedded BSON objects. ISO days are valid YYYY-MM-DD strings in 2025, parsed for date arithmetic.

|Path|BSON type|Meaning and rule|
|---|---|---|
|_id|int|Source row number, positive and unique|
|rentalId|string|Booking key, R plus four digits|
|start|ISO day string|Pickup day|
|due|ISO day string|Exclusive end, start plus contracted days|
|customer.id|string|Client key, C plus three digits|
|customer.city|string|Profile city, Mumbai / Delhi / Hyderabad / Chennai / Bengaluru|
|customer.segment|string|Production house / Freelancer / Agency / Creator|
|equipment.id|string|Physical unit, E plus two digits|
|equipment.category|string|Camera / Lens / Lighting / Audio / Stabilizer / Drone|
|equipment.model|string|Cine 6K / Prime 50 / LED 600 / Boom Pro / Axis 3 / Sky 4K in category order|
|equipment.rate|int|Daily INR, 6000 / 1500 / 2000 / 900 / 1200 / 4500 in category order|
|pricing.days|int|Contract length, 1–14 days|
|pricing.discountPct|int|Percent off, 10 for five or more days, otherwise 0|
|pricing.amount|int|Invoice INR, rate × days × (100 − discountPct) / 100|
|returns.actual|ISO day string|Day returned, on or after due|
|returns.delay|int|Days late, actual minus due, 0–2 in this simulation|
|returns.condition|string|Inspection result, Good / Damaged|
|payment.status|string|Invoice status, Paid / Unpaid|
|payment.method|string or null|UPI / Card / Bank transfer if paid, null if unpaid|
|payment.deposit|int|Refundable security INR, twice daily rate|
