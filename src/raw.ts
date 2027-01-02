/**
 * Homey (SDK3) always runs in UTC. So to run this as close to Homey as possible, launch this with "env TZ=UTC node raw.js" or call the raw script "npm run raw"
 *
 * Remember that "Customized Time Zone" is converted to local timezone which for Homey (SDK3) will be UTC and Africa/Abidjan
 *
 * Calendar will apply the timezone where the Homey is located (chosen in Homey app -> More -> Settings -> Position) to get the correct time for the event
 *
 * However, if an event uses Customized Time Zone, node-ical will treat this as UTC, and Calendar will apply the timezone from the Homey. This will probably not be correct
 *
 * Therefore, when Calendar finds Africa/Abidjan as start tz and Etc/UTC as DTStamp tz, the event will be flagged as not to have the Homey timezone applied. Meaning that the raw time shown in the ics file is what will be used
 *
 */
import nodeIcal, { type CalendarComponent, type CalendarResponse, type VEvent } from "node-ical";
import { debug, error, getCalendars, warn } from "./config.js";
import { getActiveEvents } from "./lib/homey/get-active-events.js";
import { parseIncludeOnlyPattern } from "./lib/homey/include-only-pattern.js";

import type { CalendarEvent } from "./types/IcalCalendar.js";
import type { IcalCalendarImport, IncludeOnlyPattern, IncludeOnlyPatternParseResult } from "./types/IcalCalendarImport.js";

(async () => {
  const calendars: IcalCalendarImport[] = await getCalendars();
  if (calendars.length === 0) {
    error("getEvents: Add at least one calendar in calendar.json");
    process.exit(1);
  }
  debug(`raw: Printing ${calendars.length} raw calendars\n`);

  // OPTIONAL to fill out. If filled out, these are the only events which will be logged to console. NOTE: These are case-sensitive and must match exactly
  const showOnlyTheseUids: string[] = [];

  for await (const calendar of calendars) {
    warn("Fetching data for", calendar.name);
    const data: CalendarResponse = calendar.options.isLocalFile ? nodeIcal.parseFile(calendar.uri) : await nodeIcal.fromURL(calendar.uri);
    const values: (CalendarComponent | undefined)[] = Object.values(data);

    if (showOnlyTheseUids.length > 0) {
      const rawEvents: VEvent[] = values.filter(
        (ev: CalendarComponent | undefined) => ev?.type === "VEVENT" && showOnlyTheseUids.includes(ev.uid)
      ) as VEvent[];
      warn("Showing only raw events starting with these UIDs:", showOnlyTheseUids);
      console.log(rawEvents);
    } else {
      console.log(data);
    }

    const includeOnlyPatternResult: IncludeOnlyPatternParseResult = parseIncludeOnlyPattern(
      calendar.options.includeOnlyPattern?.type,
      calendar.options.includeOnlyPattern?.property,
      calendar.options.includeOnlyPattern?.text,
      calendar.options.includeOnlyPattern?.enabled
    );
    if (!includeOnlyPatternResult.ok) {
      warn(`Calendar '${calendar.name}': ${includeOnlyPatternResult.error}. Include only filter is ignored and all active events will be imported`);
    }
    const includeOnlyPattern: IncludeOnlyPattern | null = includeOnlyPatternResult.ok ? includeOnlyPatternResult.value : null;
    if (includeOnlyPattern !== null) {
      warn(
        `Include only pattern is configured for calendar '${calendar.name}': Only events where '${includeOnlyPattern.property}' '${includeOnlyPattern.type}' '${includeOnlyPattern.text}' will be imported!`
      );
    } else if (calendar.options.includeOnlyPattern?.enabled !== undefined && !calendar.options.includeOnlyPattern.enabled) {
      warn(`getEvents: Include only pattern is configured but disabled for calendar '${calendar.name}': All events will be imported!`);
    }

    const activeData: CalendarEvent[] = getActiveEvents(
      calendar.tz,
      values,
      calendar.eventLimit,
      calendar.logProperties,
      calendar.options.showLuxonDebugInfo || false,
      includeOnlyPattern
    );

    if (showOnlyTheseUids.length > 0) {
      //const activeEvents: CalendarEvent[] = activeData.filter((ev: CalendarEvent) => showOnlyTheseUids.find((uid: string) => ev.uid.startsWith(uid)));
      const activeEvents: CalendarEvent[] = activeData.filter((ev: CalendarEvent) => showOnlyTheseUids.includes(ev.uid));
      warn("Showing only active events starting with these UIDs:", showOnlyTheseUids);
      console.log(activeEvents);
    } else {
      console.log(activeData);
    }
  }
})();
