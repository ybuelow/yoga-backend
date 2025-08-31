/**
 * TypeORM model for a Course.
 * Based on the provided data structure:
 * {
 * kursname: '111',
 * lehrer: 2,
 * datum: Sat Aug 23 2025 ...,
 * uhrzeit: '22:22',
 * beschreibung: '222'
 * }
 */
export interface ISession {
    kursname: string;
    lehrer: number;
    datum: Date;
    uhrzeit: string;
    beschreibung: string
}