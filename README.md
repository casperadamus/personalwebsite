# personalwebsite

My personal homepage: work, projects, photos and the occasional post.
Live at <https://casperadamus.github.io/personalwebsite/>.

Built with React (Create React App) and served by GitHub Pages from the
`docs/` folder on `main`.

## Updating content

Almost everything lives in **`src/content.js`**: bio, resume entries,
skills, projects, photos and blog posts. The guide at the top of that file
explains each field.

- Images go in `public/images/` and are referenced by filename.
- The resume PDF is `public/resume.pdf`. Replace the file to update it.
- Blog posts and photos only show up in the menu once there is at least
  one published entry. Posts marked `draft: true` show locally but not on
  the live site.

## Running locally

```sh
npm install
npm start         # http://localhost:3000/personalwebsite
npm test          # smoke tests
```

## Deploying

```sh
npm run deploy    # builds into docs/
git add docs && git commit -m "deploy" && git push
```

GitHub Pages picks up the new `docs/` within a minute or two of the push.

## Branches

- `main` is what's live.
- `dev` is for work in progress. Merge it into `main`, then deploy.
