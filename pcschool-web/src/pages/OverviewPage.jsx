import DataTable from '../components/DataTable.jsx';
import { comparisonTable } from '../data/overviewData.js';

export default function OverviewPage() {
  return (
    <>
      <section className="flex flex-col gap-gutter-sm max-w-3xl">
        <h2
          data-design-text-token="headline-lg"
          className="font-headline text-headline-lg text-light-on-surface"
        >
          What is CSE?
        </h2>
        <p
          data-design-text-token="body-lg"
          className="font-body text-body-lg text-light-on-surface-variant text-pretty"
        >
          An interdisciplinary engineering discipline combining theoretical Computer Science (computability, algorithms, data structures, artificial intelligence) with Computer Engineering (digital logic, processor architecture, operating systems, embedded hardware integration) to architect, construct, secure, and scale modern computing systems.
        </p>
      </section>

      <section className="flex flex-col gap-gutter-sm max-w-3xl pt-gutter-lg border-t border-light-outline-variant">
        <h2
          data-design-text-token="headline-lg"
          className="font-headline text-headline-lg text-light-on-surface"
        >
          Eligibility
        </h2>
        <p
          data-design-text-token="body-lg"
          className="font-body text-body-lg text-light-on-surface-variant text-pretty"
        >
          Class 12 with Physics &amp; Mathematics mandatory + Chemistry/CS/Electronics/IT/Biology/etc., minimum 45% aggregate (40% reserved) per AICTE APH 2024–27. Premier institutes enforce stricter bars.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
        <div className="flex flex-col gap-gutter-sm rounded-md border border-light-outline-variant bg-light-surface p-gutter-lg h-full">
          <h2
            data-design-text-token="headline-md"
            className="font-headline text-headline-md text-light-on-surface"
          >
            Who Should Choose CSE
          </h2>
          <p
            data-design-text-token="body-md"
            className="font-body text-body-md text-light-on-surface-variant text-pretty"
          >
            Analytical problem-solvers who enjoy abstract logic, can focus on screen-based problem solving for prolonged periods, and are intrinsically motivated toward continuous, lifelong self-learning.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm rounded-md border border-light-outline-variant bg-light-surface p-gutter-lg h-full">
          <h2
            data-design-text-token="headline-md"
            className="font-headline text-headline-md text-light-on-surface"
          >
            Who Should Avoid CSE
          </h2>
          <p
            data-design-text-token="body-md"
            className="font-body text-body-md text-light-on-surface-variant text-pretty"
          >
            Students chasing social-media CTC hype or parental pressure who actively dislike debugging, discrete mathematics, or extended sedentary technical analysis.
          </p>
        </div>
      </section>

      <section className="flex flex-col gap-gutter-md">
        <h2
          data-design-text-token="headline-lg"
          className="font-headline text-headline-lg text-light-on-surface"
        >
          CS vs CE vs IT
        </h2>
        <DataTable
          headers={comparisonTable.headers}
          rows={comparisonTable.rows}
          tableClassName="w-full min-w-[640px] border-collapse text-left"
          theadClassName="bg-light-surface-container-low border-b border-light-outline-variant"
          rowClassName=""
        />
      </section>
    </>
  );
}
