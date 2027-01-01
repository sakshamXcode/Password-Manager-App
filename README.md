<img src=".github/banner.webp" alt="Password manager: a full-stack practice app" width="100%">

# Password manager

**Save, copy, edit and delete logins in one simple page.** A small full-stack project: a React page, an Express server and a MongoDB database that talk to each other.

> **For learning only.** Passwords are stored as plain text and the server has no sign-in. Do not keep real passwords in it. If you do want a real one, use an established password manager.

## What is inside

- Add a login, show or hide the password, copy any field with one click
- Edit and delete, with a short message after each action
- A server with three routes: read, save and delete ([`backend/server.js`](backend/server.js))

## See it at work

<picture><source media="(max-width: 600px) and (prefers-reduced-motion: reduce)" srcset=".github/film-phone-still.webp"><source media="(prefers-reduced-motion: reduce)" srcset=".github/film-still.webp"><source media="(max-width: 600px)" srcset=".github/film-phone.webp"><img src=".github/film.webp" width="100%" alt="Password manager. What: A small full-stack app: a form in React, a server in Express, a collection in MongoDB. Why: To understand how a web app really works, you have to build the whole trip once. How: 1. Fill the form. Site, name, password. React checks that nothing is too short. 2. It travels to the database. React sends it to an Express server, and that writes it into MongoDB. 3. Your list comes back. Copy, edit or delete with one click. Made for practice: nothing is encrypted."></picture>

## Who it is for

<picture><source media="(max-width: 600px)" srcset=".github/use-phone.svg"><img src=".github/use.svg" width="100%" alt="Who it is for. Somebody who learns full stack and wants to see all the parts at once. A teacher who needs a small example with a real database. A developer who wants a starting point for a form that saves things."></picture>

## How it works

The whole round trip of a full-stack app, in three files.

<picture><source media="(max-width: 600px)" srcset=".github/flow-phone.svg"><img src=".github/flow.svg" width="100%" alt="How Password manager works: Fill the form, then React checks it, then Express, then MongoDB, then Your list. One example, Save one login: 1. github.com, sam.roy, a password. 2. Long enough? Then it gets its own id. 3. POST to the server on port 3000. 4. One more document in the collection. 5. The new line is in your list. One click copies it."></picture>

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
