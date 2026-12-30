import ExpandableList from '../components/ExpandableList.jsx';
import { admissionDetails } from '../data/admissionsData.js';

export default function AdmissionsPage() {
  return (
    <>
      <section className="flex flex-col gap-gutter-sm max-w-3xl">
        <h2
          data-design-text-token="headline-lg"
          className="font-headline text-headline-lg text-light-on-surface"
        >
          Admissions &amp; Entrance Exams
        </h2>
        <p
          data-design-text-token="body-md"
          className="font-body text-body-md text-light-on-surface-variant text-pretty"
        >
          Dates, fees and eligibility rules are revised every year. Verify the current official Information Bulletin before applying.
        </p>
      </section>

      <section className="flex flex-col gap-gutter-md">
        <h2
          data-design-text-token="headline-lg"
          className="font-headline text-headline-lg text-light-on-surface"
        >
          Eligibility
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
          <div className="rounded-md border border-light-outline-variant bg-light-surface p-gutter-md">
            <p
              data-design-text-token="body-md"
              className="font-body text-body-md text-light-on-surface-variant text-pretty"
            >
              Class 12 with Physics &amp; Mathematics mandatory + Chemistry/CS/Electronics/IT/Biology/etc., minimum 45% aggregate (40% reserved) per AICTE APH 2024–27.
            </p>
          </div>

          <div className="rounded-md border border-light-outline-variant bg-light-surface p-gutter-md">
            <p
              data-design-text-token="body-md"
              className="font-body text-body-md text-light-on-surface-variant text-pretty"
            >
              <span className="font-label text-label-lg text-light-on-surface">
                JoSAA (IITs/NITs/IIITs/GFTIs):
              </span>{' '}
              75% aggregate or Top 20 percentile in Class 12 (65% SC/ST/PwD).
            </p>
          </div>

          <div className="rounded-md border border-light-outline-variant bg-light-surface p-gutter-md">
            <p
              data-design-text-token="body-md"
              className="font-body text-body-md text-light-on-surface-variant text-pretty"
            >
              <span className="font-label text-label-lg text-light-on-surface">
                BITSAT:
              </span>{' '}
              75% PCM aggregate with at least 60% in each subject.
            </p>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-gutter-md">
        <h2
          data-design-text-token="headline-lg"
          className="font-headline text-headline-lg text-light-on-surface"
        >
          Entrance Exams
        </h2>
        <ExpandableList items={admissionDetails} />
      </section>

      <section className="flex flex-col gap-gutter-md">
        <h2
          data-design-text-token="headline-lg"
          className="font-headline text-headline-lg text-light-on-surface"
        >
          Lateral Entry (direct 2nd year)
        </h2>

        <div className="rounded-md border border-light-outline-variant bg-light-surface p-gutter-md max-w-4xl">
          <p
            data-design-text-token="body-md"
            className="font-body text-body-md text-light-on-surface-variant text-pretty"
          >
            <span className="font-label text-label-lg text-light-on-surface">
              Open to:
            </span>{' '}
            3-year/2-year Engineering Diploma holders (at least 45% General / 40% Reserved); UGC-recognized B.Sc. graduates with Class 12 Mathematics (45% / 40%); 3-year D.Voc./B.Voc. in allied sectors, through state lateral-entry entrance tests.
          </p>
        </div>
      </section>

      <section className="flex flex-col gap-gutter-md">
        <h2
          data-design-text-token="headline-lg"
          className="font-headline text-headline-lg text-light-on-surface"
        >
          Accreditation checklist for parents
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
          <div className="rounded-md border border-light-outline-variant bg-light-surface p-gutter-md">
            <p
              data-design-text-token="body-md"
              className="font-body text-body-md text-light-on-surface-variant text-pretty"
            >
              <span className="font-label text-label-lg text-light-on-surface">
                AICTE / UGC / INI status:
              </span>{' '}
              Verify statutory approval for the college.
            </p>
          </div>

          <div className="rounded-md border border-light-outline-variant bg-light-surface p-gutter-md">
            <p
              data-design-text-token="body-md"
              className="font-body text-body-md text-light-on-surface-variant text-pretty"
            >
              <span className="font-label text-label-lg text-light-on-surface">
                NBA (programme level):
              </span>{' '}
              Tier-I NBA accreditation gives Washington Accord international degree mobility.
            </p>
          </div>

          <div className="rounded-md border border-light-outline-variant bg-light-surface p-gutter-md">
            <p
              data-design-text-token="body-md"
              className="font-body text-body-md text-light-on-surface-variant text-pretty"
            >
              <span className="font-label text-label-lg text-light-on-surface">
                NAAC (institution level):
              </span>{' '}
              Since Feb 10, 2025, Binary Accreditation plus Maturity-Based Graded Levels (MBGL 1–5) has replaced letter grades.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
