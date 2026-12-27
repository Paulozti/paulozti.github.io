// ═══════════════════════════════════════════
// IDIOMA — seletor PT / EN para todas as páginas
// ───────────────────────────────────────────
// O texto em português fica no próprio HTML. Para traduzir um elemento,
// use data-i18n="chave" (conteúdo), data-i18n-placeholder="chave" ou
// data-i18n-content="chave" (atributo content de <meta>) e coloque a
// tradução em EN abaixo. Blocos inteiros por idioma usam data-lang="pt" /
// data-lang="en" (o CSS esconde o idioma que não está ativo).
// Este script é carregado no <head>, para aplicar o idioma antes de pintar.
// ═══════════════════════════════════════════
(function () {
    const SUPPORTED = ['pt', 'en'];
    const STORAGE_KEY = 'shivary-lang';

    const EN = {
        // ── Comum ──
        'common.rights': 'All rights reserved.',
        'common.backToSite': 'Back to site',
        'common.langLabel': 'Language',

        // ── Página inicial ──
        'home.title': 'Shivary Game Studio',
        'home.description': 'Shivary Game Studio — Crafting unique experiences in the world of games.',
        'nav.home': 'Home',
        'nav.about': 'About',
        'nav.games': 'Games',
        'nav.contact': 'Contact',
        'hero.tagline': 'Forging worlds. Telling stories.',
        'hero.sub': 'Independent studio dedicated to creating unique experiences that stay with you.',
        'hero.ctaGames': 'See Games',
        'hero.ctaContact': 'Contact Us',
        'hero.scroll': 'Scroll down',
        'about.label': 'Who we are',
        'about.p1': '<strong>Shivary Game Studio</strong> is an independent game development studio focused on creating engaging, memorable experiences. We believe games are a powerful art form, able to take players to completely new worlds.',
        'about.p2': 'Our passionate team works to deliver games with rich stories, innovative mechanics and striking visuals — always listening to and valuing the player community.',
        'about.statGames': 'Games',
        'about.statPassion': 'Passion',
        'games.label': 'Our titles',
        'games.title': 'Games',
        'games.soon': 'Coming Soon',
        'games.published': 'Released',
        'games.steam': 'View on Steam',
        'games.updates': 'Updates',
        'games.spiretela.genre': 'Action • Adventure • Roguelike',
        'games.spiretela.desc': '<strong>Spiretela</strong> is a fast-paced side-scrolling roguelike where you climb a mysterious tower, face challenging enemies and uncover the source of a cosmic instability that threatens the universe. Climb floor after floor and collect weapons, items and upgrades to go further and further.',
        'games.spiretela.wishlist': 'Add it to your wishlist!',
        'games.meowdieval.genre': 'Simulation • Management • Cozy',
        'games.meowdieval.desc': '<strong>Meowdieval Tavern</strong> is a cozy pixel-art management game. Milo the kitten has inherited the old Crossroads Tavern, which is falling apart. With a crew of cats, seat the customers, take orders, chop, cook and serve before their patience runs out. Renovate and decorate the hall, discover secret recipes and send expeditions after rare ingredients.',
        'games.meowdieval.privacy': 'Privacy',
        'games.meowdieval.terms': 'Terms',
        'games.meowdieval.android': 'Coming soon to Android',
        'games.guardians.genre': 'Tower Defense • RPG • Roguelite',
        'games.guardians.desc': '<strong>Meowdieval Guardians</strong> is a Tower Defense game that blends strategy, RPG and roguelite elements in a charming medieval world. Gather feline heroes, level up their skills, strengthen your defenses and explore different regions. Face hordes of enemies and powerful bosses to protect the kingdom from the mysterious Mist of Oblivion!',
        'games.prev': 'Previous games',
        'games.next': 'Next games',
        'games.foxxel.genre': 'Adventure • Puzzle',
        'games.foxxel.android': 'Coming soon',
        'games.foxxel.desc': '<strong>Foxxel Quest</strong> is a cute and challenging pixel-art puzzle game. Help Foxxel find a warm hood while solving 80 unique levels across 8 different settings, each introducing new mechanics that build up along the journey.',
        'contact.label': 'Talk to us',
        'contact.title': 'Contact',
        'contact.intro': 'Have a question, a suggestion or want to collaborate with the studio? Get in touch — we love hearing from the community!',
        'contact.name': 'Name',
        'contact.namePh': 'Your name',
        'contact.email': 'Email',
        'contact.emailPh': 'you@email.com',
        'contact.message': 'Message',
        'contact.messagePh': 'Your message...',
        'contact.send': 'Send Message',
        'contact.note': '* The form will open your default email app.<br />Or write directly to <a href="mailto:contact@shivarygamestudio.com">contact@shivarygamestudio.com</a>',
        'footer.tagline': 'Forging worlds. Telling stories.',

        // ── Meowdieval Tavern: política de privacidade ──
        'privacy.title': 'Privacy policy — Meowdieval Tavern and Meowdieval Guardians',
        'privacy.description': 'Privacy and refund policy for the games Meowdieval Tavern and Meowdieval Guardians, by Shivary Game Studio.',

        // ── Foxxel Quest (celular): política de privacidade ──
        'foxxelPrivacy.title': 'Privacy policy — Foxxel Quest',
        'foxxelPrivacy.description': 'Privacy policy for Foxxel Quest on mobile, by Shivary Game Studio.',

        // ── Foxxel Quest (celular): termos de uso ──
        'foxxelTerms.title': 'Terms of Service — Foxxel Quest',
        'foxxelTerms.description': 'Terms of Service for Foxxel Quest on mobile, by Shivary Game Studio.',

        // ── Meowdieval Tavern: termos de uso ──
        'terms.title': 'Terms of Service — Meowdieval Tavern and Meowdieval Guardians',
        'terms.description': 'Terms of Service for the games Meowdieval Tavern and Meowdieval Guardians, by Shivary Game Studio.',

        // ── Meowdieval Tavern: excluir conta ──
        'delete.title': 'Delete account — Meowdieval Tavern and Meowdieval Guardians',
        'delete.description': 'How to delete your account and data from the games Meowdieval Tavern and Meowdieval Guardians, by Shivary Game Studio.',
        'delete.back': 'Privacy policy',
        'delete.game': 'Game',
        'delete.gameChoose': 'Choose the game',
        'delete.formTitle': 'Request deletion by email',
        'delete.accountEmail': 'Google account email',
        'delete.accountEmailPh': 'you@email.com',
        'delete.playerId': 'Player ID, if you know it (Pause → Privacy)',
        'delete.playGames': 'Play Games name (if you sign in with it)',
        'delete.playGamesPh': 'e.g. Ginger_Whiskers',
        'delete.reason': 'Reason for the request',
        'delete.reasonPh': 'e.g. I can no longer open the game',
        'delete.order': 'Order number, if you made a purchase (optional)',
        'delete.submit': 'Request deletion',
        'delete.note': 'The form opens your email app; the request is only sent when you send the email. The account is only deleted after we confirm you are the owner.'
    };

    function detectLang() {
        const params = new URLSearchParams(location.search);
        const fromUrl = params.get('lang');
        // Links antigos: privacidade.html#en / #pt
        const hash = location.hash.slice(1);
        const linked = SUPPORTED.includes(fromUrl) ? fromUrl : SUPPORTED.includes(hash) ? hash : null;
        if (linked) {
            // Idioma pedido no link vale também para as próximas páginas
            try { localStorage.setItem(STORAGE_KEY, linked); } catch (e) { /* ignora */ }
            return linked;
        }

        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (SUPPORTED.includes(saved)) return saved;
        } catch (e) { /* armazenamento indisponível */ }

        // Idioma do navegador de quem acessa: português → PT; qualquer outro → EN
        const first = (navigator.languages && navigator.languages[0]) || navigator.language || '';
        return first.toLowerCase().startsWith('pt') ? 'pt' : 'en';
    }

    let current = detectLang();
    // Aplica já no <html>, para o CSS esconder o bloco do outro idioma antes de pintar
    document.documentElement.lang = current === 'pt' ? 'pt-BR' : 'en';

    const originals = new WeakMap();

    function translate(el, key, read, write) {
        if (!originals.has(el)) originals.set(el, {});
        const store = originals.get(el);
        if (!(key in store)) store[key] = read();
        const value = current === 'en' && EN[el.dataset[key]] !== undefined ? EN[el.dataset[key]] : store[key];
        write(value);
    }

    function apply() {
        document.documentElement.lang = current === 'pt' ? 'pt-BR' : 'en';

        document.querySelectorAll('[data-i18n]').forEach(el =>
            translate(el, 'i18n', () => el.innerHTML, v => { el.innerHTML = v; }));
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el =>
            translate(el, 'i18nPlaceholder', () => el.getAttribute('placeholder'), v => el.setAttribute('placeholder', v)));
        document.querySelectorAll('[data-i18n-aria-label]').forEach(el =>
            translate(el, 'i18nAriaLabel', () => el.getAttribute('aria-label'), v => el.setAttribute('aria-label', v)));
        document.querySelectorAll('[data-i18n-content]').forEach(el =>
            translate(el, 'i18nContent', () => el.getAttribute('content'), v => el.setAttribute('content', v)));

        document.querySelectorAll('[data-set-lang]').forEach(btn => {
            const active = btn.dataset.setLang === current;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-pressed', active);
        });
    }

    function setLang(lang) {
        if (!SUPPORTED.includes(lang) || lang === current) return;
        current = lang;
        try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignora */ }

        // Tira #pt / #en antigos da URL, para não brigar com a escolha
        if (SUPPORTED.includes(location.hash.slice(1))) {
            history.replaceState(null, '', location.pathname + location.search);
        }
        apply();
        document.dispatchEvent(new CustomEvent('shivary:langchange', { detail: { lang } }));
    }

    window.ShivaryI18n = {
        get lang() { return current; },
        set: setLang
    };

    document.addEventListener('DOMContentLoaded', () => {
        apply();
        document.querySelectorAll('[data-set-lang]').forEach(btn =>
            btn.addEventListener('click', () => setLang(btn.dataset.setLang)));
    });
})();
