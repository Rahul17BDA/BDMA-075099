# Repeat validation
The same [pipelines](../05_Data_Validation/queries) ran on both collections. V02 counts duplicate groups, V14 counts profiles checked. Other rows count documents.

|Check|Raw|Cleaned|
|---|---:|---:|
|V01 Source rows|[200](../05_Data_Validation/outputs/V01.json)|[197](outputs/V01.json)|
|V02 Repeated IDs and distinct payloads excluding ingestion key|[3](../05_Data_Validation/outputs/V02.json)|[0](outputs/V02.json)|
|V03 Required fields absent, blank or null|[3](../05_Data_Validation/outputs/V03.json)|[0](outputs/V03.json)|
|V04 Optional null method on unpaid rental|[33](../05_Data_Validation/outputs/V04.json)|[32](outputs/V04.json)|
|V05 Incorrect field types|[2](../05_Data_Validation/outputs/V05.json)|[0](outputs/V05.json)|
|V06 Unknown categories or spellings|[2](../05_Data_Validation/outputs/V06.json)|[0](outputs/V06.json)|
|V07 Invalid numerical bounds|[2](../05_Data_Validation/outputs/V07.json)|[0](outputs/V07.json)|
|V08 Calendar or coverage errors|[1](../05_Data_Validation/outputs/V08.json)|[0](outputs/V08.json)|
|V09 Amount or discount inconsistent|[2](../05_Data_Validation/outputs/V09.json)|[0](outputs/V09.json)|
|V10 Deposit inconsistent|[2](../05_Data_Validation/outputs/V10.json)|[0](outputs/V10.json)|
|V11 Payment method conflicts with status|[0](../05_Data_Validation/outputs/V11.json)|[0](outputs/V11.json)|
|V12 Rental or delay differs from dates|[1](../05_Data_Validation/outputs/V12.json)|[0](outputs/V12.json)|
|V13 Review unusually long rentals over seven days|[1](../05_Data_Validation/outputs/V13.json)|[1](outputs/V13.json)|
|V14 City evidence for each customer|[58](../05_Data_Validation/outputs/V14.json)|[58](outputs/V14.json)|
|V15 Malformed embedded or rental identifiers|[0](../05_Data_Validation/outputs/V15.json)|[0](outputs/V15.json)|

200 input rows less 3 surplus copies leaves 197 unique rentals. Twelve corrections preserved row counts. V07 overlaps V10 and V08 overlaps V12. V04 reflects unpaid invoices, V13 a confirmed long booking and V14 stable customer cities. No unresolved failures remain for these eight questions. See the [decision log](../06_Data_Cleaning/cleaning_log.md).
