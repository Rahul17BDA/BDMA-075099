# Raw review | MongoDB 7.0.14
Scripts/load.js inserted 200 rows. Scripts/check.js ran the numbered pipelines. Counts refer to matching rows except V02 (groups) and V14 (profiles). Proposed changes await approval.

|ID|Check|Count|Interpretation and action|
|---|---|---:|---|
|[V01](queries/V01.json)|Source rows|[200](outputs/V01.json)|Baseline only|
|[V02](queries/V02.json)|Repeated IDs and distinct payloads excluding ingestion key|[3](outputs/V02.json)|Three surplus copies. Retain lowest _id per identical rental.|
|[V03](queries/V03.json)|Required fields absent, blank or null|[3](outputs/V03.json)|Restore cities using V14|
|[V04](queries/V04.json)|Optional null method on unpaid rental|[33](outputs/V04.json)|Valid unpaid methods. Keep null.|
|[V05](queries/V05.json)|Incorrect field types|[2](outputs/V05.json)|Convert two digit strings to integers|
|[V06](queries/V06.json)|Unknown categories or spellings|[2](outputs/V06.json)|Trim and restore category case|
|[V07](queries/V07.json)|Invalid numerical bounds|[2](outputs/V07.json)|Recompute deposits using rates|
|[V08](queries/V08.json)|Calendar or coverage errors|[1](outputs/V08.json)|Rebuild due from start and days|
|[V09](queries/V09.json)|Amount or discount inconsistent|[2](outputs/V09.json)|Recompute net invoice|
|[V10](queries/V10.json)|Deposit inconsistent|[2](outputs/V10.json)|Same deposits as V07|
|[V11](queries/V11.json)|Payment method conflicts with status|[0](outputs/V11.json)|No conflict|
|[V12](queries/V12.json)|Rental or delay differs from dates|[1](outputs/V12.json)|Same date as V08|
|[V13](queries/V13.json)|Review unusually long rentals over seven days|[1](outputs/V13.json)|Keep the valid 14-day contract|
|[V14](queries/V14.json)|City evidence for each customer|[58](outputs/V14.json)|Customer groups examined. Each has one known city.|
|[V15](queries/V15.json)|Malformed embedded or rental identifiers|[0](outputs/V15.json)|No malformed IDs|
