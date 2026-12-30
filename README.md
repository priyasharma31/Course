# PC School: B.Tech CSE Course Pages

Course information pages for B.Tech Computer Science & Engineering (CSE) in India, for Class 10–12 students, engineering aspirants and parents.

## Pages

| Page | Route | Content |
|---|---|---|
| Overview | `/courses/btech-cse` | About CSE, eligibility, suitability, CS vs CE vs IT |
| Curriculum | `/courses/btech-cse/curriculum` | Semester-wise subjects and specialisations |
| Colleges & Fees | `/courses/btech-cse/colleges` | College comparison, 4-year costs, ROI |
| Admissions | `/courses/btech-cse/admissions` | Entrance exams, lateral entry, accreditation |
| Careers & Salary | `/courses/btech-cse/careers` | Career roles, salaries, CTC vs in-hand pay |
| Higher Studies | `/courses/btech-cse/higher-studies` | Options in India and abroad |

## Tech Stack

- React
- Vite
- Tailwind CSS
- React Router

## Getting Started

You need Node.js installed.

```bash
cd pcschool-web
npm install
npm run dev
```

Open the local address shown in the terminal, usually `http://localhost:5173`.

## Build

```bash
npm run build
```

The production files are created in the `dist` folder.

## Project Structure

```
src/
  components/   Shared UI components
  data/         Course data
  pages/        Page components
  App.jsx       Main app
  main.jsx      Entry point
```

## Updating Content

Course data is kept in `src/data`. Some text may also be written directly in `src/pages`.

## Data Note

Content is based on the PCSchool Course Intelligence Report (December 2026). Fees, exam rules, salaries and visa rules change often, so verify them with official sources.
