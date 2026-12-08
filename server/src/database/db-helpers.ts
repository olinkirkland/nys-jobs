import { Job } from '@/job';
import db from './db';

export async function createTable(): Promise<void> {
    db.exec(`
        CREATE TABLE IF NOT EXISTS jobs (
            -- Summary
            id INTEGER PRIMARY KEY,
            link TEXT,
            title TEXT,
            publishdate TEXT,
            deadlinedate TEXT,
            grade TEXT,
            county TEXT,
            summaryhash TEXT,

            -- Basics
            nyhelp TEXT,
            agency TEXT,
            occupationalcategory TEXT,
            salarygrade TEXT,
            bargainingunit TEXT,
            salaryrange TEXT,
            employmenttype TEXT,
            appointmenttype TEXT,
            jurisdictionalclass TEXT,
            travelpercentage TEXT,

            -- Schedule
            workweek TEXT,
            hoursperweek TEXT,
            workdayfrom TEXT,
            workdayto TEXT,
            flextimeallowed TEXT,
            mandatoryovertime TEXT,
            compressedworkweek TEXT,
            telecommutingallowed TEXT,

            -- Location
            streetaddress TEXT,
            city TEXT,
            state TEXT,
            zipcode TEXT,

            -- Job Specifics
            dutiesdescription TEXT,
            minimumqualifications TEXT,
            additionalcomments TEXT,

            -- Contact
            contactname TEXT,
            contactphone TEXT,
            contactfax TEXT,
            contactemail TEXT,
            contactstreet TEXT,
            contactcity TEXT,
            contactstate TEXT,
            contactzip TEXT,
            notesonapplying TEXT,

            -- Misc
            lastscraped TEXT,

            -- Human Readable
            humanreadableagency TEXT,
            humanreadableextracteddata TEXT
        );
    `);
}

export async function deleteJob(id: number): Promise<void> {
    const stmt = db.prepare('DELETE FROM jobs WHERE id = ?');
    stmt.run(id);
}

export async function createJob(job: Partial<Job>): Promise<void> {
    const stmt = db.prepare(`
        INSERT OR REPLACE INTO jobs (
            id, link, title, publishdate, deadlinedate, grade, county, summaryhash,
            nyhelp, agency, occupationalcategory, salarygrade, bargainingunit, salaryrange,
            employmenttype, appointmenttype, jurisdictionalclass, travelpercentage,
            workweek, hoursperweek, workdayfrom, workdayto, flextimeallowed, mandatoryovertime,
            compressedworkweek, telecommutingallowed,
            streetaddress, city, state, zipcode,
            dutiesdescription, minimumqualifications, additionalcomments,
            contactname, contactphone, contactfax, contactemail, contactstreet, contactcity, 
            contactstate, contactzip, notesonapplying, lastscraped, humanreadableagency, humanreadableextracteddata
        )
        VALUES (
            ?, ?, ?, ?, ?, ?, ?, ?,
            ?, ?, ?, ?, ?, ?,
            ?, ?, ?, ?,
            ?, ?, ?, ?, ?, ?,
            ?, ?,
            ?, ?, ?, ?,
            ?, ?, ?,
            ?, ?, ?, ?, ?, ?,
            ?, ?, ?, ?, ?, ?
        )
    `);

    stmt.run(
        toDbValue(job.id),
        toDbValue(job.link),
        toDbValue(job.title),
        toDateValue(job.publishDate),
        toDateValue(job.deadline),
        toDbValue(job.grade),
        toDbValue(job.county),
        toDbValue(job.summaryHash),
        toDbValue(job.nyHelp),
        toDbValue(job.agency),
        toDbValue(job.occupationalCategory),
        toDbValue(job.salaryGrade),
        toDbValue(job.bargainingUnit),
        toDbValue(job.salaryRange),
        toDbValue(job.employmentType),
        toDbValue(job.appointmentType),
        toDbValue(job.jurisdictionalClass),
        toDbValue(job.travelPercentage),
        toDbValue(job.workweek),
        toDbValue(job.hoursPerWeek),
        toDbValue(job.workdayFrom),
        toDbValue(job.workdayTo),
        toDbValue(job.flextimeAllowed),
        toDbValue(job.mandatoryOvertime),
        toDbValue(job.compressedWorkweek),
        toDbValue(job.telecommutingAllowed),
        toDbValue(job.streetAddress),
        toDbValue(job.city),
        toDbValue(job.state),
        toDbValue(job.zipCode),
        toDbValue(job.dutiesDescription),
        toDbValue(job.minimumQualifications),
        toDbValue(job.additionalComments),
        toDbValue(job.contactName),
        toDbValue(job.contactPhone),
        toDbValue(job.contactFax),
        toDbValue(job.contactEmail),
        toDbValue(job.contactStreet),
        toDbValue(job.contactCity),
        toDbValue(job.contactState),
        toDbValue(job.contactZip),
        toDbValue(job.notesOnApplying),
        toDateValue(job.lastScraped),
        toDbValue(job.humanReadableAgency),
        toJsonValue(job.humanReadableExtractedData)
    );
}

export function toDateValue(value: Date | string | undefined | null): string | null {
    if (!value) return null;
    if (value instanceof Date) return value.toISOString();
    return String(value);
}

export function toJsonValue(value: any): string | null {
    if (value === undefined || value === null) return null;
    if (typeof value === 'string') return value;
    return JSON.stringify(value);
}

// Ensure undefined/boolean/Date values are converted to SQLite-compatible types
export function toDbValue(value: any): string | number | null {
    if (value === undefined || value === null) return null;
    if (typeof value === 'boolean') return value ? 1 : 0;
    if (typeof value === 'number') return value;
    if (typeof value === 'string') return value;
    if (value instanceof Date) return value.toISOString();
    return String(value);
}
