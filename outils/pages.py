# Génère les pages du site avec un en-tête et un pied de page communs.
# Usage : python3 outils/pages.py   (puis npm run build)
import time
import re, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
V = str(int(time.time()))
WA = "221774401669"

CATS = [("vitamines-complements", "Vitamines & compléments", "img/categories/vitamines-complements.webp"),
        ("nutrition-sportive", "Nutrition sportive", "img/categories/nutrition-sportive.webp"),
        ("aromatherapie", "Aromathérapie", "img/categories/aromatherapie.webp"),
        ("soins-de-la-peau", "Soins de la peau", "img/categories/soins-de-la-peau.webp")]

def head(title, desc, path):
    return f'''<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{title}</title>
  <meta name="description" content="{desc}">
  <link rel="canonical" href="https://naturise-shop.pages.dev/{path}">
  <meta property="og:title" content="{title}">
  <meta property="og:description" content="{desc}">
  <meta property="og:image" content="https://naturise-shop.pages.dev/img/ambiance/accueil-routine.webp">
  <meta name="theme-color" content="#0b503d">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/styles.css?v={V}">
</head>
<body>
  <a class="skip-link" href="#contenu">Aller au contenu</a>
  <div class="announce"><div class="shell announce-inner">
    <span>🚚 Livraison en 24 h à Dakar</span><span class="announce-hide">🌿 Produits naturels sélectionnés</span><a href="https://wa.me/{WA}" target="_blank" rel="noopener">💬 Conseil gratuit sur WhatsApp</a>
  </div></div>
  <header class="site-header">
    <div class="shell header-main">
      <a class="wordmark" href="/" aria-label="Naturise, accueil"><img src="/img/naturise-logo.png" alt="Naturise" width="668" height="178"></a>
      <form class="header-search" action="/boutique.html" method="get" role="search" data-search-form>
        <input type="search" name="q" data-search aria-label="Rechercher un produit" placeholder="Rechercher un produit, une marque…" maxlength="100">
        <button type="submit" aria-label="Lancer la recherche">Rechercher</button>
      </form>
      <div class="header-actions">
        <a class="icon-link" href="https://wa.me/{WA}" target="_blank" rel="noopener">WhatsApp</a>
        <button class="cart-button" type="button" data-cart-open aria-label="Ouvrir le panier">🛒 Panier <span class="cart-badge" data-cart-count>0</span></button>
      </div>
    </div>
    <div class="category-nav"><div class="shell category-row">
      <nav class="category-links" aria-label="Catalogue">
        <a href="/boutique.html">Toute la boutique</a>
''' + "\n".join(f'        <a href="/boutique.html?categorie={k}">{n.replace("&","&amp;")}</a>' for k,n,_ in CATS) + '''
      </nav>
      <nav class="utility-links" aria-label="Informations">
        <a href="/conseils.html">Conseils</a><a href="/apropos.html">À propos</a><a href="/contact.html">Contact</a>
      </nav>
    </div></div>
  </header>
'''

FOOT = f'''  <section class="wa-band"><div class="shell wa-band-inner">
    <div><h2>Besoin d’un conseil ?</h2><p>Notre équipe vous aide à choisir le bon produit, gratuitement, sur WhatsApp.</p></div>
    <a class="button button-light" href="https://wa.me/{WA}" target="_blank" rel="noopener">Discuter avec nous</a>
  </div></section>
  <footer class="site-footer">
    <div class="shell footer-grid">
      <div class="footer-brand">
        <a class="wordmark" href="/" aria-label="Naturise, accueil"><img src="/img/naturise-logo-blanc.png" alt="Naturise" width="668" height="178" loading="lazy"></a>
        <p>Votre boutique bien-être à Dakar : compléments, nutrition, aromathérapie et soins naturels.</p>
      </div>
      <nav aria-label="Boutique"><h2>Boutique</h2>
''' + "\n".join(f'        <a href="/boutique.html?categorie={k}">{n.replace("&","&amp;")}</a>' for k,n,_ in CATS) + f'''
      </nav>
      <nav aria-label="Informations"><h2>Naturise</h2>
        <a href="/apropos.html">À propos</a><a href="/conseils.html">Conseils</a><a href="/contact.html">Contact</a>
      </nav>
      <address><h2>Nous retrouver</h2>
        <span>N°4085, Sicap Amitié 2</span><span>Allées Seydou Nourou Tall, Dakar</span>
        <a href="tel:+221774401669">+221 77 440 16 69</a>
        <a href="mailto:wellness@naturisesn.com">wellness@naturisesn.com</a>
      </address>
    </div>
    <div class="shell footer-bottom"><small>© 2026 Naturise · Dakar, Sénégal</small></div>
  <p class="credit-debery" style="margin:0;padding:12px 16px;text-align:center;font-size:12px">Site entièrement réalisé par <a href="https://www.debery-tech.com" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline">Debery Tech</a></p>
</footer>
  <button class="cart-fab" type="button" data-cart-open aria-label="Ouvrir le panier">🛒 <span data-cart-count>0</span></button>
  <dialog class="cart-dialog" data-cart aria-labelledby="panier-titre">
    <form method="dialog" class="cart-head"><h2 id="panier-titre">Mon panier</h2><button aria-label="Fermer">✕</button></form>
    <p data-cart-empty>Votre panier est vide.</p>
    <ul class="cart-items" data-cart-items></ul>
    <p class="cart-total">Total : <strong data-cart-total>0 FCFA</strong></p>
    <a class="button button-primary" data-cart-order target="_blank" rel="noopener" hidden>Commander sur WhatsApp</a>
  </dialog>
  <script src="/produits.js?v={V}"></script>
  <script src="/boutique.js?v={V}"></script>
  <script src="/anim.js?v={V}" defer></script>
</body>
</html>
'''

TRUST = '''    <ul class="trust-bar" aria-label="Nos engagements">
      <li><span aria-hidden="true">🚚</span><div><strong>Livraison 24 h</strong><small>partout à Dakar</small></div></li>
      <li><span aria-hidden="true">🌿</span><div><strong>Produits naturels</strong><small>sélection rigoureuse</small></div></li>
      <li><span aria-hidden="true">💬</span><div><strong>Conseil WhatsApp</strong><small>réponse rapide</small></div></li>
      <li><span aria-hidden="true">💵</span><div><strong>Paiement à la livraison</strong><small>Wave, Orange Money, espèces</small></div></li>
    </ul>
'''

def crumbs(name):
    return f'<nav class="breadcrumbs" aria-label="Fil d’Ariane"><a href="/">Accueil</a> <span aria-hidden="true">›</span> <span aria-current="page">{name}</span></nav>'

def page_hero(name, eyebrow, title, lead, img):
    return f'''    <section class="shop-hero page-hero">
      <img src="/{img}" alt="" width="1800" height="640" fetchpriority="high">
      <div class="shop-hero-text">
        {crumbs(name)}
        <p class="shop-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p class="shop-lead">{lead}</p>
      </div>
    </section>
'''

CAT_TILES = '    <div class="cat-tiles">\n' + "\n".join(
    f'      <a class="cat-tile cat-{k}" href="/boutique.html?categorie={k}"><img src="/{img}" alt="" width="900" height="1200" loading="lazy"><span>{n.replace("&","&amp;")}<small>Découvrir →</small></span></a>'
    for k,n,img in CATS) + '\n    </div>\n'

HOME = f'''  <main id="contenu" tabindex="-1">
    <section class="home-hero"><div class="shell">
      <div class="hero-stage">
        <div class="hero-glow" aria-hidden="true"></div>
        <div class="home-hero-copy">
          <p class="hero-tag"><span class="dot"></span> Nouveau · Livraison 24 h à Dakar</p>
          <h1>Le meilleur<br>de la nature, <em>livré chez vous.</em></h1>
          <p class="home-lead">Compléments, nutrition sportive, huiles essentielles et soins de la peau, choisis avec soin pour votre énergie et votre éclat.</p>
          <div class="home-ctas">
            <a class="button button-fluo" href="/boutique.html">Découvrir la boutique <span aria-hidden="true">→</span></a>
            <a class="button button-outline-light" href="https://wa.me/{WA}" target="_blank" rel="noopener">Demander conseil</a>
          </div>
          <ul class="hero-stats">
            <li><strong>24 h</strong><span>Livraison Dakar</span></li>
            <li><strong>100 %</strong><span>Sélection naturelle</span></li>
            <li><strong>4</strong><span>Univers bien-être</span></li>
          </ul>
        </div>
        <div class="hero-visual">
          <div class="hero-blob" aria-hidden="true"></div>
          <img class="hero-main" src="/img/ambiance/accueil-routine.webp" alt="Femme appliquant un soin Naturise" width="1000" height="1334" fetchpriority="high">
          <a class="hero-pick hero-pick-1" href="/boutique.html?categorie=vitamines-complements"><img src="/img/produits/moringa.webp" alt="" width="800" height="800"><span><small>Best-seller</small><strong>Moringa Bio</strong><em>8 500 FCFA</em></span></a>
          <a class="hero-pick hero-pick-2" href="/boutique.html?categorie=soins-de-la-peau"><img src="/img/produits/serum.webp" alt="" width="800" height="800"><span><small>Coup de cœur</small><strong>Sérum Éclat</strong><em>14 900 FCFA</em></span></a>
          <svg class="hero-stamp" viewBox="0 0 120 120" aria-hidden="true"><defs><path id="c" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0"/></defs><text><textPath href="#c">100% NATUREL · DAKAR · NATURISE · </textPath></text><text x="60" y="68" text-anchor="middle" class="leaf">🌿</text></svg>
        </div>
      </div>
    </div></section>
    <div class="shell">
{TRUST}
      <section class="home-section">
        <div class="section-head"><div><p class="shop-eyebrow">Sélection</p><h2>Nos produits vedettes</h2></div><a class="text-link" href="/boutique.html">Voir la boutique →</a></div>
        <div class="product-grid" data-grid data-limit="8"></div>
      </section>
      <section class="home-section steps">
        <div class="section-head"><div><p class="shop-eyebrow">Simple et rapide</p><h2>Commander en 3 étapes</h2></div></div>
        <ol class="steps-list">
          <li><b>1</b><h3>Choisissez</h3><p>Ajoutez vos produits au panier depuis la boutique.</p></li>
          <li><b>2</b><h3>Envoyez sur WhatsApp</h3><p>Votre commande part en un clic avec le total calculé.</p></li>
          <li><b>3</b><h3>Recevez</h3><p>Livraison en 24 h à Dakar, paiement à la réception.</p></li>
        </ol>
      </section>
    </div>
  </main>
'''

APROPOS = '  <main class="shell shop-page" id="contenu" tabindex="-1">\n' + page_hero("À propos", "Notre histoire", "Votre espace bien-être à Dakar", "Naturise rassemble nutrition, beauté, soins et aromathérapie pour vous aider à choisir les essentiels adaptés à votre quotidien.", "img/boutique-hero.webp") + '''    <section class="split">
      <img src="/img/ambiance/apropos.webp" alt="" width="1000" height="1000" loading="lazy">
      <div>
        <p class="shop-eyebrow">Notre mission</p>
        <h2>Rendre le bien-être naturel simple et accessible</h2>
        <p>Chez Naturise, chaque produit est choisi pour sa qualité et son efficacité. Notre équipe vous conseille personnellement pour composer une routine qui vous ressemble, que ce soit pour votre énergie, votre sport ou votre peau.</p>
        <a class="button button-primary" href="/boutique.html">Découvrir nos produits</a>
      </div>
    </section>
    <ul class="values">
      <li><span>🌿</span><h3>Naturel</h3><p>Des formules à base d’ingrédients d’origine naturelle.</p></li>
      <li><span>🤝</span><h3>Conseil</h3><p>Une équipe disponible pour vous orienter, sans engagement.</p></li>
      <li><span>⚡</span><h3>Rapidité</h3><p>Livraison en 24 h partout à Dakar.</p></li>
    </ul>
  </main>
'''

CATEGORIES = '  <main class="shell shop-page" id="contenu" tabindex="-1">\n' + page_hero("Catégories", "Nos univers", "Les univers Naturise", "Parcourez la boutique par catégorie et trouvez les essentiels qui vous correspondent.", "img/boutique-hero.webp") + '    <section class="home-section">\n' + CAT_TILES + '    </section>\n  </main>\n'

CONSEILS = '  <main class="shell shop-page" id="contenu" tabindex="-1">\n' + page_hero("Conseils", "Le journal", "Prendre soin de soi, simplement", "Des repères autour des routines beauté, du bien-être et de la nutrition.", "img/boutique-hero.webp") + '''    <div class="articles">
      <article class="article-card"><img src="/img/ambiance/peau-eclatante.webp" alt="" width="800" height="800" loading="lazy"><div><p class="shop-eyebrow">Beauté</p><h2>Les gestes essentiels pour une peau éclatante</h2><p>Nettoyer, traiter, hydrater, protéger : la routine en 4 étapes adaptée au climat de Dakar.</p><span class="soon">Bientôt disponible</span></div></article>
      <article class="article-card"><img src="/img/produits/moringa.webp" alt="" width="800" height="800" loading="lazy"><div><p class="shop-eyebrow">Bien-être</p><h2>Le moringa, allié énergie du quotidien</h2><p>Pourquoi cette plante est-elle si appréciée et comment l’intégrer à votre routine ?</p><span class="soon">Bientôt disponible</span></div></article>
      <article class="article-card"><img src="/img/ambiance/conseil-sport.webp" alt="" width="800" height="800" loading="lazy"><div><p class="shop-eyebrow">Nutrition</p><h2>Bien choisir sa protéine</h2><p>Whey, BCAA, barres : ce qu’il faut savoir pour accompagner votre entraînement.</p><span class="soon">Bientôt disponible</span></div></article>
    </div>
  </main>
'''

CONTACT = '  <main class="shell shop-page" id="contenu" tabindex="-1">\n' + page_hero("Contact", "Nous contacter", "Parlons de vos besoins", "Une question sur un produit ou une commande ? Notre équipe vous répond rapidement.", "img/boutique-hero.webp") + f'''    <div class="contact-grid">
      <a class="contact-card" href="https://wa.me/{WA}" target="_blank" rel="noopener"><span>💬</span><h2>WhatsApp</h2><p>+221 77 440 16 69</p><small>Réponse rapide</small></a>
      <a class="contact-card" href="tel:+221338251788"><span>📞</span><h2>Téléphone</h2><p>+221 33 825 17 88</p><small>Aux heures d’ouverture</small></a>
      <a class="contact-card" href="mailto:wellness@naturisesn.com"><span>✉️</span><h2>E-mail</h2><p>wellness@naturisesn.com</p><small>Réponse sous 24 h</small></a>
    </div>
    <section class="split map-split">
      <iframe title="Plan d’accès Naturise" src="https://www.google.com/maps?q=Sicap+Amiti%C3%A9+2+All%C3%A9es+Seydou+Nourou+Tall+Dakar&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      <div><p class="shop-eyebrow">La boutique</p><h2>Venir nous voir</h2>
        <address>N°4085, Sicap Amitié 2<br>Allées Seydou Nourou Tall<br>Dakar, Sénégal</address>
        <a class="button button-primary" href="https://maps.google.com/?q=Sicap+Amiti%C3%A9+2+All%C3%A9es+Seydou+Nourou+Tall+Dakar" target="_blank" rel="noopener">Itinéraire</a>
      </div>
    </section>
  </main>
'''

def boutique_main():
    s = (ROOT/"boutique.html").read_text()
    m = s[s.index("  <main"):s.index("</main>")+len("</main>")]
    m = m.replace('src="/img/boutique-hero.webp"', 'src="/img/boutique-hero.webp"')
    return m + "\n"

PAGES = {
  "index.html": ("Naturise | Boutique bien-être naturelle à Dakar", "Compléments naturels, nutrition sportive, aromathérapie et soins de la peau livrés en 24 h à Dakar. Commande simple sur WhatsApp.", "", HOME),
  "boutique.html": ("Boutique | Naturise Dakar", "Tous les produits Naturise : vitamines, nutrition sportive, huiles essentielles et soins. Livraison 24 h à Dakar.", "boutique.html", None),
  "categories.html": ("Catégories | Naturise", "Parcourez les univers Naturise : vitamines, nutrition sportive, aromathérapie et soins de la peau.", "categories.html", CATEGORIES),
  "apropos.html": ("À propos | Naturise", "Naturise, votre espace bien-être naturel à Dakar.", "apropos.html", APROPOS),
  "conseils.html": ("Conseils bien-être | Naturise", "Conseils beauté, bien-être et nutrition par Naturise.", "conseils.html", CONSEILS),
  "contact.html": ("Contact | Naturise Dakar", "Contactez Naturise par WhatsApp, téléphone ou e-mail. Boutique à Sicap Amitié 2, Dakar.", "contact.html", CONTACT),
}
bmain = boutique_main()
for f,(t,d,p,main) in PAGES.items():
    (ROOT/f).write_text(head(t,d,p) + (main or bmain) + FOOT)
print("pages générées")
