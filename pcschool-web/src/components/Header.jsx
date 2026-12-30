import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { label: 'Home', to: '/courses/btech-cse' },
  { label: 'Colleges', to: '/courses/btech-cse/colleges' },
  { label: 'Courses', to: '/courses/btech-cse' },
  { label: 'Exams', to: '/courses/btech-cse/admissions' },
  { label: 'Blog', to: null },
];

export default function Header() {
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-30 border-b border-light-outline-variant bg-light-surface">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-gutter-md md:gap-gutter-lg px-page-margin py-gutter-md">
        <div className="flex items-center gap-gutter-xl">
          <Link
            to="/courses/btech-cse"
            className="flex items-center gap-gutter-sm text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span
              className="flex h-8 w-8 items-center justify-center rounded-md bg-light-primary text-light-on-primary font-headline text-label-lg"
              aria-hidden="true"
            >
              PC
            </span>
            <span
              data-design-text-token="title-md"
              className="font-title text-title-md text-light-on-surface whitespace-nowrap"
            >
              PC School
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-gutter-lg">
            {navItems.map((item) => {
              const isCoursesActive =
                item.label === 'Courses' && pathname.startsWith('/courses/btech-cse');
              const isCollegesActive =
                item.label === 'Colleges' && pathname === '/courses/btech-cse/colleges';
              const isExamsActive =
                item.label === 'Exams' && pathname === '/courses/btech-cse/admissions';
              const isActive = isCoursesActive || isCollegesActive || isExamsActive;

              if (!item.to) {
                return (
                  <a
                    key={item.label}
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change whitespace-nowrap"
                  >
                    <span data-design-text-token="label-lg">{item.label}</span>
                  </a>
                );
              }

              return (
                <Link
                  key={item.label}
                  to={item.to}
                  aria-current={isActive && item.label === 'Courses' ? 'page' : undefined}
                  className={`font-label text-label-lg transition-colors duration-state-change ease-state-change whitespace-nowrap ${
                    isCoursesActive && item.label === 'Courses'
                      ? 'text-light-primary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  <span data-design-text-token="label-lg">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-gutter-sm">
          <button
            data-component-id="button-secondary"
            data-component-type="button"
            data-component-variant="secondary"
            type="button"
            className="inline-flex items-center justify-center rounded-md border border-light-outline-variant bg-light-surface px-gutter-sm md:px-gutter-md py-gutter-sm text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap"
          >
            <span data-design-text-token="label-lg">Select Goal</span>
          </button>

          <button
            data-component-id="button-with-icon"
            data-component-type="button"
            data-component-variant="with-icon"
            type="button"
            className="inline-flex items-center justify-center gap-gutter-xs rounded-md border border-light-outline-variant bg-light-surface px-gutter-sm md:px-gutter-md py-gutter-sm text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant" aria-hidden="true">
              bookmark
            </span>
            <span data-design-text-token="label-lg">Saved</span>
          </button>

          <button
            data-component-id="button-primary"
            data-component-type="button"
            data-component-variant="primary"
            type="button"
            className="inline-flex items-center justify-center rounded-md bg-light-primary px-gutter-sm md:px-gutter-md py-gutter-sm text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap"
          >
            <span data-design-text-token="label-lg">Sign In</span>
          </button>
        </div>
      </div>
    </header>
  );
}
