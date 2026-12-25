window.SUPPORT = [
 {
  "kind": "support",
  "slug": "randis-vr-suite",
  "name": "Randis VR Suite",
  "by": "Randy",
  "blurb": "Runs on your PC and hosts Castle Mnemosyne and Randblox for phone headsets and AR, and passes moves between players. Has a guided Tailscale setup and 3D print files for a phone headset.",
  "link": "https://github.com/RandyWilliamMoore/randis-vr-suite/releases/tag/v0.1.0",
  "for": [
   "Playing the AR and VR games together",
   "Playing on a phone headset with motion look"
  ],
  "fine": "Needs Python 3.9 or newer, or Docker. Free and open source (GPL-3.0).",
  "docker": {
   "run": "docker run --rm --pull always -p 127.0.0.1:8850:8850 -v randis-vr-suite:/home/app ghcr.io/randywilliammoore/randis-vr-suite:latest --host 0.0.0.0 --no-browser",
   "open": null,
   "note": "Open the PC link it prints in the terminal; it has your key in it. For headsets, also run: tailscale serve --bg 8850"
  },
  "logo": "site/logos/randis-vr-suite.svg"
 },
 {
  "kind": "support",
  "slug": "tailscale",
  "name": "Tailscale",
  "by": "Tailscale Inc.",
  "blurb": "A private network just for your own devices, so your phone can reach your PC from anywhere with no router setup. Free for personal use.",
  "link": "https://tailscale.com/download",
  "for": [
   "Playing the AR and VR games together on phones",
   "Reaching Randis VR Suite from your phone"
  ],
  "fine": "Install it on your PC and your phone and sign in with the same account. Made by Tailscale Inc., not by this shop.",
  "logo": "site/logos/tailscale.svg"
 }
];
