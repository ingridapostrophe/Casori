# Stratégie de communication Casorí - décembre 2026 à juin 2027

Document de référence pour le rendez-vous automatique du lundi. À relire à chaque séance.
Langue : français. Toujours des tirets simples (-), jamais de tirets cadratins.

## Le constat de départ (3 décembre 2026)

- Instagram @casori.mariages : 32 abonnés, 3 publications (dernière le 20 octobre 2026), portée quasi nulle depuis.
- E-mail Brevo de lancement de l'Atelier (1er décembre, liste « Jeu des mariés ») : 155 délivrés, 26 % d'ouverture, 2 clics (1,3 %), 1 désinscription. Liste peu qualifiée (jeu-concours) et e-mail trop commercial d'emblée.
- Site : PageSpeed 93-100, titres et données structurées refaits le 3 décembre. Gros obstacle : Google confond « casori » avec la marque COSORI.
- Fiche Google Business : en cours de complétion, aucun avis.

## Objectifs

| Indicateur | Point de mars (31/03/2027) | Fin juin (30/06/2027) |
|---|---|---|
| Partenaires actifs (lieux, wedding planners, photographes) | 2 | 3 |
| Avis Google | 3 | 8 |
| Abonnés Instagram | 80 | 150 |
| Commandes de l'Atelier | 2 | 6 |
| Contrats formules accompagnées | 1 | 3 |

Objectifs revus à la baisse le 3 décembre 2026 avec Ingrid (les premiers, 3/5/150/5/2 en mars, étaient irréalistes pour un démarrage). Maréva & Nicolas (projet gratuit) ne compte pas comme contrat.

Saison clé : les demandes en mariage à Noël et au Nouvel An, puis les couples s'organisent de janvier à mars.

## Les 4 leviers, par ordre d'efficacité

1. **Partenaires** (meilleur rapport temps/résultat) : domaines de réception et wedding planners en priorité (Les Colorieuses d'abord), puis photographes. Argument : « Offrez à vos couples un site de mariage à 49 € » ou apport d'affaires avec commission. Ne pas relancer les prestataires du salon d'octobre 2026 qui n'ont pas répondu.
2. **Google** : avis sur la fiche Google Business, puis une page-guide par mois sur le site.
3. **Instagram** : 2 publications par semaine, régulières. Carrousels au « nous », vidéos face caméra possibles au « je ». Chaque publication est validée par Ingrid avant planification dans Metricool.
4. **Pinterest** : réutiliser les visuels Instagram en épingles qui renvoient vers casori.fr (compte professionnel à créer et relier à Metricool).

Plus tard : petit test publicitaire (janvier, après la régularité). Etsy écarté pour l'instant.

## Instagram : les 4 thèmes en alternance

1. **Les créations** : thèmes, sites de couples (avec accord), faire-part papier, avant/après.
2. **L'Atelier** : démonstrations en vidéo d'écran, nouveautés, témoignages.
3. **Conseils aux mariés** : checklists, calendrier, que mettre sur son site, faire-part.
4. **Ancrage et coulisses** : pays catalan, lieux, Ingrid au travail, salons.

Formats : Reels (portée auprès des non-abonnés), carrousels (explication, sauvegardes), publications « Collab » avec les partenaires.
Hashtags de base : #mariageperpignan #mariage66 #payscatalan #fairepart #sitedemariage #mariage2027 (à adapter).

## Le rendez-vous du lundi (automatique)

Temps d'Ingrid : 1 à 2 heures par semaine au total, dont environ 20 minutes de validation le lundi.

Chaque lundi, Claude :
1. fait le bilan de la semaine passée : Instagram (Metricool), commandes et paiements de l'Atelier (Stripe, compte réel « Casori ») ;
2. met à jour le tableau de bord ;
3. prépare les 2 publications Instagram de la semaine : textes, visuels (modèles dans `communication/visuels/`), vidéo d'écran de l'Atelier si utile ; les dépose dans Metricool en attente de validation, jamais publiées directement ;
4. prépare les épingles Pinterest quand le compte sera relié ;
5. propose une seule action « hors écran » (partenaire, avis, salon), avec le message déjà rédigé ;
6. envoie un résumé court à Ingrid.

## Outils en place (3 décembre 2026)

- Tableau de bord « Pilotage Casorí » : https://claude.ai/artifact/3Q4cKhc91UWcDhua3tzSie (Instagram via Metricool et commandes via Stripe en direct ; actions, partenaires, publications, avis et contrats dans son stockage `data/suivi/...`).
- Rendez-vous automatique : tâche programmée « Casorí - rendez-vous du lundi » (trig_011aHkpYYFDxcsFS3tVrwrVv), chaque lundi à 9h (Paris). Elle se lance dans la conversation Claude Code d'origine, qui a déjà les connecteurs Metricool, Stripe, Google Drive, Canva et Gmail. Consigne détaillée : `communication/TACHE-DU-LUNDI.md`.

## Règles

- Rien n'est publié ni envoyé sans la validation d'Ingrid.
- Ne jamais mettre en avant les langues / le multilingue comme argument dans les nouveaux contenus (choix permanent d'Ingrid). Les mentions existantes du site restent.
- Rendez-vous physiques avec les partenaires : au cas par cas, à proposer seulement si Ingrid le souhaite.
- Ingrid préfère ses propres visuels aux images générées : les visuels utilisent ses motifs, ses captures et ses photos, jamais d'image générée par IA sans son accord.
- Pas de données de vrais couples sans leur accord (sites, photos, prénoms).
- Infos pratiques (lieux, dates, adresses) : uniquement vérifiées.
