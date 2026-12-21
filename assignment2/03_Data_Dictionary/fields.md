# Field guide
All fields are required. The raw file includes the first two sections. The clean collection adds the last section. BSON numbers are integers or doubles according to value. Zero precipitation is a measurement. No null value is imputed. Dates and hours follow Seoul local clock labels without UTC conversion.

|Field|Type|Meaning|
|---|---|---|
|_id|integer|One-based CSV data row, unique ingestion key|
|slot|string|Unique YYYY-MM-DDTHH local business key|
|rentals|integer|Non-negative bike rentals in the hour|
|service|string|Functioning Day, Yes or No, interpreted per row|
|calendar.date|string|ISO local date|
|calendar.hour|integer|0–23, beginning of hour|
|calendar.weekday|integer|Monday 1 to Sunday 7|
|calendar.season|string|Winter, Spring, Summer or Autumn from source|
|calendar.holiday|string|Holiday or No Holiday|

### Embedded weather
|Field under weather|Number and unit|
|---|---|
|temp|Air temperature in °C, signed|
|humidity|Relative humidity 0–100%, zero subject to review|
|wind|Wind speed in m/s, non-negative|
|visibility|Non-negative units of 10 metres|
|dew|Dew point in °C, signed|
|solar|Solar radiation in MJ/m², non-negative|
|rain|Rainfall in mm, non-negative|
|snow|Snowfall in cm, non-negative|

### Analytical fields
|Field|Type|Rule|
|---|---|---|
|eligible|Boolean|service equals Yes|
|reviewHumidity|Boolean|humidity equals zero|
|highVolume|Boolean|3,000 or more rentals, a review threshold only|
|dayType|string|Holiday first, otherwise Weekend for Saturday and Sunday, else Weekday|
|tempBand|string|Ordered labels 1–5 with lower-inclusive breakpoints at 0, 10, 20 and 30°C|
|precip|string|Snow recorded if snow is positive, otherwise Rain only if rain is positive, otherwise Dry|
|humidityBand|string|Review at zero, then ordered labels for (0,40), [40,70), [70,100] percent|

The source archive and exact conversion are documented in the [README](../README.md).
