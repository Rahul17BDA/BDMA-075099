# CineGear Rentals | Business requirements
Rahul Singhal · 075099 · Section L · BDMA Assignment 1

The operations manager needs to compare equipment demand and billed fees, investigate late or damaged returns, and follow up on unpaid invoices. Use completed single-unit rentals in India during 2025. Count a rental once by rentalId. Demand means bookings and contracted days. Billed fees exclude refundable deposits, taxes, penalties and damage charges. Outstanding fees are the full invoice when unpaid. Damage means a damaged return, without assigning fault.

This fictional teaching dataset uses no customer identities or external sources. Python random seed 75099 schedules 197 bookings in 11 blocks spaced 32 days apart. Within each block a unit appears at most once, with a start offset of 0–11 days. Contracts normally last 1–7 days with one 14-day case. Returns are 0–2 days late. The generator assigns stable client profiles and unit rates, simulates payment and condition, then adds twelve field errors and three duplicate copies for practice. See Scripts/generate.py for the precise rules.

Accept the analytical copy only after reconciling IDs, dates, customer and equipment attributes, fees and payments. Retain the raw input. Equipment rotation constrains booking frequency. The sample cannot establish market demand, profitability or capacity utilisation without availability and cost data.
