# Gagner Malin - Plateforme de Monétisation

Une plateforme premium pour découvrir et activer des opportunités de revenus en Belgique.

## 🚀 Installation Rapide (5 min)

### 1. Prérequis
- Node.js 18+ installé
- npm ou yarn
- Un compte Stripe (optionnel pour tester)

### 2. Télécharger et Extraire
```bash
# Extrais le ZIP téléchargé
unzip gagner-malin.zip
cd gagner-malin
```

### 3. Installer les dépendances
```bash
npm install
```

### 4. Configurer les variables d'environnement
```bash
# Copie le fichier example
cp .env.example .env.local

# Édite .env.local et remplis avec tes clés:
# - STRIPE_SECRET_KEY (optionnel pour l'instant)
# - STRIPE_PUBLISHABLE_KEY (optionnel pour l'instant)
```

### 5. Lancer en développement
```bash
npm run dev
```

Accès: http://localhost:3000

---

## 📋 Pages Disponibles

| Page | URL | Statut |
|------|-----|--------|
| Homepage | `/` | ✅ Complète |
| Pricing | `/pricing` | ✅ Complète |
| Opportunités | `/opportunites` | ✅ Complète |
| Signup | `/signup` | ✅ Formulaire OK |
| Login | `/login` | ✅ Formulaire OK |
| Reset Password | `/reset-password` | ✅ Formulaire OK |
| Dashboard | `/dashboard` | ✅ Base OK |
| Guides | `/guides` | ✅ Complète |
| FAQ | `/faq` | ✅ Complète |
| Comment ça marche | `/comment-ca-marche` | ✅ Complète |
| Verify Email | `/verify-email` | ✅ Complète |

---

## 🔌 API Routes

Les API routes sont prêtes mais en **SIMULATION**. Voici ce qu'il faut faire pour les activer:

### Authentication

**POST `/api/auth/signup`**
- Crée un nouvel utilisateur
- À brancher: Base de données (Supabase)

**POST `/api/auth/login`**
- Authentifie un utilisateur
- À brancher: Base de données + JWT/Sessions

**POST `/api/auth/reset-password`**
- Envoie un email de réinitialisation
- À brancher: Emails (SendGrid, Resend, etc.)

### Opportunities

**GET `/api/opportunities`**
- Récupère la liste des opportunités
- À brancher: Base de données

**POST `/api/opportunities`**
- Crée une nouvelle opportunité (admin)
- À brancher: Base de données + Auth admin

### Events

**POST `/api/events`**
- Enregistre les événements (tracking)
- À brancher: Base de données + Analytics

---

## 🛠️ Étapes pour Compléter le Projet

### Phase 1: Database (Supabase)
1. Crée un compte Supabase gratuit: https://supabase.com
2. Crée les tables:
   - `users` (id, email, password, firstName, country, goal, isPremium, createdAt)
   - `opportunities` (id, title, category, description, gainEstimate, timeEstimate, difficulty, country, premiumOnly, isActive)
   - `subscriptions` (id, userId, status, startDate, endDate, stripeId)

3. Ajoute les clés dans `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_KEY=xxxxx
SUPABASE_SECRET=xxxxx
```

### Phase 2: Email Setup (Resend ou SendGrid)
1. Crée un compte: https://resend.com ou SendGrid
2. Ajoute la clé dans `.env.local`
3. Branche les emails aux API routes:
   - Signup confirmation
   - Password reset
   - Welcome email

### Phase 3: Stripe Setup
1. Crée un compte Stripe: https://stripe.com
2. Récupère tes clés (test mode d'abord)
3. Crée un product "Premium"
4. Crée un price "4.99 €/mois"
5. Ajoute dans `.env.local`:
```
STRIPE_SECRET_KEY=sk_test_xxxxx
STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
STRIPE_PRICE_ID=price_xxxxx
```

### Phase 4: Paiements (Stripe)
À implémenter:
- `/api/stripe/create-subscription` (créer l'essai)
- `/api/stripe/webhook` (gérer les paiements)
- Redirection vers Stripe Checkout

### Phase 5: Sessions/Auth
À faire:
- Utiliser `next-auth` ou `supabase-js`
- Protéger les routes (`/dashboard`, `/api/`)
- Stocker les JWT ou sessions

---

## 📦 Déploiement sur Vercel

### 1. Push sur GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/TON_USERNAME/gagner-malin.git
git push -u origin main
```

### 2. Connecter à Vercel
1. Va sur https://vercel.com
2. "Add New..." → "Project"
3. Sélectionne le repo GitHub
4. Clique "Import"

### 3. Ajouter les variables d'environnement
Dans Vercel Settings → Environment Variables, ajoute:
```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_KEY=...
STRIPE_SECRET_KEY=...
STRIPE_PUBLISHABLE_KEY=...
```

### 4. Deploy
Clique "Deploy" - c'est bon!

---

## 🎨 Design

- **Couleurs primaires**: Beige (#f7f4ee), Noir (#101522), Accent (#c57a1f)
- **Font**: System UI (sans-serif)
- **Framework**: Tailwind CSS
- **Components**: Réutilisables (Nav, Footer, Card, Button)

---

## 🚨 À Faire Avant Production

- [ ] Ajouter Supabase
- [ ] Ajouter Email (Resend/SendGrid)
- [ ] Ajouter Stripe
- [ ] Tester signup → login → dashboard
- [ ] Tester upgrade vers Premium
- [ ] Ajouter des opportunités réelles
- [ ] Configurer les webhooks Stripe
- [ ] Tester sur mobile
- [ ] Ajouter des domaines custom
- [ ] Configurer le SSL

---

## 📞 Support

Pour toute question, contacte: support@gagnermalin.com

---

**Version**: 0.2.0  
**Dernière MAJ**: 2026-06-17
