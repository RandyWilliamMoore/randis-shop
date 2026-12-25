window.SOFTWARE = [
 {
  "kind": "software",
  "slug": "randis-uds",
  "name": "Randis UDS",
  "by": "Randy",
  "version": "0.1.17",
  "blurb": "The app everything in this shop was made with. A universal software with no fixed purpose: describe what you need, and the LLM inside it builds that into the app while you're using it.",
  "download": "https://github.com/RandyWilliamMoore/randis-uds/releases/tag/v0.1.17",
  "source": "https://github.com/RandyWilliamMoore/randis-uds",
  "new": [
   "Everything in the Randis Shop comes with it: all 25 games and 39 apps are ready as their own tabs after you install.",
   "Quak Quak is the 3D duck, and Pop me out works with him.",
   "From 0.1.15: a Skins menu for the whole app, with your own themes.",
   "Already on 0.1.3 or newer? Update from the Menu."
  ],
  "fine": "Windows: run the setup from the release page. It installs for your user only, with no admin rights. Linux runs from source; see the README.",
  "docker": {
   "run": "docker run -d --pull always --name randis-uds --shm-size=512m -p 127.0.0.1:6080:6080 ghcr.io/randywilliammoore/randis-uds:latest",
   "open": "http://localhost:6080/vnc.html",
   "note": "Press Connect on that page. The app is up a few seconds after the container starts. docker stop randis-uds stops it, and docker start randis-uds brings it back with what you made."
  },
  "logo": "site/logos/randis-uds.png",
  "screenshot": "site/screens/randis-uds.png"
 }
];
