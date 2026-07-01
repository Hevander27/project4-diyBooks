# WEB103 Project 4 - *DIY Books*

Submitted by: **Hevander Da Costa**

About this web app: **DIY Books is a custom book personalizer. Users design their own book — choosing cover type, cover color, size, page style, and extras — while a live visual preview and running price update with every selection. Finished designs are saved to a PostgreSQL database, and users can browse, edit, and delete their creations. Impossible combinations (like a leather-bound pocket book) are blocked early and rejected on submit with a clear message.**

Time spent: **X** hours

## Tech Stack

- **Frontend:** React + Vite, React Router
- **Backend:** Node.js + Express (body-parser, CORS)
- **Database:** PostgreSQL (hosted on Render)

## Required Features

The following **required** functionality is completed:

- [x] **The web app uses React to display data from an API**
- [x] **Data is supplied to the app using a Render PostgreSQL database**
- [x] **The web app uses a Render PostgreSQL database**
- [x] **The PostgreSQL database includes a table that matches the data displayed** (`custom_books`, plus option catalog tables)
- [x] **The web app has a well-structured user interface**
- [x] **The app provides multiple customizable features** (cover type, cover color, size, page style, extras)
- [x] **Each customizable feature has multiple options** (e.g. Paperback / Hardcover / Leather-bound; 6 cover colors; etc.)
- [x] **The price of the CustomItem changes dynamically / total price is displayed** as options are selected
- [x] **The visual interface changes in response to at least one feature** — the book preview recolors with the cover color and changes thickness/finish/proportions with cover type and size (a visible change beyond text)
- [x] **The web app allows the user to save a new CustomItem**
- [x] **Users can view a list of all submitted CustomItems** (`/books`)
- [x] **Impossible feature combos produce an appropriate error message** (validated on the client and again on the server)
- [x] **Saved CustomItems can be updated and deleted** from the list view

## Stretch Features

The following **stretch** features are implemented:

- [x] **User is alerted to impossible combos early** — incompatible options are disabled (greyed out / struck through) in the customizer before submission

## Customization Rules

- **Leather-bound** covers are not available in **Pocket** size → Pocket is disabled when Leather-bound is chosen.
- A **Dust Jacket** requires a **Hardcover** or **Leather-bound** cover → Dust Jacket is disabled for Paperback.

## Architecture

```
server/
  db/db.js               # pg Pool -> Render Postgres (SSL)
  db/reset.js            # creates + seeds option tables and custom_books
  controllers/options.js      # getOptions (all feature catalogs)
  controllers/customBooks.js  # get / getById / create / update / delete (+ server-side combo validation)
  routes/options.js           # GET /api/options
  routes/customBooks.js       # /api/custombooks CRUD
  server.js                   # mounts routers

client/
  src/services/OptionsAPI.jsx       # getOptions
  src/services/CustomBooksAPI.jsx   # get/create/update/delete
  src/utilities/calcPrice.js        # live total-price calculation
  src/utilities/validation.js       # impossible-combo rules (shared by form + early disable)
  src/components/BookPreview.jsx     # the live visual book that changes with selections
  src/components/CustomizerForm.jsx  # shared create/edit customizer
  src/components/BookCard.jsx        # saved book in the list view (edit/delete)
  src/pages/CreateCustomBook.jsx     # "/"  build a new book
  src/pages/ViewCustomBooks.jsx      # "/books" list all saved
  src/pages/EditCustomBook.jsx       # "/edit/:id" edit a saved book
```

### API Routes

| Method | Route | Description |
| ------ | ----- | ----------- |
| GET | `/api/options` | All customizable feature catalogs |
| GET | `/api/custombooks` | All saved custom books |
| GET | `/api/custombooks/:id` | One saved custom book |
| POST | `/api/custombooks` | Create a custom book |
| PUT | `/api/custombooks/:id` | Update a custom book |
| DELETE | `/api/custombooks/:id` | Delete a custom book |

## Getting Started

1. **Database** — create a PostgreSQL database on Render and put its connection values in `server/.env`:
   ```
   PGDATABASE="..."
   PGHOST="...oregon-postgres.render.com"
   PGPASSWORD="..."
   PGPORT=5432
   PGUSER="..."
   ```
2. **Backend** — from `server/`: `npm install`, then `npm run reset` to create + seed the tables, then `npm run dev` (API on `http://localhost:3000`).
3. **Frontend** — from `client/`: `npm install`, then `npm run dev`. Vite proxies `/api` to the backend. Open `http://localhost:5173`.

## Video Walkthrough

Here's a walkthrough of implemented features:



<img width="612" height="360" alt="Screen%20Recording%20-%20Jul%201%2C%202026-2" src="https://github.com/user-attachments/assets/963e80be-1acf-42fa-a4c4-bf4b45cae560" />



<!-- Replace the link above with your own GIF. -->
GIF created with ...  GIF tool here

## Notes

- Boilerplate structure is based on the CodePath `web103-lab3-exemplar` (React Router + Express + `pg`), extended from read-only to full CRUD.
- Price logic and combo validation live in dedicated `utilities/` files, and the validation rules are shared by both the live customizer (to disable options early) and form submission.

## License

Copyright 2026 Hevander Da Costa

Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except in compliance with the License. You may obtain a copy of the License at

> http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.
