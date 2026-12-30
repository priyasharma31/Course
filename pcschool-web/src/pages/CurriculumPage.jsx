import { useState } from 'react';
import DataTable from '../components/DataTable.jsx';
import ExpandableList from '../components/ExpandableList.jsx';
import { semesters, specialisations } from '../data/curriculumData.js';

export default function CurriculumPage() {
  const [activeSem, setActiveSem] = useState(null);

  const visibleSemesters = activeSem
    ? semesters.filter((s) => s.number === activeSem)
    : semesters;

  return (
    <>
      <section className="flex flex-col gap-gutter-sm max-w-3xl">
        <h2
          data-design-text-token="headline-lg"
          className="font-headline text-headline-lg text-light-on-surface"
        >
          Semester-Wise Curriculum
        </h2>
        <p
          data-design-text-token="body-md"
          className="font-body text-body-md text-light-on-surface-variant text-pretty"
        >
          Curricula vary across IITs, NITs, AICTE Model Curriculum, and private universities.
        </p>
      </section>

      <div
        role="group"
        aria-label="Semester 1 to 8 selector"
        className="flex flex-wrap items-center gap-gutter-sm"
      >
        {semesters.map((sem) => {
          const isSelected = activeSem === sem.number;
          return (
            <button
              key={sem.number}
              type="button"
              data-sem-btn={sem.number}
              aria-pressed={isSelected}
              onClick={() => setActiveSem(isSelected ? null : sem.number)}
              className={`rounded-md border px-gutter-md py-gutter-sm font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap ${
                isSelected
                  ? 'border-light-primary bg-light-primary text-light-on-primary'
                  : 'border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low'
              }`}
            >
              <span data-design-text-token="label-md">Semester {sem.number}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-gutter-xl">
        {visibleSemesters.map((sem) => (
          <section
            key={sem.number}
            data-sem-panel={sem.number}
            className="flex flex-col gap-gutter-md"
          >
            <h3
              data-design-text-token="title-md"
              className="font-title text-title-md text-light-on-surface"
            >
              {sem.heading}
            </h3>
            <DataTable
              headers={sem.table.headers}
              rows={sem.table.rows}
              tableClassName="w-full min-w-[760px] border-collapse text-left"
              theadClassName="bg-light-surface-container-low border-b border-light-outline-variant"
              rowClassName=""
            />
          </section>
        ))}
      </div>

      <section className="flex flex-col gap-gutter-md pt-gutter-md">
        <h2
          data-design-text-token="headline-lg"
          className="font-headline text-headline-lg text-light-on-surface"
        >
          Specialisations
        </h2>
        <ExpandableList items={specialisations} />
      </section>
    </>
  );
}
