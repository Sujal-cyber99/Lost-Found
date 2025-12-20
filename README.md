# FindersKeepers

This is a Next.js application called FindersKeepers, a platform for posting and finding lost items.

## Getting Started

First, install the dependencies:

```bash
npm install
```

Next, create an environment file by copying the example:

```bash
cp .env.local.example .env.local
```

You will need a Google Maps API key to run this application. You can get one from the [Google Cloud Console](https://console.cloud.google.com/google/maps-apis). Make sure to enable the "Maps JavaScript API".

Add your API key to the `.env.local` file:

```
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=YOUR_API_KEY_HERE
```

Finally, run the development server:

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

You can start by looking at `src/app/page.tsx`.
