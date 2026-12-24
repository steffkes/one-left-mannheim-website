import { VCard, VCardException } from "vcard-creator";
import { event } from "@/event.js";

const myVCard = new VCard();

myVCard
  .addCompany({ name: event.name })
  .addFullName(event.organizer.name)
  .addEmail({ address: event.organizer.email.substr(7) })
  .addPhoneNumber({ number: event.organizer.telephone })
  .addUrl({ url: event.url })
  .addTimezone("Europe/Berlin");

export default defineEventHandler(async (event) => {
  setResponseHeader(event, "Content-Type", "text/vcard");
  return myVCard.toString();
});
