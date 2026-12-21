# Cleaning decisions
[Row-level changes](changes.json) · [Executable script](scripts/clean.js)

The script reads rows by ascending ingestion ID and writes only to a new collection. It checks duplicate payloads before applying corrections. A conflicting duplicate stops the run.

|Evidence|Decision|Affected rows|
|---|---|---:|
|V02|Keep the first copy of R0009, R0068 and R0131. Exclude ingestion IDs 198–200.|3|
|V03, V14|Other bookings for C014, C024 and C054 consistently show Chennai. Restore the missing profile cities.|3|
|V05|Convert numeric strings to integer daily rates without changing value.|2|
|V06|Trim spaces and restore category case.|2|
|V07, V10|Restore refundable deposits to twice the agreed rate.|2|
|V08, V12|Rebuild R0102 due date from pickup and duration. Its return and delay corroborate the result.|1|
|V09|Recalculate gross rate times days less the contractual discount.|2|

Retain null methods when no payment occurred. One unpaid duplicate accounts for the change from 33 to 32. R0081 ran from 14 to 28 May, returned on time and cost INR 15,120 after discount. Its 14-day duration is valid.
