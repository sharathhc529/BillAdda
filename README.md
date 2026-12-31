# BillAdda

BillAdda splits group expenses and keeps food orders, then shares the list on WhatsApp.

- **Groups and expenses:** split between everyone or only some people, see who owes whom, and settle up in few payments.
- **Food orders:** add items with − and +, add prices now or later, and get the total.
- **Voice:** tap once to keep listening, or hold the button while you talk. Say "2 masala dosa", "make it 4", "one more coffee" or "remove coffee". This needs a browser with speech recognition, such as Chrome, and usually an internet connection.
- **Five languages:** English, Kannada, Hindi, Tamil and Telugu, with a switch at the top for the two you choose.
- **Installable and offline:** add it to a phone's home screen once it is served over HTTPS.

There is no account and no server. Data stays in the browser on one device, so clearing that browser's data deletes it.

## Use it on Android

Open <https://sharathhc529.github.io/BillAdda/> in Chrome, then choose **Install app** or **Add to Home screen** from the menu. Every change to `main` is tested and published there by GitHub Actions.

## Run it

Needs Node.js 22.12 or newer.

```sh
npm install
npm run dev      # development
npm test         # tests
npm run build    # production files in dist/
npm run preview  # serve dist/ locally
```

`dist/` is a static site and can be hosted anywhere, including in a subfolder.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/App.jsx` | State and actions |
| `src/screens/` | One file per screen |
| `src/lib/` | Splitting, voice phrases, storage, sharing, dates |
| `src/locales/` | One translation file per language |

The translations have not yet been checked by native speakers.
