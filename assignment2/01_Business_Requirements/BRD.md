# Decision brief | Seoul bike sharing
The operator needs to plan routine availability checks and schedule maintenance without confusing service interruptions with low customer activity. The unit is one local citywide hour from 1 December 2017 through 30 November 2018. The population for analysis is hours labelled Yes for service. The measure is recorded rental starts, with one count per source rental. It does not measure distinct customers or simultaneous fleet size.

|Owner and objective|Decision and inputs|Acceptance test|
|---|---|---|
|Dispatch supervisor, daily readiness|Use clock hour, holiday flag, weekday and rentals to compare separate weekday and weekend schedules.|Show all 24 hours, hours observed, total rentals and average per operating hour. Separate holidays before classifying weekdays.|
|Maintenance manager, seasonal capacity|Use season, temperature, precipitation, humidity and hour to identify a candidate trial window.|Report exposure for every band and confirm a quiet hour inside the quietest season. Do not infer mechanical safety or effects of weather.|

Averages use total rentals divided by operating hours in the group. Compare all observed time slots rather than applying a sample cutoff. Bands are descriptive, not estimated breakpoints. Validate results on recent station data before allocating crews.
