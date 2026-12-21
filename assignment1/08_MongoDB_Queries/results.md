# Business questions | 197 completed rentals
[Executable mongosh commands](run.js) · All costs in INR. Each question links to the Compass inputs and actual output.

|Question|Result and interpretation|
|---|---|
|[Q01 Which category billed most?](queries/Q01.json)|[Camera billed 808,200](outputs/Q01.json) of 2,052,500 total. Deposits are excluded.|
|[Q02 Which models were booked most?](queries/Q02.json)|[Five models tied at 33](outputs/Q02.json). Cine 6K led on contracted days at 146.|
|[Q03 Which customers returned late?](queries/Q03.json)|[37 bookings across 24 customer IDs](outputs/Q03.json) had positive delays. Use the list for reminders.|
|[Q04 What were the five largest invoices?](queries/Q04.json)|[Five Cine 6K bookings](outputs/Q04.json) tied at 37,800 each. Rental ID breaks ties.|
|[Q05 Which city led bookings?](queries/Q05.json)|[Delhi had 51](outputs/Q05.json). City refers to the customer profile, not the filming location.|
|[Q06 Which category recorded most damage?](queries/Q06.json)|[Lighting accounted for 5 of 18 damaged returns](outputs/Q06.json). Inspect lighting kits first. These are incident counts.|
|[Q07 Which category had the longest average contract?](queries/Q07.json)|[Camera averaged 4.42 days](outputs/Q07.json), calculated from 146 days across 33 bookings.|
|[Q08 How much remains unpaid?](queries/Q08.json)|[32 invoices total 374,930](outputs/Q08.json). Follow up on payment status. No invoice deadlines are recorded.|

Billed fees reconcile to 1,677,570 paid plus 374,930 unpaid. The model and city counts each sum to 197. Booking frequency alone cannot establish unmet demand.
