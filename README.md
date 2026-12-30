# Study Planner

A small study planning app built with HTML, CSS, and vanilla JavaScript.

## Pages

- **Overview** (`index.html`): shows a summary and study tasks.
- **Plan** (`plan.html`): add, filter, complete, and delete tasks on the page.
- **Resources** (`resources.html`): fetches sample content from JSONPlaceholder and lets you search it.
- **Profile** (`profile.html`): view and update your saved name and email.
- **Sign in** (`login.html`): a simulated sign-in form with signed-in and signed-out states.

## Run

Open the folder in Visual Studio Code and start a static server, for example with the Live Server extension. Alternatively, run this from the project folder:

```text
py -m http.server 8000
```

Then open `http://localhost:8000/login.html`. The server only serves static files; an Internet connection is required to load resources.

## Features

- Navigation between four protected pages and a separate sign-in page.
- The signed-in name and email are saved in `localStorage`; the password is never saved.
- The profile form updates the saved name and email.
- Native HTML form validation and confirmation messages.
- Resources load asynchronously, with a retry option if loading fails.
- Editable sample tasks based on HTML, Flexbox, and JavaScript.

Task changes reset when you navigate to another page or reload. No form data is sent to a server. JSONPlaceholder only provides sample content for the Resources page.
