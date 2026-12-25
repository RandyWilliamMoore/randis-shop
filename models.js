window.MODELS = [
 {
  "kind": "models",
  "slug": "mrce",
  "name": "MRCE",
  "by": "Randy",
  "version": "0.1.0",
  "blurb": "Answers questions with small checked parts instead of one large model: math, logic, units, dates and facts. When it can't check an answer, it says it doesn't know. 846 of 1,000 right on its frozen test set, with 38 wrong answers.",
  "source": "https://github.com/RandyWilliamMoore/mrce",
  "paper": "bookshelf/papers/mrce-white-paper/Randis_MRCE_WhitePaper.pdf",
  "fine": "A Python package under GPL 3.0: pip install, then mrce ask or mrce bench. The offline Wikipedia data that helps fact questions is optional and not included.",
  "docker": {
   "run": "docker run --rm --pull always ghcr.io/randywilliammoore/mrce:latest ask \"what is 2 to the power 10\"",
   "open": null,
   "note": "The answer prints in the terminal. Change the question to ask your own."
  },
  "logo": "site/logos/mrce.png"
 }
];
