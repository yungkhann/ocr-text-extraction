# Authenticated Services Gate

## Basic Information

Requested URL: `/portal/services`  
Unauthenticated result: redirect to `/login?back=/portal/services`  
Parent/navigation source: header `Қызметтер` / `Услуги`

## Purpose

Entry point to authenticated platform services.

## Verified Behavior

Unauthenticated navigation does not expose the service catalog. It redirects to the standard login page and preserves the intended destination in a `back` query parameter.

## Authenticated content

UNKNOWN in this public exploration.

Official instruction PDFs describe forestry-service workflows behind login, but those are not counted as live verified UI states here.
