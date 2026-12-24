# Follow one website through Folio

## 1. Startup and sign-in

Start-Folio.cmd launches main.py. The FastAPI lifespan registers the four models using backend/database/__init__.py. backend/core/config.py reads the root .env, and backend/database/connection.py yields a SQLAlchemy session for each request. The root page serves dist/index.html. React starts at frontend/src/app.jsx. services/api.js sends requests to the same server.

Open pages/Account.jsx and follow the login call to backend/routes/auth.py. Pydantic checks the payload in schemas/auth.py. services/auth.py looks up the user and core/security.py checks the bcrypt hash. A signed JWT identifies the user on later requests. Keeping the same JWT_SECRET preserves signature compatibility. Every site management operation checks both the site ID and the current owner.

## 2. Building and publishing

Dashboard.jsx lists a user's sites. WebsiteEditor.jsx holds the four form steps. Entries.jsx handles repeatable doctors, menu items, projects, homes and reviews. Uploads go to /api/upload. services/cloudinary_service.py validates JPG, PNG or WebP, checks dimensions, corrects orientation, resizes to at most 1800 pixels and uploads WebP bytes. Website JSON holds returned URLs. Keep uploads under 5 MB and 18 megapixels. A visitor with a public image URL can access that image.

The final form step posts a new website or updates an existing one. The API saves the nested business profile in business_profiles.data. The original owner and slug stay in separate columns. Drafts can be resumed or deleted. Unsaved edits in the form are held in React memory.

DesignPicker.jsx previews each plan with the same templates/Site.jsx used on public links. The industry chooses Hospital, Restaurant, Technology or Estate. The tier selects the layout and controls. Common.jsx supplies gallery, reviews, FAQ, enquiries, contact and map components. Restaurant.jsx passes events between the venue and reviews. web.css controls the public layouts. styles/builder.css controls the editor and dashboard.

Checkout.jsx sends the tier index. backend/core/catalog.py defines the authoritative prices. services/publishing.py saves the paid test order and unique slug in one transaction. If a slug collides, the service retries with a number. A repeat checkout returns the same published site. The public read joins the order, checks paid status and removes fields outside the selected tier. Live edits keep the same link.

## 3. Requests and data

A visitor submits a request at /api/public/site/{slug}/requests. The site must be published. The owner chooses Manage site and Refresh inbox. Inbox.jsx lists requests and toggles Handled or New. There is no automatic booking confirmation.

~~~mermaid
erDiagram
    USERS ||--o{ BUSINESS_PROFILES : owns
    BUSINESS_PROFILES ||--o| ORDERS_PAYMENTS : has
    BUSINESS_PROFILES ||--o{ ENQUIRIES : receives
~~~

The users.id primary key is referenced by business_profiles.owner. A website can have zero or one order because orders_payments.site is unique. It can receive many enquiries. Both child tables refer to business_profiles.id. The tier index runs from 0 through 3. Pricing and themes remain in code. No new database tables were introduced.

~~~sql
SELECT b.id, b.data->>'company' AS company, b.slug, o.amount, o.status,
       (SELECT count(*) FROM enquiries e WHERE e.site=b.id) AS enquiries
FROM business_profiles b
LEFT JOIN orders_payments o ON o.site=b.id
ORDER BY b.id;
~~~

## Five suggested areas of responsibility

| Owner | Focus | Starting points for review |
| --- | --- | --- |
| Jeevan | Template rendering, tier rules and publishing | templates/Site.jsx, industry components, services/publishing.py |
| Member 2 | Builder UI and form validation | pages/, components/Entries.jsx, styles/builder.css |
| Member 3 | Account security and profile CRUD | routes/auth.py, services/websites.py, schemas/, core/security.py |
| Member 4 | PostgreSQL, data integrity and image storage | database/, models/, services/cloudinary_service.py |
| Member 5 | Checkout, enquiries and end-to-end QA | pages/Checkout.jsx, components/Inbox.jsx, services/enquiries.py, tests/ |

Keep the original prototype attribution. Each person should implement, test and commit their own improvements on a branch. Review the pull requests together. Confirm that a five-person team is accepted for the assessment.
