# A Christmas transmission

A mobile-first, static Christmas invitation with a spy-mission reveal. It has no build step or runtime dependencies and can be hosted on GitHub Pages.

## Personalize the invitation

Add a `name` query parameter to the site URL. The name appears on the opening screen and on the invitation:

```text
https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/?name=Mum%20%26%20Nan
```

The page uses `Mum & Nan` when no name is supplied. URL-encode spaces and special characters in the value.

## Event details

The invitation is for Tuesday, 2 November 2027 at 19:00 London time. The downloadable calendar event uses an estimated 21:00 end time (two hours after the start).

## Publish with GitHub Pages

In the repository settings, open **Pages → Build and deployment**, choose **Deploy from a branch**, select `copilot/christmas-gift-reveal` and `/(root)`, then save. GitHub Pages will publish the site from the repository root.

For local preview, serve this directory with any static file server, for example:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.
