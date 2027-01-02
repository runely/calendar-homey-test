![ts](https://badgen.net/badge/Built%20With/TypeScript/blue)
[![Formatted with Biome](https://img.shields.io/badge/Formatted_and_Linted_with-Biome-60a5fa?style=flat&logo=biome)](https://biomejs.dev/)

# Test IcalCalendar behavior

This Node.js app will let you test [IcalCalendar](https://github.com/runely/calendar-homey) behavior:

- Get a list of the events retrieved from your calendar(s)
- Get the next event happening across all your calendars
- Get a list of your events happening today
- Get a list of your events happening tomorrow

## Setup

1. Clone the repo

   ```bash
   git clone https://github.com/runely/calendar-homey-test.git
   ```
2. Install dependencies

   ```bash
   npm i
   ```
3. Add your calendars
   1. Create the file `calendars.json`
   2. Insert the following to test the test calendar

      ```json
      {
        "calendars": [
          {
            "name": "Default",
            "uri": "https://raw.githubusercontent.com/runely/calendar-homey-test/master/calendars/default.ics",
            "import": true,
            "eventLimit": {
              "value": 2,
              "type": "months"
            },
            "options": {
              "eventStartThreshold": {
                "value": 0,
                "type": "weeks"
              },
              "downloadIcs": false,
              "filterIcs": true,
              "saveFilteredIcs": false,
              "isLocalFile": false,
              "includeEventsWhereDescriptionHas": "",
              "printAllEvents": false,
              "printEventByIndex": -1,
              "printEventByUIDs": [],
              "saveActive": false,
              "saveAll": false,
              "showLuxonDebugInfo": true,
              "showMeetingUrls": true
            },
            "logProperties": [],
            "tz": "Europe/Oslo"
          }
        ]
      }
      ```
   3. Add your own calendars to the list
      1. If you want to test a local ics file, swap out the uri with full path to the ics file and set `"isLocalFile"` to `true` in `"options"`

## Usage

- Get a list of the events retrieved from your calendar(s)

  ```bash
  npm run calendars
  ```
- Get the next event happening across all your calendars as well

  ```bash
  npm run calendars-and-next-event
  ```
- Get a list of your events happening today as well

  ```bash
  npm run calendars-and-todays-events
  ```
- Get a list of your events happening tomorrow as well

  ```bash
  npm run calendars-and-tomorrows-events
  ```

## Configuration

To change how far into the future you want to retrieve events:

1. Open `calendars.json` and find the calendar you want to adjust
2. Change `value` to any number and `type` to one of the predefined types:
   1. "year" | "quarter" | "month" | "week" | "day" | "hour" | "minute" | "second" | "millisecond"

To change how far back in the past events are retrieved from:

1. Open `calendars.json` and find the calendar you want to adjust
2. Add `eventStartThreshold` as shown above in to the `options` object and change `value` to any number and `type` to one of the predefined types:
   1. "year" | "quarter" | "month" | "week" | "day" | "hour" | "minute" | "second" | "millisecond"
3. If set to `0` and any of the predefined types, events from **now** will be retrieved. If set to anything higher than `0`, events starting from that point in the past will be retrieved. If `eventStartThreshold` is not set at all, events starting from **now** will be retrieved.

If you want to download the actual *.ics file from the given URL:

1. Open `calendars.json` and find the calendar you want to adjust
2. Set `downloadIcs` to `true` to save the ics file, otherwise set it to `false`
3. If set to `true`, the file will be saved to `contents/ics/<name>_<date>.ics`

If you want to filter the actual *.ics file to work on a smaller set of events:

1. Open `calendars.json` and find the calendar you want to adjust
2. Set `filterIcs` to `true` to filter the ics file, otherwise set it to `false`
3. If set to `true`, the file will be filtered to not include past events and to not include events too far into the future (using `eventLimit`)

If you want to download the filtered *.ics file:

1. Open `calendars.json` and find the calendar you want to adjust
2. Set `saveFilteredIcs` to `true` to save the filtered ics file, otherwise set it to `false`. Make sure that `filterIcs` is set to `true` as well, otherwise there will be no filtered ics file to save.
3. If set to `true`, the filtered file will be saved to `contents/ics/<name>_<date>_filtered.ics`

If you want to use a local *.ics file instead of downloading it from the given URL:

1. Open `calendars.json` and find the calendar you want to adjust
2. Change `isLocalFile` from **false** to **true**
3. Make sure the `uri` property points to the full path of the local *.ics file you want to use

You can choose to import only events that match a filter criteria for `description`, `location` or `summary` field of the event:

1. Open `calendars.json` and find the calendar you want to adjust
2. Add an object with the key `includeOnlyPattern`:
   1. Add a string entry for `text`, which will be the string to match for
   2. Add a string entry for `type`, which must be one of `includes`, `not-includes`, `starts-with`, `ends-with`, `equals` or `not-equals`
   3. Add a string entry for `property`, which must be one of `description`, `location` or `summary`
   4. Optionally add a boolean entry for `enabled`. A valid filter is treated as enabled unless `enabled` is specifically set to **false**
3. Keep in mind that if `includeOnlyPattern` is not present or any of its keys is not present/valid, all events WILL be included

Print all events to console:

1. Open `calendars.json` and find the calendar you want to adjust
2. Change `printAllEvents` from **false** to **true**

Print event by index to console:

1. Open `calendars.json` and find the calendar you want to adjust
2. Change `printEventByIndex` from **-1** to **0 or higher**

Print event by UIDs to console:

1. Open `calendars.json` and find the calendar you want to adjust
2. Change `printEventByUIDs` from **[]** to **["UID-of-event-1","UID-of-event-2"]**

If you want to save active events retrieved/parsed through [node-ical](https://github.com/jens-maus/node-ical):

1. Open `calendars.json` and find the calendar you want to adjust
2. Set `saveActive` to `true` to save the file, otherwise set it to `false`
3. If set to `true`, the file will be saved to `contents/active/<name>_<date>.json`

If you want to save all events retrieved/parsed through [node-ical](https://github.com/jens-maus/node-ical):

1. Open `calendars.json` and find the calendar you want to adjust
2. Set `saveAll` to `true` to save the file, otherwise set it to `false`
3. If set to `true`, the file will be saved to `contents/raw/<name>_<date>.json`

Show luxon debug info:

1. Open `calendars.json` and find the calendar you want to adjust
2. Change `showLuxonDebugInfo` from **false** to **true**

Show meeting URLs:

1. Open `calendars.json` and find the calendar you want to adjust
2. Change `showMeetingUrls` from **false** to **true**

Add properties you want printed to console per event per calendar:

1. Open `calendars.json` and find the calendar you want to adjust
2. Add `event` to the `logProperties` array for console logging out the whole event

Change _timezone_ per calendar:

1. Open `calendars.json` and find the calendar you want to adjust
2. Add or change the property `tz` and set the _timezone_ you want for that calendar

   AND/OR

3. Add one or more of these event property names to the `logProperties` array
   - `type`
   - `method`
   - `dtstamp`
   - `uid`
   - `sequence`
   - `transparency`
   - `class`
   - `summary`
   - `start`
   - `datetype`
   - `end`
   - `location`
   - `description`
   - `url`
   - `completion`
   - `created`
   - `lastmodified`
   - `rrule`
   - `attendee`
   - `recurrences`
   - `status`
   - `organizer`
   - `exdate`
   - `geo`
   - `recurrenceid`
   - `alarms`
   - `params`
   - `MICROSOFT-CDO-APPT-SEQUENCE`
   - `MICROSOFT-CDO-BUSYSTATUS`
   - `MICROSOFT-CDO-INTENDEDSTATUS`
   - `MICROSOFT-CDO-ALLDAYEVENT`
   - `MICROSOFT-CDO-IMPORTANCE`
   - `MICROSOFT-CDO-INSTTYPE`
   - `MICROSOFT-DONOTFORWARDMEETING`
   - `MICROSOFT-DISALLOW-COUNTER`
   - `MICROSOFT-CDO-OWNERAPPTID`
   - `MICROSOFT-EVENTPROPERTIESTODELETE`
   - `MICROSOFT-ONLINEMEETINGCONFLINK`
   - `MICROSOFT-ONLINEMEETINGINFORMATION`
   - `MICROSOFT-SCHEDULINGSERVICEUPDATEURL`
   - `MICROSOFT-SKYPETEAMSMEETINGURL`
   - `MICROSOFT-SKYPETEAMSPROPERTIES`
   - `MICROSOFT-LOCATIONS`
   - `MS-OLK-AUTOFILLLOCATION`
   - `MS-OLK-CONFTYPE`
   - `APPLE-STRUCTURED-LOCATION`
   - `APPLE-TRAVEL-ADVISORY-BEHAVIOR`
   - `APPLE-TRAVEL-START`
