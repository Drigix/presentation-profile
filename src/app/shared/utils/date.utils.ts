export class DateUtils {

  public static monthYear(date: Date, lang: string): string {
    return new Intl.DateTimeFormat(lang, { month: 'long', year: 'numeric' }).format(date);
  }

  public static monthsBetween(start: Date, end: Date): number {
    return (end.getFullYear() - start.getFullYear()) * 12 + end.getMonth() - start.getMonth() + 1;
  }

  public static fullYearsSince(start: Date, now = new Date()): number {
    const beforeAnniversary = now.getMonth() < start.getMonth()
      || (now.getMonth() === start.getMonth() && now.getDate() < start.getDate());
    return now.getFullYear() - start.getFullYear() - (beforeAnniversary ? 1 : 0);
  }
}
