import { DateRange } from '../components/dateRange';
import { DocumentCarousel } from '../components/documentCarousel';
import { Section } from '../components/section';
import { education } from '../data/portfolio';
import { getDocumentUrl } from '../data/documents';

export function Education() {
  return (
    <Section id="education" title="Education & Courses">
      <div className="space-y-12">
        {education.map((entry) => {
          const documents = entry.documents.flatMap((documentUrl) => {
            const url = getDocumentUrl(documentUrl);
            return url ? [url] : [];
          });

          return (
            <article key={entry.id} aria-labelledby={entry.id}>
              <DateRange startDate={entry.startDate} endDate={entry.endDate} />
              <h3 id={entry.id} className="mt-3 text-xl leading-snug font-semibold">{entry.title}</h3>
              <p className="mt-2 text-accent">{entry.organization}</p>
              <ul className="achievement-list mt-5">
                {entry.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
              </ul>
              {documents.length > 0 && <DocumentCarousel documents={documents} title={entry.title} />}
            </article>
          );
        })}
      </div>
    </Section>
  );
}
