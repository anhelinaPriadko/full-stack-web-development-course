# Full Stack Open

Solutions for Parts 0–5 of the University of Helsinki's Full Stack Open course (CSM141081).

**Phonebook** · [Live application](https://phonebook-backend-wumg.onrender.com/) · [Contacts API](https://phonebook-backend-wumg.onrender.com/api/persons) · [Deployment repository](https://github.com/anhelinaPriadko/full-stack-part3-backend-deploy)

## Exercises

| Part | Exercises | Solutions |
| --- | --- | --- |
| 0 | 0.1–0.6 | Reading and [sequence diagrams](part0) |
| 1 | 1.1–1.14 | [Course information](part1/course-info), [Unicafe](part1/unicafe), [Anecdotes](part1/anecdotes) |
| 2 | 2.1–2.20 | [Courses](part2/course-info), [Phonebook](part2/phonebook), [Countries](part2/data-for-countries) |
| 3 | 3.1–3.22 | [Phonebook API and production build](part3/phonebook) |
| 4 | 4.1–4.23 | [Blog list API and tests](part4/bloglist) |
| 5 | 5.1–5.31 | [Blog list frontend and component tests](part5/bloglist-frontend), [Playwright tests](part5/bloglist-e2e) |

## Run locally

Use Node.js 24 and run `npm ci` in each project directory you want to use. Run React projects with `npm run dev`. Keep local `.env` files out of Git.

### Phonebook and Countries

- In `part3/phonebook`, set `MONGODB_URI` in `.env` and run `npm start`. Open [localhost:3001](http://localhost:3001/) to use the bundled frontend.
- For frontend development, leave the backend on port 3001 and run `npm run dev` in `part2/phonebook`.
- In `part2/data-for-countries`, set `VITE_WEATHER_KEY` in `.env.local` to enable weather data from OpenWeatherMap.

### Blog list

In `part4/bloglist`, set `PORT=3003`, `MONGODB_URI`, `TEST_MONGODB_URI` and `SECRET` in `.env`. Use a separate, disposable MongoDB database named `bloglist_test` for `TEST_MONGODB_URI`. The tests clear its blogs and users.

| Directory | Command | Purpose |
| --- | --- | --- |
| `part4/bloglist` | `npm run dev` | Start the development API |
| `part4/bloglist` | `npm test` | Run backend tests |
| `part5/bloglist-frontend` | `npm run dev` | Start the React app on port 5173 |
| `part5/bloglist-frontend` | `npm test` | Run component tests |

For end-to-end testing, stop the development API and run `npm run start:test` in `part4/bloglist`. Keep the frontend running on port 5173. In `part5/bloglist-e2e`, run `npx playwright install chromium` once, then `npm test`. Run the backend and Playwright test suites separately because they share the test database.
