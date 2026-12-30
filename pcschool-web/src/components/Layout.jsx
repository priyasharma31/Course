import { Outlet } from 'react-router-dom';
import Header from './Header.jsx';
import CourseTabs from './CourseTabs.jsx';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-light-background">
      <Header />
      <main className="mx-auto w-full max-w-[1200px] flex-1 px-page-margin py-gutter-xl">
        <div className="flex flex-col gap-gutter-xl">
          <div
            data-component-id="tabs-horizontal"
            data-component-type="tabs"
            data-component-variant="horizontal"
            className="flex flex-col gap-gutter-xl"
          >
            <CourseTabs />
            <div role="tabpanel" className="flex flex-col gap-section">
              <Outlet />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
