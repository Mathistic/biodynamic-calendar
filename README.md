# Biodynamic Calendar 2026–28

A free biodynamic sowing and planting calendar from 5 November 2026 to 31 December 2028.

- Fruit, root, flower and leaf days from the Moon's position in the sidereal constellations, as in the Maria Thun method
- Moon phases, and ascending and descending periods for the Northern or Southern Hemisphere
- Best sowing and transplanting windows for each crop type
- No-work times: lunar nodes, perigee, eclipses and occultations, with apogee marked as a caution period
- Moon opposite Saturn marked with its exact time. You can treat it as favourable (the Thun, Keats and Proctor view) or as a no-work time.
- 36 cities across Australia & NZ, Europe, North America, South America and Asia, with local time zones and daylight saving

Open `index.html` in any browser. It is a single self-contained file and works offline.

## Method

- **Positions:** PyEphem, with perigee and apogee taken from NASA JPL's DE421 ephemeris. Everything was checked independently against DE421 using Skyfield: all event times agree to within 4 minutes, most within 1. Eclipse times and types match NASA's tables.
- **Constellations:** the unequal sidereal constellations, with boundaries where the J2000 ecliptic crosses the official IAU borders. Ophiuchus is counted as Scorpio.
- **Flag windows (hours either side of the exact time):** nodes ±6, perigee ±12, apogee ±6, eclipses ±12, occultations ±3, Moon opposite Saturn ±3.

Published calendars may draw these windows a little differently. The astronomy is exact; the conventions are stated so you can compare.

## Sources

Maria and Matthias Thun, *The Maria Thun Biodynamic Calendar*; Brian Keats, *Antipodean Astro Calendar*; Peter Proctor, *Grasp the Nettle*; IAU constellation boundaries (Delporte 1930); NASA eclipse tables.
