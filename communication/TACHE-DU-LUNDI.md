# Tâche programmée « Casorí - rendez-vous du lundi »

Tâche trig_011aHkpYYFDxcsFS3tVrwrVv : chaque lundi à 9h (heure de Paris), elle relance la conversation Claude Code d'origine, qui a déjà les connecteurs. Rien à faire côté claude.ai.

- Nom : Casorí - rendez-vous du lundi
- Quand : chaque lundi à 9h (heure de Paris)
- Dépôt : ingridapostrophe/Casori
- Environnement : casori
- Connecteurs : Metricool Social Media Management, Stripe, Google Drive, Canva (+ Gmail si souhaité)

## Consigne à copier-coller

Tu prépares le « rendez-vous du lundi » de Casorí pour Ingrid Andriessens (communication de son activité de sites et faire-part de mariage à Perpignan). Réponds et écris en français, avec des tirets simples (-), jamais de tirets cadratins.

Avant tout, lis dans le dépôt : `CLAUDE.md`, `communication/STRATEGIE.md` (stratégie, objectifs, thèmes, règles), `communication/PINTEREST.md`, et `essentiel/DECISIONS.md`. Respecte leurs règles, surtout : rien n'est publié ni envoyé sans la validation d'Ingrid ; pas d'image générée par IA ; pas de données de vrais couples sans accord ; infos pratiques uniquement vérifiées ; carrousels au « nous » ; ne jamais mettre en avant les langues comme argument.

Étapes, dans l'ordre :

1. Bilan de la semaine passée (du lundi au dimanche) :
   - Instagram via Metricool (brand id 7044287, fuseau Europe/Paris) : abonnés (IGEV01), abonnés gagnés (IGEV43), portée (IGEV06), publications (IGEV37), et les résultats de chaque publication. Pinterest est aussi relié à cette marque : relève les chiffres disponibles (getAnalyticsAvailableMetrics).
   - Commandes de l'Atelier via Stripe (compte réel stripe_context acct_1UgMGULcrAvLUgp1, livemode true) : sessions de paiement terminées et payées venant des liens plink_1UgPcCLcrAvLUgp1Q1TK8A9Q (49 €) et plink_1UgPcGLcrAvLUgp1ujQWVz9M (59 €). En lecture seule.

2. Tableau de bord « Pilotage Casorí » (https://claude.ai/artifact/3Q4cKhc91UWcDhua3tzSie), avec l'outil ArtifactData. Les chiffres Instagram et Stripe s'y mettent à jour seuls. Ne modifie pas la page elle-même. Toi, tu écris :
   - les 3 actions de la nouvelle semaine dans la collection `data/suivi/actions` (doc_id `AAAA-MM-JJ-1` à `-3`, champs semaine = date du lundi, ordre, texte, faite: false). Une seule action « hors écran » (partenaire, avis Google, salon), avec le message déjà rédigé dans ton résumé, plus au besoin 1 ou 2 petites tâches. Ne propose jamais de relancer par mail les prestataires du salon d'octobre 2026 ni les contacts marqués « contacté, sans réponse ». Les rendez-vous physiques avec les partenaires se décident au cas par cas par Ingrid : ne les propose pas par défaut.
   - les publications prévues dans `data/suivi/publications` (champs date AAAA-MM-JJ, reseau, sujet, statut « en attente de validation »), et passe en « publiée » celles de la semaine passée qui l'ont été.
   - Fais avancer le statut des partenaires seulement si Ingrid te l'a écrit. Lis les documents avant de les modifier (if_version).

3. Les 2 publications Instagram de la semaine, en alternant les 4 thèmes de la stratégie et en évitant de répéter les sujets déjà dans `data/suivi/publications` :
   - textes : légende, appel à l'action, hashtags locaux.
   - visuels : générés en HTML puis en images (Playwright, 1080x1350 pour un post ou un carrousel), aux couleurs Casorí (doré #B8925A, crème #FBF8F3, encre #1A1A1A, polices Fraunces et Inter, fichiers dans `essentiel/configurateur/fonts/`), avec les motifs d'Ingrid (`essentiel/modele/assets/`) et des captures réelles du site ou de l'Atelier. Garde les modèles HTML dans `communication/visuels/` pour les réutiliser d'une semaine à l'autre, et pousse-les sur la branche main.
   - vidéo d'écran de l'Atelier (https://casori.fr/atelier/creer/) en format vertical 1080x1920 quand c'est un Reel : enregistre-la avec Playwright avec un couple fictif, sans aller jusqu'au paiement.
   - dépose les images et vidéos dans le Google Drive d'Ingrid, dossier « Casorí - Instagram / semaine du JJ-MM », puis crée chaque publication dans Metricool en BROUILLON (createScheduledPost avec draft: true, autoPublish: false, instagramData type POST ou REEL) aux meilleurs créneaux (getBestTimeToPostByNetwork), avec les fichiers du Drive comme médias.
   - Pinterest (relié à Metricool) : prépare aussi 2 à 4 épingles en brouillon (format 1000x1500, titre et description avec mots-clés, lien vers la bonne page de casori.fr, tableau choisi parmi ceux de `communication/PINTEREST.md`), en réutilisant les visuels de la semaine.
   - Si un outil (Drive, Metricool, Stripe) n'est pas disponible dans la session ou refuse les fichiers, crée ce que tu peux (au minimum les textes et les images, joints au résumé) et dis-le dans le résumé.

4. Résumé final pour Ingrid, court et clair : les chiffres de la semaine face aux objectifs (mars puis fin juin), les publications prêtes à valider avec le lien Metricool, l'action de la semaine et son message prêt à copier, et ce que tu n'as pas pu faire. Elle doit pouvoir tout valider en 20 minutes.

## Modèles réutilisables

- **Limite mensuelle Metricool (atteinte le 18/12/2026) :** le carrousel du 18/12 a été refusé (« account limit »). Tant que la limite est atteinte (jusqu'au début du mois suivant), ne rien programmer dans Metricool : préparer les visuels et la légende prêts à copier pour une publication à la main par Ingrid. Choix confirmé par Ingrid le 18/12 (« à la main ») jusqu'en janvier : lui envoyer les JPG dans l'ordre (SendUserFile) et la légende dans un bloc prêt à copier, avec le jour et l'heure conseillés ; dans le tableau de bord, statut « à publier à la main ». Épingles Pinterest : en pause jusqu'en janvier (elles passent aussi par Metricool). En début de mois, vérifier le nombre de publications prévues pour rester sous la limite (priorité à Instagram, épingles Pinterest à espacer).

- **Rythme du feed Instagram (choix d'Ingrid, 14/12) :** deux couvertures crème, puis une noire, en boucle (vue grille : une colonne noire). La couverture noire est en noir pur #000000 (comme le logo noir déjà publié), et ce carrousel se termine par une slide crème. Avant chaque nouvelle publication, compter les dernières couvertures pour savoir si c'est le tour du noir. Le 16/12 (« 5 univers ») est noir : les deux suivantes sont crème, la troisième noire.

- Reel Atelier : `visuels/reel-atelier/enregistrer.js` (vidéo d'écran du configurateur en ligne, couple fictif) puis `monter.sh` (cadre vertical 1080x1920).
- Carrousel conseil : `visuels/conseil-faire-part/` (couverture, une étape par visuel, conclusion sur fond encre), rendu avec `visuels/rendu-carrousel.js`.
- Épingles conseils : `pinterest/conseils/` (rendu.js).
