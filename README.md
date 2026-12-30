# 🦷 DentistPlus

🇬🇧 [English](#-english) · 🇫🇷 [Français](#-français)

**🔗 Live demo / Démo en ligne : https://galadvi.github.io/DentistPlus/**

<!-- Add screenshots here / Ajoutez vos captures d'écran ici -->
<!-- ![Booking page](screenshots/booking.png) -->

---

## 🇬🇧 English

DentistPlus is a multilingual online appointment booking app for a dental clinic with several dentists. It was built as a college project with plain HTML, CSS and JavaScript (no framework).

### Features

**For patients**
- Choose one of 4 dentists, each with a photo, bio, LinkedIn link and star rating
- 14-day calendar and 30-minute slots (lunch break handled, Sundays closed)
- Care types with different durations (a longer treatment books several slots)
- Waiting list when a slot is full
- Reviews: read patient reviews and leave your own
- Booking confirmation by WhatsApp, Google Calendar or e-mail
- Optional photo upload (X-ray, painful tooth)
- "My appointments" tab to view and cancel
- Prices, FAQ, pre-visit checklist, insurance info, before/after gallery
- Emergency button and "Open now / Closed" badge
- Link to the clinic on Google Maps
- 4 languages: **French, Arabic (right-to-left), English, Mandarin**
- Light / dark mode, responsive on mobile
- Symptom helper that suggests the right care and dentist
- Optional health questionnaire, referral code, QR-code booking ticket
- Offers, about the clinic, contact form, privacy notice with consent (Law 09-08)
- Installable (PWA) and works offline; SEO and social share preview
- Accessibility: skip link, keyboard focus, larger-text button

**For the clinic**
- Shared reception desk mode: the secretary books on behalf of a patient (phone booking)
- Dashboard: upcoming/past appointments, no-show rate, appointments per dentist
- Per-dentist view, dentist absences and holidays
- Patient file with history and private notes
- Deposit and attendance tracking, WhatsApp reminders
- Search, filters and CSV export

### Tech stack
HTML5 · CSS3 (variables, grid, flexbox, dark mode, RTL) · Vanilla JavaScript (ES6+), internationalization (i18n) built by hand.

### Run it
Open `index.html` in a browser. No build step, no dependencies.

> ⚠️ **Demo mode:** on GitHub Pages the data is not saved or shared between visitors (no backend yet). The secretary and clinic areas are demos, not real security.

### Supabase backend (optional)
1. Create a free project on supabase.com and run `supabase/schema.sql` in the SQL Editor.
2. Create a staff user (Authentication > Users) and add it to the `staff` table (last line of the SQL file).
3. Put the project URL and public key in `config.js`. Without them the site stays in demo mode.

### Tests
`npm test` (Node 20+) checks translations, slot logic and page metadata. It also runs on every push with GitHub Actions.

### Roadmap
- [x] Optional Supabase backend (PostgreSQL, row-level security, staff login): see `supabase/schema.sql` and `config.js`
- [ ] Real accounts and roles (patient, dentist, secretary, admin)
- [ ] Automatic reminders by SMS / e-mail / WhatsApp
- [ ] PDF invoices and online deposit payment
- [x] Installable app (PWA)
- [x] Automated tests and CI (GitHub Actions)
- [ ] Docker

### Author
**Nacer Essoujaa** — IT student (digitalization of local authorities), Fès, Morocco.

---

## 🇫🇷 Français

DentistPlus est une application web multilingue de prise de rendez-vous en ligne pour une clinique dentaire comptant plusieurs dentistes. Projet universitaire réalisé en HTML, CSS et JavaScript pur (sans framework).

### Fonctionnalités

**Pour les patients**
- Choix parmi 4 dentistes, chacun avec photo, biographie, lien LinkedIn et note en étoiles
- Calendrier sur 14 jours et créneaux de 30 minutes (pause déjeuner gérée, dimanche fermé)
- Types de soins avec durées différentes (un soin long réserve plusieurs créneaux)
- Liste d'attente lorsqu'un créneau est complet
- Avis : lecture des avis et possibilité d'en laisser un
- Confirmation du rendez-vous par WhatsApp, Google Agenda ou e-mail
- Envoi facultatif d'une photo (radio, dent douloureuse)
- Onglet « Mes RDV » pour consulter et annuler
- Tarifs, FAQ, liste de préparation à la visite, infos assurance, galerie avant/après
- Bouton d'urgence et badge « Ouvert / Fermé »
- Lien Google Maps vers la clinique
- 4 langues : **français, arabe (de droite à gauche), anglais, mandarin**
- Mode clair / sombre, adapté aux mobiles
- Assistant de symptômes qui conseille le bon soin et le bon dentiste
- Questionnaire de santé facultatif, code de parrainage, ticket de rendez-vous avec QR code
- Offres, présentation de la clinique, formulaire de contact, notice de confidentialité avec consentement (loi 09-08)
- Installable (PWA) et utilisable hors ligne ; SEO et aperçu de partage
- Accessibilité : lien d'évitement, focus clavier, bouton de texte agrandi

**Pour la clinique**
- Mode secrétariat commun : la secrétaire réserve au nom d'un patient (réservation par téléphone)
- Tableau de bord : rendez-vous à venir/passés, taux d'absence, rendez-vous par dentiste
- Vue par dentiste, absences et congés des dentistes
- Dossier patient avec historique et notes privées
- Suivi des acomptes et de la présence, rappels WhatsApp
- Recherche, filtres et export CSV

### Technologies
HTML5 · CSS3 (variables, grid, flexbox, mode sombre, RTL) · JavaScript (ES6+), internationalisation (i18n) réalisée à la main.

### Lancer le projet
Ouvrir `index.html` dans un navigateur. Aucune installation ni dépendance.

> ⚠️ **Mode démo :** sur GitHub Pages, les données ne sont ni enregistrées ni partagées entre visiteurs (pas encore de backend). Les espaces secrétariat et clinique sont des démonstrations, sans vraie sécurité.

### Backend Supabase (optionnel)
1. Créez un projet gratuit sur supabase.com et exécutez `supabase/schema.sql` dans le SQL Editor.
2. Créez un utilisateur du personnel (Authentication > Users) et ajoutez-le à la table `staff` (dernière ligne du fichier SQL).
3. Renseignez l'URL du projet et la clé publique dans `config.js`. Sans eux, le site reste en mode démo.

### Tests
`npm test` (Node 20+) vérifie les traductions, la logique des créneaux et les métadonnées. Il s'exécute aussi à chaque push avec GitHub Actions.

### Feuille de route
- [x] Backend Supabase optionnel (PostgreSQL, sécurité par ligne, connexion du personnel) : voir `supabase/schema.sql` et `config.js`
- [ ] Vrais comptes et rôles (patient, dentiste, secrétaire, admin)
- [ ] Rappels automatiques par SMS / e-mail / WhatsApp
- [ ] Factures PDF et paiement d'acompte en ligne
- [x] Application installable (PWA)
- [x] Tests automatiques et CI (GitHub Actions)
- [ ] Docker

### Auteur
**Nacer Essoujaa** — étudiant en informatique (digitalisation des collectivités territoriales), Fès, Maroc.
