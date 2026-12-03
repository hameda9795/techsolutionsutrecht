/**
 * Google-reviews van TechSolutionsUtrecht, handmatig overgenomen van het
 * Google Bedrijfsprofiel. Teksten staan er letterlijk in (alleen witregels
 * zijn samengevoegd).
 *
 * Bijwerken bij een nieuwe review: pas `totalReviewCount`, `averageRating`
 * en `checkedAt` aan en zet de review eventueel in `reviews`. Toon alleen
 * echte reviews die op Google staan.
 */

export type StaticGoogleReview = {
  id: string;
  author: string;
  rating: number;
  comment: string;
  /** ISO-datum waarop de review op Google is geplaatst. */
  date: string;
};

export const googleReviewsProfileUrl =
  "https://www.google.com/maps/place/?q=place_id:ChIJ63Igh49SbK8RIoJmxTuLi_I";

export const googleReviewSummary = {
  /** Datum waarop de cijfers hieronder op Google zijn gecontroleerd. */
  checkedAt: "2026-11-30",
  averageRating: 5,
  totalReviewCount: 6,
  reviews: [
    {
      id: "ana-krst",
      author: "Ana Krst",
      rating: 5,
      comment:
        "Ik ben ontzettend tevreden met de website die Hamed voor mijn bedrijf Ana’s Crown Ritual heeft gemaakt. Hij luisterde goed naar mijn wensen en heeft alles heel netjes en professioneel uitgewerkt, zowel de foto’s als de teksten. Wat mij vooral positief verraste, is hoe snel hij te werk ging. Binnen drie dagen was mijn website al klaar! Het resultaat is prachtig en precies zoals ik had gehoopt. Ik ben heel tevreden dat ik voor Hamed heb gekozen en zal hem zeker opnieuw inschakelen voor mijn volgende website voor mijn dameskapsalon. Echt een aanrader! Bedankt Hamed voor je goede werk en snelle service! 🌸",
      date: "2026-10-08",
    },
    {
      id: "shahram-tadbir",
      author: "Shahram Tadbir",
      rating: 5,
      comment:
        "Ik ben erg tevreden over Hamed. Hij verzorgt het onderhoud van mijn website. Hij werkt nauwkeurig en zorgt ervoor dat alles op tijd en goed wordt uitgevoerd.",
      date: "2026-07-21",
    },
    // De review van Ahmad King (22-07-2026, 5 sterren) staat op Google, maar gaat
    // over IT-service van "het team". Die past niet bij de webdesign-eenmanszaak
    // van nu, dus hij telt mee in totalReviewCount maar wordt hier niet getoond.
    /* {
      id: "ahmad-king",
      author: "Ahmad King",
      rating: 5,
      comment:
        "Zeer tevreden over de service van TechSolutionsUtrecht! Het team is vriendelijk, professioneel en denkt echt met je mee. Alles werd snel en vakkundig opgelost. Ik kan dit bedrijf zeker aanbevelen aan iedereen die op zoek is naar betrouwbare IT-service. Bedankt!",
      date: "2026-07-22",
    }, */
  ] satisfies StaticGoogleReview[],
};
