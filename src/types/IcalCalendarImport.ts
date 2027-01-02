import type { DurationUnit } from "luxon";

export type IcalCalendarLogProperty =
  | "event"
  | "type"
  | "method"
  | "dtstamp"
  | "uid"
  | "sequence"
  | "transparency"
  | "class"
  | "summary"
  | "start"
  | "datetype"
  | "end"
  | "location"
  | "description"
  | "url"
  | "completion"
  | "created"
  | "lastmodified"
  | "rrule"
  | "attendee"
  | "recurrences"
  | "status"
  | "organizer"
  | "exdate"
  | "geo"
  | "recurrenceid"
  | "alarms"
  | "params"
  | "MICROSOFT-CDO-APPT-SEQUENCE"
  | "MICROSOFT-CDO-BUSYSTATUS"
  | "MICROSOFT-CDO-INTENDEDSTATUS"
  | "MICROSOFT-CDO-ALLDAYEVENT"
  | "MICROSOFT-CDO-IMPORTANCE"
  | "MICROSOFT-CDO-INSTTYPE"
  | "MICROSOFT-DONOTFORWARDMEETING"
  | "MICROSOFT-DISALLOW-COUNTER"
  | "MICROSOFT-CDO-OWNERAPPTID"
  | "MICROSOFT-EVENTPROPERTIESTODELETE"
  | "MICROSOFT-ONLINEMEETINGCONFLINK"
  | "MICROSOFT-ONLINEMEETINGINFORMATION"
  | "MICROSOFT-SCHEDULINGSERVICEUPDATEURL"
  | "MICROSOFT-SKYPETEAMSMEETINGURL"
  | "MICROSOFT-SKYPETEAMSPROPERTIES"
  | "MICROSOFT-LOCATIONS"
  | "MS-OLK-AUTOFILLLOCATION"
  | "MS-OLK-CONFTYPE"
  | "APPLE-STRUCTURED-LOCATION"
  | "APPLE-TRAVEL-ADVISORY-BEHAVIOR"
  | "APPLE-TRAVEL-START";

export type IcalCalendarLimit = {
  value: number;
  type: DurationUnit;
};

export type IcalCalendarImport = {
  name: string;
  uri: string;
  import: boolean;
  eventLimit: IcalCalendarLimit;
  options: {
    eventStartThreshold?: IcalCalendarLimit;
    isLocalFile?: boolean;
    downloadIcs?: boolean;
    filterIcs?: boolean;
    includeOnlyPattern?: IncludeOnlyPattern;
    saveFilteredIcs?: boolean;
    saveAll?: boolean;
    saveActive?: boolean;
    showMeetingUrls?: boolean;
    showLuxonDebugInfo?: boolean;
    printOccurrences?: boolean;
    printAllEvents?: boolean;
    printEventByIndex?: number;
    printEventByUIDs?: string[];
  };
  logProperties: IcalCalendarLogProperty[];
  tz: string;
};

export type IncludeOnlyPatternType = "includes" | "not-includes" | "starts-with" | "ends-with" | "equals" | "not-equals";

export type IncludeOnlyPatternProperty = "description" | "summary" | "location";

export type IncludeOnlyPattern = {
  enabled?: boolean;
  type: IncludeOnlyPatternType;
  property: IncludeOnlyPatternProperty;
  text: string;
};

export type IncludeOnlyPatternEventResult =
  | {
      decision: "MissingPropertyWithNegativeMatchType";
    }
  | {
      decision: "MissingPropertyWithPositiveMatchType";
    }
  | {
      decision: "PropertyExists";
      result: boolean;
    }
  | {
      decision: "PropertyError";
      error: string;
    };

export type IncludeOnlyPatternParseResult = { ok: true; value: IncludeOnlyPattern | null } | { ok: false; error: string };
