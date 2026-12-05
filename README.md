# TechTalkerz

<div align="center">

### A full-stack Learning Management System built on the MERN stack

Students browse and buy courses, instructors build and publish them, and every lecture, review and payment lives in one platform.

![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_9-47A248?logo=mongodb&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Payments](https://img.shields.io/badge/Payments-Razorpay-0C2451?logo=razorpay&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-yellow)

- [Features](#features) · [Tech stack](#tech-stack) · [Project structure](#project-structure) · [Getting started](#getting-started) · [API reference](#api-reference) · [Roadmap](#roadmap)

</div>

---

## Overview

**TechTalkerz** is a learning platform where instructors publish structured video courses and students enrol in them. It covers the whole lifecycle: OTP-verified signup, role-aware dashboards, a nested **Section → Sub-section** course builder with video uploads to Cloudinary, a cart and Razorpay checkout, lecture-by-lecture progress tracking, ratings and reviews, and transactional email for every important event.

The repository is split into two apps:

| App | Stack | Runs on | Source |
| --- | --- | --- | --- |
| **Client** | Create React App (React 19), Redux Toolkit, Tailwind CSS, React Router | `https://techtalkerz.in/` | [`src/`](src) |
| **Server** | Express 5, Mongoose, JWT, Cloudinary, <s>Nodemailer</s> Brevo, Razorpay | `https://techtalkerz.onrender.com` | [`server/`](server) |

---

## Features

### For students
- **Discovery** — marketing home page, category catalog pages (`/catalog/:catalogName`), course trailers, ratings and reviews.
- **Cart & checkout** — add multiple courses to a persistent cart and pay for them in one Razorpay order.
- **Learning experience** — a video player with a collapsible section/sub-section sidebar, per-lecture completion tracking, and a progress bar on the *Enrolled Courses* dashboard.
- **Reviews** — rate and review a course after enrolling; the home page shows a live review slider.
- **Account management** — profile, display picture (Cloudinary upload), password change and account deletion.

### For instructors
- **Course builder** — a three-step wizard: *Course Information* → *Course Builder* → *Publish*.
- **Rich content** — thumbnail, tags, requirements/instructions, and sections with optional lecture videos uploaded straight to Cloudinary.
- **Instructor dashboard** — students enrolled and revenue generated per course, visualised with a Chart.js pie chart.
- **Lifecycle controls** — draft/published status, in-place editing, and cascading deletes (deleting a course removes its sections and sub-sections).

### Platform
- **Auth** — OTP email verification, JWT (24 h) issued as an `httpOnly` cookie *and* returned in the body, role guards (`Student` / `Instructor` / `Admin`) on both the API and the routes.
- **Password reset** — a time-limited UUID token delivered by email, followed by a reset and a confirmation mail.
- **Transactions** — payment capture, HMAC-SHA256 signature verification, enrolment, and a success email.
- **Contact form** — validated in the UI and emailed to the support inbox.

---

## Tech stack

**Frontend**

| Area | Libraries |
| --- | --- |
| Core | React 19, Create React App (`react-scripts` 5), React Router 7 |
| State | Redux Toolkit, React Redux (slices: `auth`, `profile`, `course`, `cart`, `viewCourse`) |
| Styling | Tailwind CSS 3 with a custom `richblack` / `richblue` / `blue` / `yellow` palette, custom fonts (Inter, Edu SA Beginner, Roboto Mono) |
| UI & UX | React Hot Toast, react-hook-form, Swiper, `react-otp-input`, `react-rating-stars-component`, `@ramonak/react-progress-bar`, `react-super-responsive-table` |
| Media & data | `react-player`, `react-chartjs-2` + Chart.js, `react-markdown`, `react-type-animation` |
| HTTP | Axios via a thin `apiConnector` wrapper |

**Backend**

| Area | Libraries |
| --- | --- |
| Server | Express 5, `cors`, `cookie-parser`, `express-fileupload`, `body-parser` |
| Database | MongoDB with Mongoose 9 |
| Auth | `jsonwebtoken`, `bcrypt`, `otp-generator` |
| Storage | Cloudinary (`cloudinary` v2) for thumbnails, images and lecture videos |
| Email | <s>Nodemailer</s> Brevo with HTML templates (`server/mail/templates`) |
| Payments | Razorpay (`razorpay` v2) |

---

## Project structure

```text
TechTalkerz/
├── src/                          # React client
│   ├── pages/                    # Route-level pages (Home, Catalog, CourseDetails, Dashboard, …)
│   ├── components/
│   │   ├── common/               # Navbar, Footer, IconBtn, RatingStars, ReviewSlider, …
│   │   └── core/
│   │       ├── Auth/             # Login/Signup forms, OpenRoute, PrivateRoute
│   │       ├── Dashboard/        # Sidebar, profile, settings, add/edit course, cart
│   │       ├── ViewCourse/       # Video player and lecture sidebar
│   │       ├── Catalog/          # Course card and slider
│   │       ├── Course/           # Course details card and accordion
│   │       ├── HomePage/         # Landing page sections
│   │       └── AboutPage/        # About page sections
│   ├── services/
│   │   ├── apis.js               # Every API endpoint in one place
│   │   ├── apiConnector.js       # Axios wrapper
│   │   └── operations/           # Thunk-style API actions (auth, profile, course, settings, …)
│   ├── slices/                   # Redux Toolkit slices
│   ├── reducer/                  # Root reducer
│   ├── hooks/                    # useOnClickOutside, useRouteMatch
│   ├── utils/                    # Constants (account types, course status), helpers
│   └── data/                     # Static nav, footer and homepage data
│
├── server/                       # Express API
│   ├── index.js                  # App entry point and route mounting
│   ├── config/                   # database.js, cloudinary.js, razorpay.js
│   ├── models/                   # User, Profile, Course, Section, SubSection, Category,
│   │                             # Tag, RatingAndReview, CourseProgress, OTP
│   ├── controllers/              # Auth, ResetPassword, Profile, Course, Section,
│   │                             # Subsection, Category, RatingAndReview, courseProgress,
│   │                             # Payments, ContactUs, Tags
│   ├── routes/                   # User, Profile, Course, Payments, Contact
│   ├── middlewares/              # auth, isStudent, isInstructor, isAdmin
│   ├── mail/templates/           # HTML email templates
│   └── utils/                    # mailSender, imageUploader, secToDuration
│
├── public/                       # Static assets served by CRA
├── tailwind.config.js
└── .env.example                  # Client environment template
```

---

## Getting started

### Prerequisites

| Requirement | Notes |
| --- | --- |
| **Node.js 18+** | 20 LTS or newer recommended. |
| **npm** | Ships with Node. |
| **MongoDB** | A local `mongod` **or** a free MongoDB Atlas cluster. |
| **Cloudinary account** | Free tier is enough — needed for images and video. |
| **SMTP credentials** | Any provider (Gmail app password, Mailtrap, Brevo…) for OTP and notification mail. |
| **Razorpay account** | Test-mode keys are enough for local development. |

### 1. Clone and install

```bash
git clone https://github.com/nitesh-official/TechTalkerz.git
cd TechTalkerz

# Client dependencies
npm install

# Server dependencies
cd server && npm install && cd ..
```

### 2. Configure environment variables

**Server** — copy the template and fill it in:

```bash
cp server/.env.example server/.env
```

```ini
# server/.env
PORT=4000
DATABASE_URL=mongodb+srv://<user>:<password>@<cluster>/techtalkerz

# Cloudinary dashboard → API Keys
CLOUD_NAME=your_cloud_name
API_KEY=your_api_key
API_SECRET=your_api_secret
FOLDER_NAME=TechTalkerz            # Cloudinary folder for uploads

# SMTP
MAIL_HOST=smtp.gmail.com
MAIL_USER=your_email@gmail.com
MAIL_PASS=your_app_password

#BREVO

BREVO_API_KEY=

#JWT

JWT_SECRET=any_long_random_string

# Razorpay dashboard → API Keys (test mode)
RAZORPAY_KEY=rzp_test_xxxxxxxxxxxx
RAZORPAY_SECRET=your_key_secret
```

**Client** — create `.env` in the repository root:

```bash
cp .env.example .env
```

```ini
# .env
REACT_APP_BASE_URL=http://localhost:4000/api/v1
REACT_APP_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx   # public key id, same as RAZORPAY_KEY above
```

> **Note:** Create React App only reads `REACT_APP_*` variables from the root `.env`, and requires a restart of `npm start` after any change. Never put secrets in client variables — anything prefixed with `REACT_APP_` is bundled into the browser build.

### 3. Run both apps

```bash
npm run dev       # client on :3000 + API on :4000, both with logs
```

Or run them separately:

```bash
npm start         # client only (CRA dev server)
npm run server    # API only (nodemon, restart on change)
```

Open **http://localhost:3000**. The API health check lives at **http://localhost:4000/** and should return:

```json
{ "success": true, "message": "Your server is up and running..." }
```

### Available scripts

| Command | Location | What it does |
| --- | --- | --- |
| `npm start` | root | Start the React dev server on port 3000 |
| `npm run build` | root | Production build into `build/` |
| `npm test` | root | Run the CRA/Jest test runner (see [Known issues](#known-issues--todos)) |
| `npm run server` | root | Start the API with nodemon |
| `npm run dev` | root | Run client and server together via `concurrently` |
| `npm start` | `server/` | Start the API with plain `node` |

### Seeding a first course

There is no seed script, so a fresh database starts empty. The quickest path:

1. **Create an admin** directly in MongoDB — insert a `User` document with `accountType: "Admin"` (a `Profile` document must exist and be referenced by `additionalDetails`).
2. Call `POST /api/v1/course/createCategory` with the admin's JWT and a body like `{ "name": "Web Development", "description": "..." }`. Repeat for each category you want in the navbar.
3. **Sign up as an Instructor** in the UI, then use **Dashboard → Add Course** to create and publish a course.

---

## How it works

### Course content model

```text
Course
 ├── instructor  → User
 ├── category    → Category
 ├── ratingAndReviews → [RatingAndReview]
 ├── studentsEnrolled  → [User]
 └── courseContent → [Section]
                        └── subSection → [SubSection]   ← title, description, videoUrl, timeDuration
```

A student's progress is stored separately in `CourseProgress` (`courseID`, `userId`, `completedVideos`), and the document id is attached to the user as well, which keeps the enrolled-courses query cheap.

### Authentication flow

1. `POST /auth/sendotp` — generates a 6-digit OTP, stores it in the `OTP` collection (a TTL index expires it after **10 minutes**) and emails it.
2. `POST /auth/signup` — validates the most recent OTP for that email, bcrypt-hashes the password, creates `User` + `Profile`, and returns the new user.
3. `POST /auth/login` — verifies the password and returns a **24-hour JWT**, both as an `httpOnly` cookie and in the response body. The client stores it in `localStorage` and sends it as `Authorization: Bearer <token>` on every request.
4. `auth` middleware accepts the token from either the cookie or the `Authorization` header, then `isStudent` / `isInstructor` / `isAdmin` enforce the role.
5. On the client, `PrivateRoute` and `OpenRoute` mirror those rules so logged-out and logged-in users land on the right pages.

### Payment & enrolment flow

```text
CourseDetails "Buy Now"
   └── POST /payment/capturePayment   → server sums course prices, creates a Razorpay order (INR, amount × 100)
        └── Razorpay Checkout (client SDK)
             └── POST /payment/verifyPayment → server recomputes the HMAC-SHA256 signature
                  └── enrollStudents() → adds student to course.studentsEnrolled,
                                         creates CourseProgress, adds course to user.courses,
                                         sends the enrolment email
             └── POST /payment/sendPaymentSuccessEmail → receipt email
```

Prices are always recalculated on the server from the database — the client cannot dictate the amount.

### Transactional email

All mail is rendered from HTML templates in [`server/mail/templates`](server/mail/templates) and sent through `server/utils/mailSender.js`:

- OTP / email verification
- Password updated (notification after a change)
- Password reset link
- Course enrolment confirmation
- Payment receipt (order id, payment id, amount)
- Contact-form confirmation

---

## API reference

All routes are prefixed with **`/api/v1`**. Protected routes expect `Authorization: Bearer <token>` (or the `token` cookie); the role column shows the extra guard applied.

### Auth — `/auth`

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/sendotp` | Public | Email a 6-digit OTP for signup |
| `POST` | `/signup` | Public | Register with the OTP; creates the profile |
| `POST` | `/login` | Public | Authenticate and receive a JWT |
| `POST` | `/changepassword` | User | Change the password (sends a notification email) |
| `POST` | `/reset-password-token` | Public | Generate a reset token and email the link |
| `POST` | `/reset-password` | Public | Set a new password using the token |

### Profile — `/profile`

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/getUserDetails` | User | Full profile of the current user |
| `PUT` | `/updateProfile` | User | Update name, gender, date of birth, contact |
| `PUT` | `/updateDisplayPicture` | User | Upload a new avatar to Cloudinary |
| `GET` | `/getEnrolledCourses` | User | Enrolled courses with progress |
| `GET` | `/instructorDashboard` | Instructor | Students and revenue per course |
| `DELETE` | `/deleteProfile` | User | Delete the account and unenrol from courses |

### Courses — `/course`

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/getAllCourses` | Public | List courses |
| `POST` | `/getCourseDetails` | Public | Details for one course |
| `GET` | `/showAllCategories` | Public | All categories (used by the navbar) |
| `POST` | `/getCategoryPageDetails` | Public | Catalog page data for a category |
| `GET` | `/getAverageRating` | Public | Average rating for a course |
| `GET` | `/getReviews` | Public | Latest reviews (home page slider) |
| `POST` | `/createCourse` | Instructor | Create a course (multipart: thumbnail) |
| `POST` | `/editCourse` | Instructor | Update course fields/thumbnail |
| `GET` | `/getInstructorCourses` | Instructor | Courses owned by the instructor |
| `DELETE` | `/deleteCourse` | — | Delete a course and its content |
| `POST` | `/addSection` | Instructor | Add a section |
| `POST` | `/updateSection` | Instructor | Rename a section |
| `POST` | `/deleteSection` | Instructor | Delete a section |
| `POST` | `/addSubSection` | Instructor | Add a lecture (multipart: video) |
| `POST` | `/updateSubSection` | Instructor | Update a lecture |
| `POST` | `/deleteSubSection` | Instructor | Delete a lecture |
| `POST` | `/getFullCourseDetails` | User | Course content plus the user's progress |
| `POST` | `/updateCourseProgress` | Student | Mark a lecture complete |
| `POST` | `/createRating` | Student | Add a rating and review |
| `POST` | `/createCategory` | Admin | Create a category |

### Payments — `/payment`

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/capturePayment` | Student | Create a Razorpay order for one or more courses |
| `POST` | `/verifyPayment` | Student | Verify the signature and enrol |
| `POST` | `/sendPaymentSuccessEmail` | Student | Email the payment receipt |

### Contact — `/reach`

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/contact` | Public | Send a contact-form message |

### Response shape

Controllers respond with a consistent envelope, which is what the client's `apiConnector` handlers expect:

```json
{
  "success": true,
  "data": { },
  "message": "Human readable message"
}
```

Errors return the same object with `"success": false` and an HTTP status (`400`, `401`, `403`, `404`, `500`).

---

## Data models

| Model | Key fields |
| --- | --- |
| **User** | `firstName`, `lastName`, `email`, `password` (bcrypt), `accountType` (`Admin` / `Student` / `Instructor`), `additionalDetails → Profile`, `courses`, `courseProgress`, `image`, `token`, `resetPasswordExpires` |
| **Profile** | `gender`, `dateOfBirth`, `about`, `contactNumber` |
| **Course** | `courseName`, `courseDescription`, `whatYouWillLearn`, `instructor → User`, `courseContent → [Section]`, `ratingAndReviews`, `price`, `thumbnail`, `tag[]`, `category → Category`, `studentsEnrolled → [User]`, `instructions[]`, `status` (`Draft` / `Published`) |
| **Section** | `sectionName`, `subSection → [SubSection]` |
| **SubSection** | `title`, `timeDuration`, `description`, `videoUrl` |
| **Category** | `name`, `description`, `courses → [Course]` |
| **Tag** | `name`, `description`, `course → Course` |
| **RatingAndReview** | `user → User`, `rating`, `review`, `course → Course` (indexed) |
| **CourseProgress** | `courseID → Course`, `userId → User`, `completedVideos → [SubSection]` |
| **OTP** | `email`, `otp`, `createdAt` (TTL — expires in 10 minutes) |

---

## Security notes

- Passwords are hashed with **bcrypt**; login strips the hash before serialising the user.
- JWTs expire after **24 hours** and are signed with `JWT_SECRET`.
- Razorpay orders are re-priced on the server from the database, and payments are verified with an **HMAC-SHA256** signature of `order_id|payment_id` before any enrolment happens.
- Role middleware runs *after* `auth`, so a valid token alone is never enough for instructor-only endpoints.

**Before deploying publicly**, tighten these defaults:

- Replace the wildcard CORS policy in `server/index.js` (`origin: "*"` with `credentials: true`) with an explicit allowlist of your front-end origin.
- `DELETE /course/deleteCourse` currently has **no auth middleware**; add `auth, isInstructor` and check ownership inside the controller.
- `GET /profile/getUserDetails` returns the user document including the stored `token` and a bcrypt hash (it was not reset on this route) — strip both fields.
- Reset-password links are built with a hard-coded `http://localhost:3000`; make the client URL an environment variable.
- The reset token is stored unhashed with a 5-minute expiry — hash it, and invalidate it after use.
- The JWT is persisted in `localStorage` even though login already sets an `httpOnly` cookie; prefer the cookie to reduce XSS exposure.

---

## Troubleshooting

| Symptom | Likely cause / fix |
| --- | --- |
| Navbar catalog is empty, catalog pages 404 | No categories exist yet — create one via `/course/createCategory` (see [Seeding](#seeding-a-first-course)). |
| `Database Connection Failed` and the process exits | `DATABASE_URL` is wrong or the IP is not allowlisted on Atlas. |
| `Could Not Send OTP` | Wrong `MAIL_HOST` / `MAIL_USER` / `MAIL_PASS`. Gmail needs an **App Password**, not your login password. |
| Thumbnail or video upload fails | Cloudinary keys are missing or `FOLDER_NAME` points nowhere. |
| `Could Not make Payment` / `Razorpay SDK failed to load` | Missing `REACT_APP_RAZORPAY_KEY_ID`, no internet access to the Razorpay CDN, or a domain-restricted test key. |
| Client shows stale data / 401s | `REACT_APP_BASE_URL` is wrong, or the token expired — log out and back in. |
| Tailwind classes not applied | `tailwind.config.js` must sit in the project root (CRA 5 auto-detects it) and the dev server must be restarted. |

---

## Roadmap

- [ ] Admin dashboard UI (categories can be created through the API only today)
- [ ] Search, filters and sorting on the catalog
- [ ] Rich quiz/assignment support per section
- [ ] Certificates of completion
- [ ] Course preview lessons for logged-out visitors
- [ ] Automated tests and CI

---

## Known issues & TODOs

These are tracked honestly so contributors know where to start:

- **`npm test` fails** — `src/App.test.js` is still the CRA placeholder. It asserts a "learn react" link that no longer exists, and the Jest setup in `react-scripts` 5 cannot resolve `react-router/dom` for React Router 7. Fix by mocking the router or moving to Vitest later.
- `deleteAccount` skips cleanup of `CourseProgress` documents (the call sits after the early `return`), and the user-delete calls are not awaited consistently.
- `Category.name` has a typo in the schema (`requied` instead of `required`), so names are not enforced.
- The `Tag` model and its controller are not wired to any route yet.
- Occasionally duplicated dashboard route (`dashboard/Settings` vs `dashboard/settings`) in `src/App.js`; the sidebar uses the lowercase one.
- `resetPassword` builds reset URLs with a hard-coded localhost base.
- Several `console.log` calls remain across controllers and services.

---

## Contributing

1. Fork the repository and create a feature branch: `git checkout -b feature/my-feature`.
2. Keep changes focused; follow the existing folder conventions (`controllers` → `routes`, `slices` → `services/operations`).
3. Run `npm start` and `npm run server` and confirm both apps work before opening a PR.
4. Open a pull request describing **what** changed and **why**.

Found a bug or have an idea? Open an [issue](https://github.com/nitesh-official/TechTalkerz/issues).

---

## License

Released under the [MIT License](LICENSE) © 2026 Nitesh Singh Kushwaha.

<div align="center">

**TechTalkerz** — *learn, build, teach.*

<sub>Built with the MERN stack, Tailwind CSS, Cloudinary, <s>Nodemailer</s> Brevo and Razorpay.</sub>

</div>
