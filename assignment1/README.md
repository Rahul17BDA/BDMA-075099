# CineGear Rentals | MongoDB Basics & Data Preparation
**Rahul Singhal · 075099 · Section L · BDMA Assignment 1**

[One-page report](09_Report/Rahul_Singhal_BDMA099.pdf) · [Requirements](01_Business_Requirements/BRD.md) · [Dictionary](03_Data_Dictionary/fields.md) · [Model and sample](04_Database_Model/model.md)

Which equipment earns the most in billed fees, and which rentals need follow-up? This fictional Indian film equipment business covers 2025. One booking covers one unit. All records were generated for this exercise. No external dataset or real customer details were used.

## Reproduce locally
Extract the archive and open a terminal in assignment1. Use a fresh local MongoDB instance on the default port. Tested with MongoDB 7.0.14 and mongosh 2.5.0. Python 3.12 is optional. The supplied raw file is ready to load. To regenerate it first, run `python Scripts/generate.py` with seed 75099 built into the script.

Run each line separately, in order. Stop on any error. The scripts refuse to replace existing collections. Use a fresh instance for a second run. Work on a copy because the scripts refresh evidence files.

```sh
mongosh --quiet --file Scripts/load.js
mongosh --quiet --file Scripts/check.js
mongosh --quiet --file 06_Data_Cleaning/scripts/clean.js
mongosh --quiet --file Scripts/post.js
mongosh --quiet --file 08_MongoDB_Queries/run.js
```

1. Create equipment_rentals_raw in cinegear_rentals_db and insert 200 rows from 02_Data/raw_data.json. The insertion receipt is in 05_Data_Validation/import.json.
2. Review the [raw checks](05_Data_Validation/log.md) and numbered JSON results. Confirm three exact duplicate pairs and twelve field faults before continuing.
3. Build equipment_rentals_cleaned with a unique rentalId index. Review the [change log](06_Data_Cleaning/cleaning_log.md) and exported 02_Data/cleaned_data.json.
4. Repeat the same pipelines against the cleaned collection. Verify the [comparison](07_Post_Cleaning_Validation/comparison.md).
5. Review [eight business answers](08_MongoDB_Queries/results.md). Expect 197 bookings, INR 2,052,500 billed and INR 374,930 unpaid.

## Compass
Connect to the same local instance and refresh the database list. For a GUI-only review, import the two JSON arrays separately into empty collections with the names above. Do not also run the creation scripts on those collections. Use Aggregations in text mode for each JSON array in 05_Data_Validation/queries or 08_MongoDB_Queries/queries. Use the raw and cleaned collections in turn for validation and only the cleaned collection for business questions. For Q03 and Q04 copy each object value into the matching Documents field (Filter, Project, Sort and optional Limit). The executable commands are in run.js. Empty arrays mean no matches.

## Interpretation and submission
Five models tie at 33 bookings because equipment rotates by design. The data supports descriptive comparisons only. Inventory availability, operating costs and payment deadlines are absent.

Upload the extracted assignment1 folder at the root of Rahul's individual GitHub repository. Suggested name BDMA099. Confirm the lecturer can open the report, source and outputs before submitting the repository URL through the LMS. Never upload credentials.

AI disclosure — ChatGPT assisted with design, synthetic generation, MongoDB execution, validation, interpretation and report preparation.
