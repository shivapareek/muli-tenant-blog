# Multi-Tenant Blog Platform 🚀

A robust and scalable multi-tenant blog engine built with Node.js, Express, and MongoDB. This platform allows different clients (tenants) to run their own isolated blogs, each with unique users and content, all managed from a single codebase and database.

![Node.js](https://img.shields.io/badge/Node.js-18.x-339933?style=for-the-badge&logo=node.js)
![Express.js](https://img.shields.io/badge/Express.js-4.x-000000?style=for-the-badge&logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-6.x-47A248?style=for-the-badge&logo=mongodb)
![Passport.js](https://img.shields.io/badge/Passport.js-0.6-34E27A?style=for-the-badge&logo=passport)
![EJS](https://img.shields.io/badge/EJS-3.1-A91E50?style=for-the-badge&logo=javascript)

## ✨ Key Features

-   **Dynamic Subdomain Routing**: Each tenant gets their own unique subdomain (e.g., `acme.blog.com`, `stark-industries.blog.com`). The application automatically identifies the tenant from the URL.
-   **Complete Data Isolation**: Posts, users, and settings for one tenant are completely separate and inaccessible to others, ensuring security and privacy.
-   **Multi-User Authentication**: Each tenant manages its own set of users. Secure registration and login are handled per-tenant using Passport.js.
-   **Full Blog Functionality**: Standard CRUD (Create, Read, Update, Delete) operations for blog posts.
-   **Modern & Responsive UI**: A sleek, dark-themed, and responsive user interface built with Bootstrap 5 and custom styling for a premium user experience on any device.
-   **Centralized Management**: A single, unified codebase makes maintenance, updates, and deployment simple.

---

## 🛠️ Tech Stack

-   **Backend**: **Node.js** with **Express.js** for building the robust and scalable server-side application.
-   **Database**: **MongoDB** with **Mongoose** for a flexible, NoSQL data structure that's perfect for handling tenant-specific data.
-   **Authentication**: **Passport.js** for secure and session-based user authentication middleware.
-   **View Engine**: **EJS (Embedded JavaScript)** for dynamically rendering server-side HTML.
-   **Frontend**: HTML, CSS, **Bootstrap 5**, and **Font Awesome** for a responsive and modern user interface.

---

## ⚙️ Getting Started

Follow these instructions to get a local copy up and running for development and testing purposes.

### Prerequisites

-   **Node.js** (v16 or higher)
-   **npm** (Node Package Manager)
-   **MongoDB** (Make sure your MongoDB server is running)

### Installation

1.  **Clone the repository:**
    ```sh
    git clone [https://github.com/your-username/multi-tenant-blog.git](https://github.com/your-username/multi-tenant-blog.git)
    cd multi-tenant-blog
    ```

2.  **Install dependencies:**
    ```sh
    npm install
    ```

3.  **Create an environment file:**
    Create a `.env` file in the root of the project and add the following variables.

    ```env
    MONGO_URI=mongodb://localhost:27017/multitenant-blog
    SESSION_SECRET=a_very_strong_and_secret_key
    BASE_URL=localhost:3000
    ```
    > **Note**: `BASE_URL` is used for subdomain routing. For local testing, you'll need to edit your hosts file (`/etc/hosts` on Mac/Linux or `C:\Windows\System32\drivers\etc\hosts` on Windows) to point your test subdomains to your local machine.
    >
    > For example:
    > `127.0.0.1 tenant1.localhost`
    > `127.0.0.1 tenant2.localhost`

4.  **Run the application:**
    ```sh
    npm start
    ```
    The application will be running on `http://localhost:3000`. You can then access your tenants at `http://tenant1.localhost:3000`, etc.

---

## 🏗️ How Multi-Tenancy Works

The core of the multi-tenancy logic is a custom middleware that runs on every request.

1.  **Subdomain Detection**: The middleware extracts the subdomain from the request's hostname (e.g., `acme` from `acme.localhost:3000`).
2.  **Tenant Lookup**: It queries the database to find a tenant that matches the detected subdomain.
3.  **Request Scoping**: If a tenant is found, the tenant's information is attached to the request object (`req.tenant`).
4.  **Data Isolation**: All subsequent database queries in the controllers are scoped using the `tenantId` from `req.tenant`. This ensures that `Post.find()` on `acme.blog.com` will only ever return posts belonging to the "Acme" tenant.

---

## 🖼️ Screenshots

*(Placeholder for screenshots of your application)*

| Login Page (Tenant A)                                   | Blog Homepage (Tenant B)                                    | Create Post Form                                  |
| ------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------- |
| ** | ** | ** |

---

## 📄 License

This project is licensed under the MIT License. See the `LICENSE` file for details.
