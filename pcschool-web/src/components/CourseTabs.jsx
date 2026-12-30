import { Link, NavLink } from 'react-router-dom';

const tabs = [
  { id: 'tab-overview', label: 'Overview', to: '/courses/btech-cse', end: true },
  { id: 'tab-curriculum', label: 'Curriculum', to: '/courses/btech-cse/curriculum' },
  { id: 'tab-colleges', label: 'Colleges & Fees', to: '/courses/btech-cse/colleges' },
  { id: 'tab-admissions', label: 'Admissions', to: '/courses/btech-cse/admissions' },
  { id: 'tab-careers', label: 'Careers & Salary', to: '/courses/btech-cse/careers' },
  { id: 'tab-higher-studies', label: 'Higher Studies', to: '/courses/btech-cse/higher-studies' },
];

export default function CourseTabs() {
  return (
    <>
      <section className="flex flex-col gap-gutter-md">
        <nav
          data-component-id="breadcrumb-standard"
          data-component-type="breadcrumb"
          data-component-variant="standard"
          aria-label="Breadcrumb"
        >
          <ol className="flex flex-wrap items-center gap-gutter-sm font-body text-body-sm text-light-on-surface-variant">
            <li className="inline-flex items-center gap-gutter-sm">
              <Link
                to="/courses/btech-cse"
                className="hover:text-light-primary transition-colors duration-state-change ease-state-change"
              >
                <span data-design-text-token="body-sm">Home</span>
              </Link>
              <span className="text-light-outline" aria-hidden="true">/</span>
            </li>
            <li className="inline-flex items-center gap-gutter-sm">
              <Link
                to="/courses/btech-cse"
                className="hover:text-light-primary transition-colors duration-state-change ease-state-change"
              >
                <span data-design-text-token="body-sm">Courses</span>
              </Link>
              <span className="text-light-outline" aria-hidden="true">/</span>
            </li>
            <li aria-current="page" className="text-light-on-surface">
              <span data-design-text-token="body-sm">B.Tech CSE</span>
            </li>
          </ol>
        </nav>

        <div className="flex flex-col gap-gutter-xs">
          <h1
            data-design-text-token="display-lg"
            className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance"
          >
            B.Tech Computer Science &amp; Engineering (CSE)
          </h1>
          <p
            data-design-text-token="body-lg"
            className="font-body text-body-lg text-light-on-surface-variant"
          >
            4 Years (8 Semesters)
          </p>
        </div>
      </section>

      <div
        role="tablist"
        aria-label="B.Tech CSE sections"
        className="flex items-center gap-gutter-lg border-b border-light-outline-variant overflow-x-auto"
      >
        {tabs.map((tab) => (
          <NavLink
            key={tab.id}
            id={tab.id}
            role="tab"
            to={tab.to}
            end={tab.end}
            className={({ isActive }) =>
              `whitespace-nowrap border-b-2 py-gutter-sm font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change ${
                isActive
                  ? 'border-light-primary text-light-primary'
                  : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
              }`
            }
          >
            <span data-design-text-token="label-lg">{tab.label}</span>
          </NavLink>
        ))}
      </div>
    </>
  );
}
