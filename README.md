<img src=".github/banner.webp" alt="Password manager: a full-stack practice app" width="100%">

# Password manager

**Save, copy, edit and delete logins in one simple page.** A small full-stack project: a React page, an Express server and a MongoDB database that talk to each other.

> **For learning only.** Passwords are stored as plain text and the server has no sign-in. Do not keep real passwords in it. If you do want a real one, use an established password manager.

## What is inside

- Add a login, show or hide the password, copy any field with one click
- Edit and delete, with a short message after each action
- A server with three routes: read, save and delete ([`backend/server.js`](backend/server.js))

## How it works

The whole round trip of a full-stack app, in three files.

<a href=".github/flow.svg"><picture><source media="(max-width: 600px)" srcset=".github/flow-phone.svg"><img src=".github/flow.svg" width="100%" alt="How Password manager works: Fill the form, then React checks it, then Express, then MongoDB, then Your list"></picture></a>

<details><summary>The same steps in words, with the files that do them</summary>

1. **Fill the form.** Site, name and password. <sub>you</sub> [`Manager.jsx`](src/components/Manager.jsx)
2. **React checks it.** At least 4 letters, gives it an id. <sub>screen</sub> [`Manager.jsx`](src/components/Manager.jsx)
3. **Express.** Three routes: read, save, delete. <sub>server</sub> [`server.js`](backend/server.js)
4. **MongoDB.** One collection, plain text: practice only. <sub>data</sub> [`server.js`](backend/server.js)
5. **Your list.** Copy with a click, edit, delete. <sub>screen</sub> [`Manager.jsx`](src/components/Manager.jsx) → step 1 (edit = delete the old, save the new)

</details>

## Built with

React, Vite and Tailwind CSS in front. Node.js, Express and MongoDB behind.

## Run it

You need Node.js and MongoDB running on your computer.

```bash
git clone https://github.com/sakshamXcode/Password-Manager-App.git
cd Password-Manager-App/backend
cp .env.example .env
npm install
node server.js
```

Then, in a second window, from the main folder:

```bash
npm install
npm run dev
```

## What I would build next

Encryption in the browser before anything is saved, a sign-in, and one database entry per user.

---

More of my projects, and a small toy version of me that dances: **[sakshamxcode.github.io](https://sakshamxcode.github.io)**
