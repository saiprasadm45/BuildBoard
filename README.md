# 🚀 BuildBoard

> **Discover what people are building. Share what you've built.**

BuildBoard is a community-driven platform where makers, developers,
designers, founders, and creators can showcase their projects and
discover interesting work built by people around the world.

From side projects and open-source tools to SaaS products and weekend
experiments, BuildBoard gives creators a place to put their work in
front of a wider audience.

**Repository:**
[github.com/saiprasadm45/BuildBoard](https://github.com/saiprasadm45/BuildBoard)

------------------------------------------------------------------------
<p align="center">
  <img src="/public/home.png" alt="Project Screenshot" width="600">
</p>

------------------------------------------------------------------------


## ✨ Features

### 🌍 Discover Projects

-   Explore projects shared by creators in the community.
-   Browse featured projects highlighted on the platform.
-   Discover recently added projects.
-   Open a project's live website directly from its listing.
-   View project details, tags, and when the project was added.

### 🔐 Authentication

-   Sign in and manage authentication with **Clerk**.
-   Project submission is available to authenticated users.
-   Visitors can browse publicly approved projects.

### 📤 Submit a Project

Authenticated users can share a project by providing: - **Project name**
--- the name people will recognize. - **Website URL** --- a link to the
live project. - **Tagline** --- a short introduction to the project. -
**Description** --- what the project does and why it exists. - **Tags**
--- relevant keywords that help others understand and discover it.

New submissions are sent for review and do not appear publicly until
approved.

### 👍 Community Voting

-   Upvote or downvote projects.
-   See community feedback on project listings.
-   Help interesting and useful projects stand out.

### 🛡️ Admin Dashboard & Moderation

-   A protected admin portal for authorized administrators.
-   Review submitted projects.
-   Approve or reject pending submissions.
-   Remove projects that have already been approved.
-   Keep unapproved and rejected submissions off the public discovery
    pages.

Admin access is restricted to authorized admins; signing in as a regular
user does not grant access to the admin portal.

### 📱 Responsive Experience

-   Clean interface across desktop, tablet, and mobile.
-   Reusable UI components.
-   Built with Tailwind CSS and Shadcn UI.

------------------------------------------------------------------------

## 🔄 How It Works

1.  **Explore** --- Browse projects that have been approved for the
    community.
2.  **Sign in** --- Authenticate with Clerk to unlock project
    submission.
3.  **Submit** --- Share your project details, website, tagline,
    description, and tags.
4.  **Review** --- Your submission enters the admin review queue.
5.  **Moderate** --- An authorized admin approves or rejects the
    submission.
6.  **Discover & vote** --- Approved projects become visible to the
    community, where people can visit the live website and vote.

### Project Visibility

  Status     Publicly visible?   Admin action
  ---------- ------------------- ------------------------------------
  Pending    No                  Review and approve or reject
  Approved   Yes                 Can remain published or be removed
  Rejected   No                  Remains unpublished

------------------------------------------------------------------------

## 🧰 Tech Stack

  -----------------------------------------------------------------------------------
  Technology                                      Role
  ----------------------------------------------- -----------------------------------
  [Next.js](https://nextjs.org/)                  React framework and application
                                                  routing

  [TypeScript](https://www.typescriptlang.org/)   Static typing

  [Tailwind CSS](https://tailwindcss.com/)        Styling and responsive layouts

  [Shadcn UI](https://ui.shadcn.com/)             UI components

  [Clerk](https://clerk.com/)                     Authentication

  [PostgreSQL](https://www.postgresql.org/)       Relational database

  [Neon](https://neon.tech/)                      Hosted PostgreSQL

  [Drizzle ORM](https://orm.drizzle.team/)        Type-safe database access and
                                                  schema management

  [Zod](https://zod.dev/)                         Input and data validation
  -----------------------------------------------------------------------------------

------------------------------------------------------------------------

## 📁 Project Structure

A high-level overview of the main folders:

``` text
BuildBoard/
├── app/                 # App routes, pages, layouts, and route-level UI
│   ├── admin/            # Admin portal
│   ├── explore/          # Project discovery page
│   ├── products/         # Project detail pages
│   └── submit/           # Project submission route
├── components/          # Shared and feature-specific UI components
│   ├── admin/
│   ├── common/
│   ├── forms/
│   ├── landing-page/
│   └── products/
├── db/                  # Database connection, schema, and seed data
├── drizzle/             # Drizzle migration files and snapshots
├── lib/                 # Server actions, validation, and application logic
│   ├── admin/
│   └── products/
├── public/              # Static assets
├── types/               # Shared TypeScript types
├── .env.example         # Environment variable template
└── README.md
```

This is an intentionally simplified overview of the project, not a
complete file-by-file listing.

------------------------------------------------------------------------

## ⚙️ Getting Started

### Prerequisites

Before running BuildBoard locally, make sure you have:

-   [Node.js](https://nodejs.org/) installed.
-   npm (included with Node.js).
-   A [Neon](https://neon.tech/) PostgreSQL database.
-   A [Clerk](https://clerk.com/) application.

### 1. Clone the repository

``` bash
git clone https://github.com/saiprasadm45/BuildBoard.git
cd BuildBoard
```

### 2. Install dependencies

``` bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root and add:

``` env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
DATABASE_URL=
```

Get the Clerk keys from your Clerk application dashboard and the
PostgreSQL connection string from your Neon dashboard.

Keep secret values private. **Never commit `.env.local` or expose
`CLERK_SECRET_KEY` in client-side code.**

### 4. Start the development server

``` bash
npm run dev
```

Open <http://localhost:3000> in your browser.

------------------------------------------------------------------------

## 🔐 Security Notes

-   Authentication is handled by Clerk.
-   Admin pages and admin operations are intended for authorized
    administrators only.
-   Server-side authorization must protect admin actions; hiding admin
    UI from regular users is not sufficient security by itself.
-   Validate submitted data before it is stored.
-   Keep database credentials and Clerk secret keys in environment
    variables.
-   Do not commit `.env.local` or other files containing secrets.

------------------------------------------------------------------------

## 🤝 Contributing

Contributions, ideas, and suggestions are welcome.

1.  Fork the repository.
2.  Create a branch for your change.
3.  Make and test your changes.
4.  Commit your work with a clear commit message.
5.  Open a pull request describing what you changed.

For larger changes, consider opening an issue first to discuss the
proposal.

------------------------------------------------------------------------

## 📄 License

This project is distributed under the license included in the
repository. See the [`LICENSE`](./LICENSE) file for details.

------------------------------------------------------------------------

**Built for people who love making things. ❤️**
