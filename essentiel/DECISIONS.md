# L'Atelier (49 €) - décisions prises

Nom de la formule : **L'Atelier** (« L'Atelier Casorí - votre site de mariage en 10 minutes »).

Configurateur en ligne : le couple crée son site seul, avec aperçu en direct, puis paie. Ingrid vérifie et publie.

## Validé
- Page visible sur casori.fr. Accroche : « Votre site de mariage en 10 minutes ».
- Prix : 49 €. Paiement par lien Stripe (CGV acceptées avant paiement), numéro de commande transmis.
- Photo et commande reçues via un petit script PHP sur o2switch.
- Aucune modification après validation, sauf coquille.
- Mise en ligne sous 7 jours après paiement.
- Passerelle : les 49 € sont déduits si le couple passe à une formule accompagnée.
- La formule Digital reste à 290 € pour l'instant.
- 6 étapes : Vous deux, Le grand jour, Le programme, Votre style, Les réponses, Vérifier et publier.
- Prénoms en Allura avec animation simple (pas de generer_prenoms.py).
- Palettes : Sauge & rose ancien, Terracotta & sable, Méditerranée & ocre, Bordeaux & champagne.
- Palette personnalisée **incluse** : 2 couleurs (principale + accent), code couleur possible, fond et teintes de texte calculés, lisibilité garantie.
- Motifs définitifs fournis (WebP dans `essentiel/modele/assets/`) : bouquet (« brin », vertical), olivier, bougainvillier (variantes « un coin » et « deux coins en miroir »).
  - À régler au code : bougainvillier plus petit sur tablette (720-1024 px) et sur petits téléphones.
- Icônes au trait (lettre, couple, soleil, vélo) : gardées pour une version suivante.
- Option +10 € : le couple intègre son propre motif.
  - Contrôle à l'envoi : fond transparent OK ; fond blanc -> proposition de retrait automatique ; moins de 500 px -> refus.
  - Placement imposé : au-dessus des prénoms, taille maximale (pas de coins).
  - CGV : le couple garantit disposer des droits sur l'image. Ingrid peut refuser à la vérification.
- Site en ligne jusqu'à 1 an après le mariage.
- Étape 3 : 5 moments maximum, lien Google Maps généré depuis l'adresse, note facultative.
- Étape 5 : date limite + lien Google Form, avec un modèle de formulaire Casorí à copier.

## Avancement
- Phase 1 (modèle de site paramétrable) : `essentiel/modele/` - validée.
- Phase 2 (configurateur) : `essentiel/configurateur/` - à valider. Aperçu en direct = vrai modèle. Brouillon gardé dans le navigateur. Champ e-mail ajouté à l'étape 6. Redirige vers le lien Stripe de test avec le numéro de commande ; l'envoi de la commande au serveur arrive en phase 3.
- Phase 3 (commandes) : `essentiel/serveur/` - testée en local. `commande.php` enregistre la commande dans /home/<identifiant>/commandes-atelier/<numéro>/ (hors public_html, trouvé automatiquement), envoie un e-mail à contact@casori.fr, puis le couple part sur Stripe. Page `merci/`. `./construire.sh` assemble `build/atelier.zip` (à extraire dans public_html/, donne casori.fr/atelier/creer/).
- Phase 4 (publication) : espace privé `atelier/admin/` (mot de passe, créé via le fichier « autoriser-installation » dans commandes-atelier). Liste des commandes, fiche en 5 étapes (paiement reçu, aperçu, bouton « Publier le site » qui écrit directement dans /home/<identifiant>/mariages.casori.fr/<dossier>/ - .zip en secours -, vérification en ligne, e-mail du lien au couple). Ne remplace jamais un dossier créé par un autre site. Crée robots.txt (Disallow) à la racine des sites des couples s'il manque. À vérifier à l'installation : la racine du sous-domaine mariages.casori.fr est bien /home/<identifiant>/mariages.casori.fr. À faire avec les réglages Stripe réels : confirmation automatique du paiement (webhook)., rappel RGPD 3 mois après le mariage, suppression.
- Le modèle contient un couple fictif (Léa & Jordi) et une photo neutre : jamais de données de vrais clients dans ce qui est publié.

## Stripe (mode test, compte « environnement de test Casori »)
- Catalogue : 13 produits (L'Atelier 49 €, option motif 10 €, Digital 290 €, Complète 590 €, options à la carte).
- Liens de paiement L'Atelier (CGV obligatoires, nom demandé, facture automatique avec mention TVA 293 B, redirection casori.fr/atelier/merci/) :
  - 49 € : https://buy.stripe.com/test_5kQ8wRd8zdZO1rs2MT8Vi00 (plink_1UgMaVPxnxzVbi6OrmbZWK1b)
  - 59 € avec motif : https://buy.stripe.com/test_cNi9AV6Kbf3SeeeevB8Vi01 (plink_1UgMaYPxnxzVbi6OzKvrV2TS)
  - Le configurateur ajoute ?client_reference_id=<n° de commande>&prefilled_email=<e-mail>.
- Paiement test réussi (59 €, facture générée, pied de page validé par Ingrid).
- À faire plus tard, ensemble et écran par écran (à partir de captures d'Ingrid) : factures en A4, délai de paiement des factures manuelles, logo et couleur #B8925A, notification de paiement. Si le réglage A4 est introuvable, le forcer par API sur chaque facture.
- MODE RÉEL (compte « Casori », fait le 27/11/2026) : catalogue des 13 produits recréé ; liens de paiement branchés dans le configurateur :
  - 49 € : https://buy.stripe.com/6oUdRafsV9WCfYzc1v24000 (plink_1UgPcCLcrAvLUgp1Q1TK8A9Q)
  - 59 € avec motif : https://buy.stripe.com/7sY00kbcFc4K8w79Tn24001 (plink_1UgPcGLcrAvLUgp1ujQWVz9M)
  - Pied de facture : TVA 293 B, Ingrid Andriessens (EI), adresse, SIRET, MCP Médiation.

## Phase 5 (mise en ligne) - en cours
- Page de présentation `site-vitrine/atelier/` : un téléphone qui alterne les 4 styles (photo du thème Minimalist), palettes en pastilles, inclus / pas inclus, « Derrière l'Atelier » (fond doré, photo d'Ingrid), FAQ. Lien « L'Atelier » ajouté aux menus des pages FR. Français uniquement pour l'instant.
- CGV `site-vitrine/atelier/cgv/` rédigées, à relire par Ingrid. Case « renonciation au droit de rétractation » ajoutée à l'étape 6 du configurateur.
- `./construire.sh` assemble désormais tout public_html (site vitrine + atelier) dans `build/casori-public_html.zip`.

- Modèle Google Form créé (27/11/2026) par `outils/modele-formulaire.gs`, partagé en lecture seule. Lien copie : https://docs.google.com/forms/d/1E2JAXv6xWyqx_L6Dx_xS1RaIY9I1l-wKdfTHS4f1WHE/copy (branché à l'étape 5).

## Cohérence de l'offre (27/11/2026)
- Deux chemins : « vous le créez vous-mêmes » (l'Atelier, 49 €) ou « nous le composons avec vous » (290 €, 590 €, sur devis).
- Un seul mot pour le produit : « site de mariage » (« faire-part » réservé au papier), dans les 4 langues (EN website, ES web de boda, CA web de casament - catalan à faire relire). Les supports imprimés (roll-up, cartes) disent encore « mini-sites ».
- Page Formules : titre « Deux façons de raconter votre mariage » avec sous-titre sur les deux chemins (FR) ; « Trois façons » dans les autres langues, où l'Atelier n'existe pas encore. « Comment ça se passe » précisé « Pour nos formules accompagnées ». FAQ de l'Atelier : les univers sont réservés aux formules accompagnées.

## Référencement (03/12/2026)
- PageSpeed : 93 / 92 / 100 / 100 (mobile et ordinateur). Problème principal : confusion de « casori » avec la marque COSORI dans Google.
- Fiche Google Business : description (version B modifiée par Ingrid), téléphone, horaires, photo du stand ajoutés. Restent : services, produit Atelier, profil Instagram, photos, zone desservie (masquer l'adresse si pas de réception à domicile), avis des couples (message type rédigé).
- Proposé, en attente de validation : nouveaux titres et descriptions des pages (tableau dans la conversation), données structurées (LocalBusiness + offres + FAQ, alternateName « Casori »), aperçu de partage, llms.txt, Bing Webmaster Tools. Plus tard : pages-guides.

## Ouvert
- Vérifier la licence des visuels issus de Canva.
- Valider la maquette complète avant de passer au code.
