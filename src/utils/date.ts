import dayjs from "@/src/lib/dayjs";

const persianDigits = [
  "۰",
  "۱",
  "۲",
  "۳",
  "۴",
  "۵",
  "۶",
  "۷",
  "۸",
  "۹",
];

export function toFa(value: string) {
  return value.replace(/\d/g, (d) => persianDigits[Number(d)]);
}

export function formatJalaliDate(date: string) {
  const formatted = dayjs(date)
    .calendar("jalali")
    .locale("fa")
    .format("YYYY/MM/DD");

  return toFa(formatted);
}