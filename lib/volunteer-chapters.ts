// The volunteer form's chapters (Get Involved). The form's dropdown, its
// ?chapter= links and the server action's recipients all read this list,
// so a chapter can't be added to one without the others: the recipients
// map in app/actions/submitVolunteer.ts is typed by it. The order matches
// joinPage.chapters.items in the dictionaries, which name the options.
export const VOLUNTEER_CHAPTERS = ["ucla", "ucberkeley", "ucsc", "ucdavis", "sjsu"] as const;
export type VolunteerChapter = (typeof VOLUNTEER_CHAPTERS)[number];
export const isVolunteerChapter = (v: unknown): v is VolunteerChapter =>
  typeof v === "string" && (VOLUNTEER_CHAPTERS as readonly string[]).includes(v);
