# One logical hourly series
Database **seoul_mobility_db**. Both versions use the same slot and row ID. Never append one version to the other. The cleaned version has a unique slot index.

```mermaid
flowchart TD
 A["Original CSV row"] --> B["bike_demand_raw • one local hour"]
 B --> C["bike_demand_cleaned • same hour plus flags"]
 C --> D["calendar • one embedded object"]
 C --> E["weather • one embedded object"]
 C --> F["Rental count and operating status"]
```

Weather and calendar values describe the same observation. Embedding keeps them available for grouping without joins or external identifiers. Only one record can represent a given date and hour. [Actual example](sample.json) is the first cleaned document.
