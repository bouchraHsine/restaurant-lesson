# Restaurant Complaints: interactive lesson reader
A2 Advanced, Unit 4, Lesson 2. Built with React and Vite.

## Run
    npm install
    npm run dev

## Features
Slide navigation (buttons, menu, arrow keys, swipe, URL hash), full screen, teacher cues,
matching and sorting, quizzes, unjumble, role-play mode, browser text-to-speech, writing with word count.

## Structure
`src/data.js` content, `src/Slide.jsx` slide layouts, `src/Activities.jsx` exercises, `src/main.jsx` reader.

## Deploy
Vercel or Netlify: build command `npm run build`, output folder `dist`.

## Notes
Videos: put the YouTube video ID in the `youtube` field in `src/data.js`.
Audio uses the browser's speech voices, so it varies by device.

## Videos
Put the files in `public/videos/` and set `youtube: '/videos/name.mp4'` in `src/data.js`, or paste a full YouTube link to embed it in the page.
