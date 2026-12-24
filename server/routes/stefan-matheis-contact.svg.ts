import qrcode from "qrcode";
import { VCard } from "vcard-creator";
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
  setResponseHeader(event, "Content-Type", "image/svg+xml");
  return await qrcode.toString(myVCard.toString(), { type: "svg" });
});
