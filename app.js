<!DOCTYPE html>
<html lang="nl" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>R&co. — Zakelijke Promotieposters & Drukwerk</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
    <style>
        body {
            font-family: 'Inter', sans-serif;
            background-color: #f8fafc;
            color: #0f172a;
        }
        /* Subtiel drukwerk-raster op de achtergrond */
        .bg-grid-pattern {
            background-image: radial-gradient(#cbd5e1 1px, transparent 1px);
            background-size: 24px 24px;
        }
        /* Hero entree animaties */
        @keyframes fadeUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        .animate-fade-up {
            animation: fadeUp 0.7s ease-out forwards;
        }
        .animate-fade-up-delay-1 {
            opacity: 0;
            animation: fadeUp 0.7s ease-out 0.15s forwards;
        }
        .animate-fade-up-delay-2 {
            opacity: 0;
            animation: fadeUp 0.7s ease-out 0.3s forwards;
        }
        .animate-fade-up-delay-3 {
            opacity: 0;
            animation: fadeUp 0.7s ease-out 0.45s forwards;
        }
        /* Zwevende lichtgloed op de achtergrond */
        @keyframes floatGlow {
            0%, 100% { transform: translate(0, 0) scale(1); }
            50% { transform: translate(15px, -15px) scale(1.05); }
        }
        .animate-glow {
            animation: floatGlow 8s ease-in-out infinite;
        }
        /* Glans-effect over primaire knoppen */
        .btn-shine {
            position: relative;
            overflow: hidden;
        }
        .btn-shine::after {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 50%;
            height: 100%;
            background: linear-gradient(to right, transparent, rgba(255,255,255,0.25), transparent);
            transform: skewX(-25deg);
            transition: left 0.6s ease;
        }
        .btn-shine:hover::after {
            left: 150%;
        }
    </style>
</head>
<body class="antialiased selection:bg-blue-601 selection:text-white">

    <!-- Navigatiebalk -->
    <header class="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3.5 flex items-center justify-between">
            <!-- Merklogo -->
            <a href="#" class="flex items-center gap-2.5 group">
                <div class="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black text-xl tracking-tighter group-hover:bg-blue-600 transition-colors shadow-sm">
                    R&amp;
                </div>
                <div>
                    <span class="text-xl font-extrabold tracking-tight text-slate-900">R&amp;Co.</span>
                    <span class="hidden sm:inline-block ml-2 text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">B2B Print &amp; Design</span>
                </div>
            </a>

            <!-- Navigatie links -->
            <nav class="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
                <a href="#formaten" class="hover:text-slate-900 transition-colors">Formaten</a>
                <a href="#poster-studio" class="hover:text-blue-600 transition-colors flex items-center gap-1.5">
                    <span class="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
                    Poster Studio
                </a>
                <a href="#account-portaal" class="hover:text-slate-900 transition-colors">Account &amp; Bezorging</a>
            </nav>

            <!-- Actieknoppen rechts -->
            <div class="flex items-center gap-3">
                <a href="#account-portaal" class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-semibold transition-colors">
                    <svg class="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                    </svg>
                    <span id="nav-account-text">Zakelijk Account</span>
                </a>
                <a href="#poster-studio" class="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition-all">
                    Ontwerp Poster
                </a>
            </div>
        </div>
    </header>

    <!-- Geanimeerde Hero Sectie -->
    <section class="relative overflow-hidden bg-white bg-grid-pattern border-b border-slate-200/80 pt-14 pb-20 sm:pt-20 sm:pb-28">
        <!-- Decoratieve lichtgloed -->
        <div class="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 bg-blue-400/15 rounded-full blur-3xl animate-glow"></div>
        <div class="pointer-events-none absolute bottom-0 right-1/4 w-80 h-80 bg-indigo-400/15 rounded-full blur-3xl animate-glow" style="animation-delay: 3s;"></div>

        <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <!-- Bovenste badge -->
            <div class="animate-fade-up inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs sm:text-sm font-semibold mb-6 shadow-xs">
                <span class="flex h-2 w-2 rounded-full bg-blue-600"></span>
                Zakelijk drukwerk voor winkels, horeca &amp; evenementen
            </div>

            <!-- Hoofdtitel met roterend focuswoord -->
            <h1 class="animate-fade-up-delay-1 text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-slate-900 max-w-4xl mx-auto leading-[1.1]">
                Zet jouw
                <span class="relative inline-block">
                    <span id="rotating-word" class="inline-block bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 bg-clip-text text-transparent transition-all duration-300">bedrijf</span>
                    <span class="absolute -bottom-1 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-600 to-indigo-500 rounded-full opacity-80"></span>
                </span>
                <br class="hidden sm:inline"> groots in de kijker.
            </h1>

            <!-- Subtitel -->
            <p class="animate-fade-up-delay-2 mt-6 text-base sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                Kies het ideale posterformaat en plak direct je eigen ontwerp (<kbd class="px-2 py-0.5 text-xs font-semibold bg-slate-100 border border-slate-300 rounded-md">Ctrl+V</kbd>) of upload een bestand. Wij drukken op hoogwaardig materiaal en leveren op locatie.
            </p>

            <!-- CTA Knoppen -->
            <div class="animate-fade-up-delay-3 mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a href="#poster-studio" class="btn-shine w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-900 hover:bg-blue-600 text-white font-bold text-base shadow-lg hover:shadow-blue-500/25 transition-all flex items-center justify-center gap-2">
                    <span>Direct Poster Ontwerpen</span>
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
                    </svg>
                </a>
                <a href="#formaten" class="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-base border border-slate-300 shadow-xs transition-all flex items-center justify-center">
                    Bekijk Alle Formaten
                </a>
            </div>

            <!-- Vertrouwensbalk -->
            <div class="animate-fade-up-delay-3 mt-14 pt-8 border-t border-slate-200/80 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto text-left sm:text-center">
                <div class="flex items-center sm:justify-center gap-2.5 text-sm font-semibold text-slate-700">
                    <span class="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">⚡</span>
                    <span>24u Spoedlevering</span>
                </div>
                <div class="flex items-center sm:justify-center gap-2.5 text-sm font-semibold text-slate-700">
                    <span class="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">🌧️</span>
                    <span>Weerbestendig Blueback</span>
                </div>
                <div class="flex items-center sm:justify-center gap-2.5 text-sm font-semibold text-slate-700">
                    <span class="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">📋</span>
                    <span>Direct Plakken (Ctrl+V)</span>
                </div>
                <div class="flex items-center sm:justify-center gap-2.5 text-sm font-semibold text-slate-700">
                    <span class="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">nigger</span>
                    <span>Gratis Ophalen of raggen</span>
                </div>
            </div>
        </div>
    </section>

    <!-- Sectie 1: Posterformaten Carrousel (3 zichtbaar, schuift per 1 oneindig door) -->
    <section id="formaten" class="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
                <span class="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full">Stap 1 • Kies je formaat</span>
                <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3">Zakelijke Posterformaten</h2>
                <p class="text-slate-600 mt-2 max-w-2xl">Van compacte raamposters tot grootformaat Abri-buitenreclame. Blader door de formaten en klik op een formaat om direct te starten.</p>
            </div>
            <div class="text-sm text-slate-500 font-medium">
                Toont 3 van de 6 formaten • Schuift per 1 door
            </div>
        </div>

        <!-- Carrousel Grid (3 kaarten naast elkaar) -->
        <div id="carousel-track" class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <!-- Wordt dynamisch gevuld door renderCarousel() -->
        </div>

        <!-- Carrousel Navigatie onder de posters -->
        <div class="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
            <button onclick="shiftCarousel(-1)" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm transition-colors cursor-pointer">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
                </svg>
                <span>Vorige</span>
            </button>

            <!-- Navigatiebolletjes -->
            <div id="carousel-dots" class="flex items-center gap-2"></div>

            <button onclick="shiftCarousel(1)" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-blue-600 text-white font-semibold text-sm transition-colors cursor-pointer">
                <span>Volgend formaat</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                </svg>
            </button>
        </div>
    </section>

    <!-- Sectie 2: Witte, opvallende Poster Ontwerp Studio -->
    <section id="poster-studio" class="py-16 sm:py-24 bg-slate-100/70 border-y border-slate-200/80">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <!-- Witte hoofdkaart met opvallend blauw kader -->
            <div class="bg-white rounded-3xl border-2 border-blue-200 shadow-2xl shadow-blue-900/5 p-6 sm:p-10 lg:p-12 relative overflow-hidden">
                <!-- Subtiele blauwe accentbalk bovenaan -->
                <div class="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-500"></div>

                <!-- Header van de studio -->
                <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-slate-200">
                    <div>
                        <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
                            <span class="w-2 h-2 rounded-full bg-blue-600 animate-ping"></span>
                            Stap 2 • Interactieve Poster Studio
                        </div>
                        <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900">Maak hier jouw bedrijfsposter</h2>
                        <p class="text-slate-600 mt-1.5">Upload je eigen ontwerp of plak een afbeelding direct vanaf je klembord met Ctrl+V.</p>
                    </div>
                    <div class="bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3.5 shrink-0">
                        <span class="text-xs font-semibold text-slate-500 block">Gekozen drukformaat:</span>
                        <span id="studio-selected-format" class="text-base font-extrabold text-blue-600">A3 Promotieposter (29,7 x 42,0 cm)</span>
                    </div>
                </div>

                <!-- 2-Koloms Studio Layout -->
                <div class="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    <!-- Linkerkolom: Eigen foto uploaden + Opties (7 kolommen) -->
                    <div class="lg:col-span-7 space-y-6">
                        <!-- Eigen foto uploaden of Ctrl+V plakken -->
                        <div id="panel-upload" class="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                            <div class="flex items-center justify-between">
                                <h4 class="font-bold text-slate-900">Upload of plak jouw afbeelding</h4>
                                <span class="text-xs font-semibold text-blue-600">Tip: Druk op Ctrl + V</span>
                            </div>

                            <label for="poster-file-input" class="flex flex-col items-center justify-center w-full h-44 border-2 border-dashed border-blue-300 hover:border-blue-600 rounded-2xl bg-white hover:bg-blue-50/40 transition-all cursor-pointer p-4 text-center">
                                <div class="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-3">
                                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                                    </svg>
                                </div>
                                <span class="text-sm font-bold text-slate-800">Klik om een bestand te kiezen of plak met Ctrl + V</span>
                                <span class="text-xs text-slate-500 mt-1">Ondersteunt PNG, JPG en WEBP in hoge resolutie</span>
                                <input id="poster-file-input" type="file" accept="image/*" class="hidden" onchange="handleFileUpload(event)">
                            </label>
                        </div>

                        <!-- Optionele actietekst balk op de poster -->
                        <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                            <div>
                                <label for="poster-overlay-text" class="block text-sm font-bold text-slate-800 mb-1.5">Optionele actietekst onderaan de poster</label>
                                <input id="poster-overlay-text" type="text" maxlength="45" oninput="updateOverlayText(this.value)" placeholder="Bijv. NU GEOPEND • KOM LANGS IN DE WINKEL" class="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none">
                            </div>

                            <!-- Belangrijke informatie / problemen / aandachtspunten voor R&Co -->
                            <div class="pt-3 border-t border-slate-200">
                                <label for="poster-important-notes" class="flex items-center gap-2 text-sm font-bold text-slate-800 mb-1.5">
                                    <span class="w-2 h-2 rounded-full bg-amber-500"></span>
                                    Belangrijke informatie of aandachtspunten voor R&amp;Co.
                                </label>
                                <textarea id="poster-important-notes" rows="2" placeholder="Bijv. Let op de randen bij het uitsnijden, kleuren graag extra fel, of meld hier een probleem met het bestand..." class="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none"></textarea>
                            </div>
                        </div>

                        <!-- Live Prijsoverzicht -->
                        <div class="p-5 rounded-2xl bg-slate-900 text-white space-y-2.5">
                            <div class="flex justify-between text-sm text-slate-300">
                                <span id="price-base-label">Basisprijs A3 Promotieposter (25 stuks):</span>
                                <span id="price-base-val" class="font-semibold text-white">€ 24,50</span>
                            </div>
                            <div class="flex justify-between text-sm text-slate-300">
                                <span id="price-method-label">Drukwerk-opmaak &amp; controle:</span>
                                <span id="price-method-val" class="font-semibold text-blue-400">+ € 15,00</span>
                            </div>
                            <div class="flex justify-between text-sm text-slate-300">
                                <span id="price-delivery-label">Levering (Ophalen bij R&amp;Co.):</span>
                                <span id="price-delivery-val" class="font-semibold text-white">€ 0,00</span>
                            </div>
                            <div class="pt-2.5 border-t border-slate-700 flex justify-between items-baseline">
                                <span class="text-sm font-bold text-slate-200">Totaalprijs (excl. btw):</span>
                                <span id="price-total-val" class="text-2xl font-black text-blue-400">€ 39,50</span>
                            </div>
                        </div>
                    </div>

                    <!-- Rechterkolom: Live Postervoorbeeld (5 kolommen) -->
                    <div class="lg:col-span-5 flex flex-col items-center">
                        <div class="w-full max-w-sm">
                            <div class="flex items-center justify-between mb-3">
                                <span id="preview-badge" class="text-xs font-bold bg-slate-900 text-white px-3 py-1 rounded-full">A3 • Voorbeeld</span>
                                <button type="button" onclick="clearPosterImage()" class="text-xs font-semibold text-slate-500 hover:text-rose-600 transition-colors cursor-pointer">Afbeelding wissen</button>
                            </div>

                            <!-- Het witte postervel -->
                            <div id="poster-preview-frame" class="relative aspect-[3/4] w-full bg-white rounded-2xl border-2 border-dashed border-slate-300 shadow-xl overflow-hidden flex items-center justify-center transition-all">
                                <!-- Lege status -->
                                <div id="poster-empty-state" class="p-8 text-center">
                                    <div class="w-16 h-16 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
                                        <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                                        </svg>
                                    </div>
                                    <p class="font-bold text-slate-800 text-base">Jouw poster verschijnt hier</p>
                                    <p class="text-xs text-slate-500 mt-1.5 leading-relaxed">Upload een bestand of druk op <strong>Ctrl+V</strong> aan de linkerkant om je ontwerp te plaatsen.</p>
                                </div>

                                <!-- Geplaatste afbeelding -->
                                <img id="poster-preview-img" src="" alt="Poster ontwerp voorbeeld" class="hidden w-full h-full object-cover">

                                <!-- Optionele actietekst banner onderaan de poster -->
                                <div id="poster-preview-banner" class="hidden absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-xs text-white px-4 py-3 rounded-xl text-center shadow-lg">
                                    <span id="poster-preview-banner-text" class="text-xs sm:text-sm font-extrabold tracking-wide uppercase"></span>
                                </div>
                            </div>

                            <!-- Verzendknop onder de preview -->
                            <button type="button" onclick="submitPosterOrder()" class="mt-6 w-full py-4 px-6 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-blue-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                                </svg>
                                <span>Poster &amp; Bestelling Versturen naar R&amp;Co.</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Sectie 3: Zakelijk Account & Levering (Ophalen vs Bezorgen + €10) -->
    <section id="account-portaal" class="py-16 sm:py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-10">
            <span class="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full">Stap 3 • Bedrijfsgegevens &amp; Levering</span>
            <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3">Zakelijk Account &amp; Bezorgvoorkeur</h2>
            <p class="text-slate-600 mt-2 max-w-2xl mx-auto">Vul je bedrijfsgegevens in zodat wij weten wie de poster aanvraagt en of jullie deze gratis komen ophalen of laten bezorgen.</p>
        </div>

        <!-- Formulierkaart -->
        <div id="account-form-card" class="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-10">
            <form onsubmit="handleAccountSave(event)" class="space-y-6">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                        <label for="acc-company" class="block text-sm font-bold text-slate-800 mb-1.5">Bedrijfsnaam *</label>
                        <input id="acc-company" type="text" required placeholder="Bijv. Bakkerij Van Dijk B.V." class="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none">
                    </div>
                    <div>
                        <label for="acc-contact" class="block text-sm font-bold text-slate-800 mb-1.5">Contactpersoon *</label>
                        <input id="acc-contact" type="text" required placeholder="Voor- en achternaam" class="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none">
                    </div>
                    <div>
                        <label for="acc-email" class="block text-sm font-bold text-slate-800 mb-1.5">Zakelijk E-mailadres *</label>
                        <input id="acc-email" type="email" required placeholder="naam@bedrijf.nl" class="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none">
                    </div>
                    <div>
                        <label for="acc-phone" class="block text-sm font-bold text-slate-800 mb-1.5">Telefoonnummer *</label>
                        <input id="acc-phone" type="tel" required placeholder="06 - 12345678" class="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none">
                    </div>
                </div>

                <!-- Keuze Ophalen vs Bezorgen -->
                <div class="pt-4 border-t border-slate-200">
                    <label class="block text-sm font-bold text-slate-800 mb-3">Hoe willen jullie de posters ontvangen? *</label>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <label id="option-pickup" onclick="toggleDeliveryMethod('pickup')" class="cursor-pointer relative flex items-start p-5 rounded-2xl border-2 border-slate-900 bg-slate-50 transition-all">
                            <input type="radio" name="deliveryMethod" value="pickup" checked class="mt-1 mr-3.5 accent-slate-900">
                            <div>
                                <div class="flex items-center gap-2">
                                    <span class="font-bold text-slate-900 text-base">Ophalen bij R&amp;Co.</span>
                                    <span class="text-xs font-bold bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">Gratis (€ 0,-)</span>
                                </div>
                                <p class="text-xs text-slate-600 mt-1">Haal je gedrukte posters op zodra ze klaarliggen. Geen extra bezorgkosten.</p>
                            </div>
                        </label>

                        <label id="option-delivery" onclick="toggleDeliveryMethod('delivery')" class="cursor-pointer relative flex items-start p-5 rounded-2xl border-2 border-slate-200 bg-white hover:border-slate-300 transition-all">
                            <input type="radio" name="deliveryMethod" value="delivery" class="mt-1 mr-3.5 accent-blue-600">
                            <div>
                                <div class="flex items-center gap-2">
                                    <span class="font-bold text-slate-900 text-base">Bezorgen op locatie</span>
                                    <span class="text-xs font-bold bg-blue-100 text-blue-800 px-2.5 py-0.5 rounded-full">+ € 10,00</span>
                                </div>
                                <p class="text-xs text-slate-600 mt-1">Wij bezorgen de posters netjes verpakt op jullie bedrijfs- of evenementadres.</p>
                            </div>
                        </label>
                    </div>
                </div>

                <!-- Bezorgadres velden (klapt open bij Bezorgen) -->
                <div id="delivery-address-fields" class="hidden p-5 rounded-2xl bg-blue-50/50 border border-blue-200 space-y-4">
                    <h4 class="text-sm font-bold text-blue-900">Bezorgadres invullen (+ € 10,00 bezorgkosten)</h4>
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div class="sm:col-span-2">
                            <label for="del-street" class="block text-xs font-bold text-slate-700 mb-1">Straat en huisnummer *</label>
                            <input id="del-street" type="text" placeholder="Hoofdstraat 12A" class="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-blue-600">
                        </div>
                        <div>
                            <label for="del-zip" class="block text-xs font-bold text-slate-700 mb-1">Postcode *</label>
                            <input id="del-zip" type="text" placeholder="1234 AB" class="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-blue-600">
                        </div>
                        <div>
                            <label for="del-city" class="block text-xs font-bold text-slate-700 mb-1">Plaats *</label>
                            <input id="del-city" type="text" placeholder="Amsterdam" class="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-blue-600">
                        </div>
                        <div class="sm:col-span-2">
                            <label for="del-note" class="block text-xs font-bold text-slate-700 mb-1">Bezorginstructie (optioneel)</label>
                            <input id="del-note" type="text" placeholder="Bijv. Afgeven bij de receptie of zij-ingang" class="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-blue-600">
                        </div>
                    </div>
                </div>

                <!-- Datum & Tijdstip voor Ophalen of Bezorgen -->
                <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                    <div class="flex items-center justify-between">
                        <h4 id="schedule-section-title" class="text-sm font-bold text-slate-900">Wanneer willen jullie de poster komen ophalen? *</h4>
                        <span class="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full">Planning</span>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label for="del-date" class="block text-xs font-bold text-slate-700 mb-1">Gewenste datum *</label>
                            <input id="del-date" type="date" required class="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-blue-600">
                        </div>
                        <div>
                            <label for="del-time" class="block text-xs font-bold text-slate-700 mb-1">Gewenst tijdstip *</label>
                            <input id="del-time" type="time" required class="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-blue-600">
                        </div>
                    </div>
                </div>

                <div class="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                    <p class="text-xs text-slate-500">Je gegevens worden gebruikt om de bestelling direct naar R&amp;Co. te sturen.</p>
                    <button type="submit" class="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-slate-900 hover:bg-blue-600 text-white font-bold text-sm shadow-md transition-colors cursor-pointer">
                        Account &amp; Leveradres Opslaan
                    </button>
                </div>
            </form>
        </div>

        <!-- Opgeslagen Profielkaart (wordt getoond na opslaan) -->
        <div id="account-profile-card" class="hidden bg-white rounded-3xl border-2 border-emerald-200 shadow-xl p-6 sm:p-8">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
                <div class="flex items-center gap-4">
                    <div id="profile-avatar" class="w-14 h-14 rounded-2xl bg-slate-900 text-white font-black text-2xl flex items-center justify-center shrink-0">B</div>
                    <div>
                        <div class="flex items-center gap-2">
                            <h3 id="profile-company" class="text-xl font-extrabold text-slate-900">Bedrijfsnaam</h3>
                            <span class="text-xs font-bold bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">Account Actief ✓</span>
                        </div>
                        <p id="profile-contact-info" class="text-sm text-slate-600 mt-0.5">Contactpersoon • E-mail</p>
                        <p id="profile-phone" class="text-xs text-slate-500 mt-0.5">Tel: -</p>
                    </div>
                </div>
                <button type="button" onclick="editAccount()" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors cursor-pointer self-start sm:self-center">
                    Gegevens Wijzigen
                </button>
            </div>
            <div class="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <span class="text-xs font-semibold text-slate-500 block">Gekozen Leverwijze</span>
                    <span id="profile-delivery-method" class="text-base font-bold text-slate-900 mt-0.5 block">Ophalen bij R&amp;Co.</span>
                    <span id="profile-delivery-cost" class="text-xs font-semibold text-blue-600 mt-1 block">Extra kosten: €0,00</span>
                </div>
                <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <span class="text-xs font-semibold text-slate-500 block">Datum &amp; Tijdstip</span>
                    <span id="profile-schedule" class="text-sm font-bold text-slate-900 mt-0.5 block">-</span>
                </div>
                <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <span class="text-xs font-semibold text-slate-500 block">Leverlocatie / Adres</span>
                    <span id="profile-address" class="text-sm font-semibold text-slate-800 mt-0.5 block">Afhalen bij R&amp;Co.</span>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div class="flex items-center gap-3">
                <div class="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black text-lg">R&amp;</div>
                <span class="text-white font-bold text-lg">R&amp;Co. Zakelijk Drukwerk</span>
            </div>
            <p class="text-xs sm:text-sm text-center sm:text-right">
                © 2026 R&amp;Co. Promotieposters voor bedrijven. Alle prijzen zijn exclusief btw.
            </p>
        </div>
    </footer>

    <!-- Bevestigingsmodal voor E-mailverzending naar R&Co -->
    <div id="order-email-modal" class="hidden fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
        <div class="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div class="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
                <div>
                    <span class="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">Klaar om te verzenden</span>
                    <h3 class="text-2xl font-extrabold text-slate-900 mt-2">Bestelling naar R&amp;Co. sturen</h3>
                </div>
                <button type="button" onclick="closeOrderModal()" class="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                </button>
            </div>

            <div class="mt-5 space-y-4">
                <div class="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-xs sm:text-sm text-blue-900">
                    <strong>Let op:</strong> Je drukklare posterbestand is zojuist automatisch gedownload naar je computer. Klik hieronder om je e-mailprogramma te openen (gericht aan alle 4 de R&amp;Co. e-mailadressen) en voeg het gedownloade bestand toe als bijlage!
                </div>

                <!-- Samenvatting Afzender & Levering -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                        <span class="text-xs font-bold uppercase text-slate-400 block">Afzender (Klant)</span>
                        <p id="modal-customer-name" class="text-sm font-bold text-slate-900 mt-1">-</p>
                        <p id="modal-customer-contact" class="text-xs text-slate-600 mt-0.5">-</p>
                    </div>
                    <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                        <span class="text-xs font-bold uppercase text-slate-400 block">Levering, Datum &amp; Tijd</span>
                        <p id="modal-delivery-type" class="text-sm font-bold text-slate-900 mt-1">-</p>
                        <p id="modal-delivery-schedule" class="text-xs font-bold text-blue-600 mt-0.5">-</p>
                        <p id="modal-delivery-address" class="text-xs text-slate-600 mt-0.5">-</p>
                    </div>
                </div>

                <!-- Belangrijke opmerkingen voor R&Co -->
                <div id="modal-notes-box" class="hidden p-4 rounded-2xl bg-amber-50 border border-amber-200">
                    <span class="text-xs font-bold uppercase text-amber-800 block">Belangrijke informatie / aandachtspunten voor R&amp;Co.:</span>
                    <p id="modal-important-notes" class="text-xs sm:text-sm text-amber-950 mt-1 font-medium">-</p>
                </div>

                <!-- Poster thumbnail & specificaties -->
                <div class="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <img id="modal-poster-thumb" src="" alt="Poster preview" class="w-16 h-20 object-cover rounded-xl border border-slate-300 shrink-0">
                    <div class="text-xs sm:text-sm space-y-1">
                        <p id="modal-poster-format" class="font-bold text-slate-900">Formaat: -</p>
                        <p id="modal-poster-method" class="text-slate-600">Methode: -</p>
                        <p id="modal-poster-total" class="font-extrabold text-blue-600">Totaal: -</p>
                    </div>
                </div>

                <!-- Actieknoppen in modal -->
                <div class="pt-3 flex flex-col sm:flex-row gap-3">
                    <a id="modal-mailto-link" href="#" onclick="handleEmailLaunched()" class="flex-1 py-3.5 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm text-center shadow-md transition-colors">
                        Open E-mail &amp; Verstuur naar R&amp;Co.
                    </a>
                    <button type="button" onclick="copyOrderDetailsToClipboard()" class="py-3.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm transition-colors cursor-pointer">
                        Kopieer Gegevens
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- Toast melding rechtsonder -->
    <div id="toast-message" class="fixed bottom-5 right-5 z-50 translate-y-24 opacity-0 transition-all duration-300 pointer-events-none">
        <div class="bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-xl border border-slate-700 flex items-center gap-3 text-sm font-semibold">
            <span class="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
            <span id="toast-text">Melding</span>
        </div>
    </div>

    <!-- JavaScript voor Carrousel, Poster Studio, Account & Verzenden -->
    <script>
        // 1. Gegevens van alle beschikbare posterformaten
        const posterFormaten = [
            {
                id: 'a3',
                title: 'A3 Promotieposter',
                dimensions: '29,7 x 42,0 cm',
                description: 'Ideaal voor winkelramen, prikborden en binnengebruik. Haarscherp gedrukt op 135gr glanspapier.',
                price: '€ 24,50',
                numericPrice: 24.50,
                badge: 'Binnen & Raam',
                image: 'https://placehold.co/600x800/0f172a/ffffff?text=A3+Promotieposter'
            },
            {
                id: 'a2',
                title: 'A2 Winkelposter',
                dimensions: '42,0 x 59,4 cm',
                description: 'Opvallend middenformaat voor acties, menukaarten en productlanceringen in showrooms.',
                price: '€ 34,00',
                numericPrice: 34.00,
                badge: 'Meest Gekozen',
                image: 'https://placehold.co/600x800/1e293b/ffffff?text=A2+Winkelposter'
            },
            {
                id: 'a1',
                title: 'A1 Buitenposter',
                dimensions: '59,4 x 84,1 cm',
                description: 'Dé standaard voor stoepborden en kliklijsten. Waterafstotend Blueback-papier.',
                price: '€ 45,00',
                numericPrice: 45.00,
                badge: 'Stoepbord Favoriet',
                image: 'https://placehold.co/600x800/2563eb/ffffff?text=A1+Buitenposter'
            },
            {
                id: 'b2',
                title: 'B2 Evenementposter',
                dimensions: '50,0 x 70,0 cm',
                description: 'Klassiek concert- en evenementformaat met extra kleurkracht en hoge scheurvastheid.',
                price: '€ 39,50',
                numericPrice: 39.50,
                badge: 'Events & Beurzen',
                image: 'https://placehold.co/600x800/0f172a/ffffff?text=B2+Evenementposter'
            },
            {
                id: 'a0',
                title: 'A0 Grootformaat',
                dimensions: '84,1 x 118,9 cm',
                description: 'Maximale zichtbaarheid op beursvloeren, in etalages en langs drukke winkelstraten.',
                price: '€ 64,00',
                numericPrice: 64.00,
                badge: 'Groot Bereik',
                image: 'https://placehold.co/600x800/1e3a8a/ffffff?text=A0+Grootformaat'
            },
            {
                id: 'abri',
                title: 'Abri / Bushokje',
                dimensions: '118,5 x 175,0 cm',
                description: 'Professioneel buitenreclame-formaat op speciaal lichtdoorlatend citylight-papier.',
                price: '€ 89,00',
                numericPrice: 89.00,
                badge: 'Buitenreclame Pro',
                image: 'https://placehold.co/600x800/0f172a/ffffff?text=Abri+Buitenreclame'
            }
        ];

        // Globale statusvariabelen
        let currentIndex = 0;
        let selectedFormatObj = posterFormaten[0];
        let currentPosterDataUrl = '';
        let currentAccount = null;

        // 2. Hero roterende focuswoorden animatie
        const rotatingWords = ['bedrijf', 'merk', 'actie', 'evenement'];
        let wordIndex = 0;

        function startHeroWordRotation() {
            const wordEl = document.getElementById('rotating-word');
            if (!wordEl) return;
            setInterval(() => {
                wordEl.style.opacity = '0';
                wordEl.style.transform = 'translateY(8px)';
                setTimeout(() => {
                    wordIndex = (wordIndex + 1) % rotatingWords.length;
                    wordEl.textContent = rotatingWords[wordIndex];
                    wordEl.style.opacity = '1';
                    wordEl.style.transform = 'translateY(0)';
                }, 300);
            }, 3000);
        }

        // 3. Carrousel weergave (toont altijd 3 formaten en schuift per 1 oneindig door)
        function renderCarousel() {
            const track = document.getElementById('carousel-track');
            const dotsContainer = document.getElementById('carousel-dots');
            if (!track || !dotsContainer) return;

            track.innerHTML = '';
            dotsContainer.innerHTML = '';

            const total = posterFormaten.length;

            // Toon altijd 3 formaten naast elkaar, oneindig doorlopend
            for (let i = 0; i < 3; i++) {
                const idx = (currentIndex + i) % total;
                const item = posterFormaten[idx];
                const isSelected = item.id === selectedFormatObj.id;

                const card = document.createElement('div');
                card.className = `group bg-white rounded-2xl border-2 ${isSelected ? 'border-blue-600 shadow-xl ring-4 ring-blue-50' : 'border-slate-200/80 shadow-sm hover:shadow-xl hover:border-blue-300'} overflow-hidden transition-all duration-300 flex flex-col justify-between`;

                card.innerHTML = `
                    <div>
                        <div class="relative aspect-[3/4] bg-slate-100 overflow-hidden">
                            <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onerror="this.src='https://placehold.co/600x800/0f172a/ffffff?text=${encodeURIComponent(item.title)}'">
                            <div class="absolute top-3 left-3">
                                <span class="px-3 py-1 bg-slate-900/85 backdrop-blur-sm text-white text-xs font-semibold rounded-full">
                                    ${item.badge}
                                </span>
                            </div>
                            ${isSelected ? `
                            <div class="absolute top-3 right-3">
                                <span class="px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full shadow">
                                    Geselecteerd
                                </span>
                            </div>` : ''}
                        </div>
                        <div class="p-6">
                            <div class="flex items-baseline justify-between gap-2 mb-1">
                                <h3 class="text-xl font-bold text-slate-900">${item.title}</h3>
                                <span class="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg">${item.dimensions}</span>
                            </div>
                            <p class="text-slate-600 text-sm leading-relaxed mt-2">${item.description}</p>
                        </div>
                    </div>
                    <div class="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between">
                        <div>
                            <span class="text-xs text-slate-400 block">Vanaf (25 stuks)</span>
                            <span class="text-lg font-extrabold text-slate-900">${item.price} <span class="text-xs font-normal text-slate-500">excl. btw</span></span>
                        </div>
                        <button onclick="selectFormat('${item.id}')" class="px-4 py-2.5 ${isSelected ? 'bg-blue-600 text-white' : 'bg-slate-900 hover:bg-blue-600 text-white'} text-sm font-semibold rounded-xl transition-colors cursor-pointer">
                            ${isSelected ? 'Gekozen ✓' : 'Kies formaat'}
                        </button>
                    </div>
                `;
                track.appendChild(card);
            }

            // Navigatiebolletjes voor alle formaten
            for (let i = 0; i < total; i++) {
                const dot = document.createElement('button');
                dot.ariaLabel = `Ga naar formaat ${i + 1}`;
                dot.onclick = () => goToSlide(i);
                dot.className = `h-2.5 rounded-full transition-all cursor-pointer ${i === currentIndex ? 'w-8 bg-blue-600' : 'w-2.5 bg-slate-300 hover:bg-slate-400'}`;
                dotsContainer.appendChild(dot);
            }
        }

        function shiftCarousel(step) {
            const total = posterFormaten.length;
            currentIndex = (currentIndex + step + total) % total;
            renderCarousel();
        }

        function goToSlide(index) {
            currentIndex = index;
            renderCarousel();
        }

        // Formaat selecteren en doorsturen naar de Poster Studio
        function selectFormat(formatId) {
            const found = posterFormaten.find(f => f.id === formatId);
            if (!found) return;
            selectedFormatObj = found;

            setElementText('studio-selected-format', `${found.title} (${found.dimensions})`);
            renderCarousel();
            updatePricing();

            document.getElementById('poster-studio').scrollIntoView({ behavior: 'smooth' });
            showToast(`${found.title} geselecteerd!`);
        }

        // 4. Poster Studio: Eigen foto uploaden of Ctrl+V plakken
        function handleFileUpload(event) {
            const file = event.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function(e) {
                applyImageToPoster(e.target.result, 'Eigen Foto');
                showToast('Afbeelding op de poster geplaatst!');
            };
            reader.readAsDataURL(file);
        }

        // Plakken via Ctrl+V / Cmd+V overal op de pagina
        document.addEventListener('paste', function(event) {
            const items = (event.clipboardData || event.originalEvent?.clipboardData)?.items;
            if (!items) return;

            for (let i = 0; i < items.length; i++) {
                if (items[i].type.indexOf('image') !== -1) {
                    const blob = items[i].getAsFile();
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        applyImageToPoster(e.target.result, 'Geplakte Foto (Ctrl+V)');
                        document.getElementById('poster-studio').scrollIntoView({ behavior: 'smooth' });
                        showToast('Afbeelding geplakt op de poster!');
                    };
                    reader.readAsDataURL(blob);
                    break;
                }
            }
        });

        function applyImageToPoster(dataUrl, sourceLabel) {
            currentPosterDataUrl = dataUrl;
            const imgEl = document.getElementById('poster-preview-img');
            const emptyState = document.getElementById('poster-empty-state');
            const frame = document.getElementById('poster-preview-frame');

            imgEl.src = dataUrl;
            imgEl.classList.remove('hidden');
            emptyState.classList.add('hidden');
            frame.classList.remove('border-dashed', 'border-slate-300');
            frame.classList.add('border-solid', 'border-slate-900');

            setElementText('preview-badge', `${selectedFormatObj.title.split(' ')[0]} • ${sourceLabel}`);
        }

        function clearPosterImage() {
            currentPosterDataUrl = '';
            const imgEl = document.getElementById('poster-preview-img');
            const emptyState = document.getElementById('poster-empty-state');
            const frame = document.getElementById('poster-preview-frame');
            const fileInput = document.getElementById('poster-file-input');

            imgEl.src = '';
            imgEl.classList.add('hidden');
            emptyState.classList.remove('hidden');
            frame.classList.add('border-dashed', 'border-slate-300');
            frame.classList.remove('border-solid', 'border-slate-900');
            if (fileInput) fileInput.value = '';

            setElementText('preview-badge', `${selectedFormatObj.title.split(' ')[0]} • Voorbeeld`);
            showToast('Poster leeggemaakt.');
        }

        // Actietekst op poster live bijwerken
        function updateOverlayText(text) {
            const banner = document.getElementById('poster-preview-banner');
            const bannerText = document.getElementById('poster-preview-banner-text');
            if (text.trim().length > 0) {
                bannerText.textContent = text;
                banner.classList.remove('hidden');
            } else {
                banner.classList.add('hidden');
            }
        }

        // 5. Zakelijk Account & Bezorging vs Ophalen
        function toggleDeliveryMethod(method) {
            const pickupLabel = document.getElementById('option-pickup');
            const deliveryLabel = document.getElementById('option-delivery');
            const addressFields = document.getElementById('delivery-address-fields');
            const scheduleTitle = document.getElementById('schedule-section-title');

            if (method === 'pickup') {
                pickupLabel.className = 'cursor-pointer relative flex items-start p-5 rounded-2xl border-2 border-slate-900 bg-slate-50 transition-all';
                deliveryLabel.className = 'cursor-pointer relative flex items-start p-5 rounded-2xl border-2 border-slate-200 bg-white hover:border-slate-300 transition-all';
                addressFields.classList.add('hidden');
                if (scheduleTitle) scheduleTitle.textContent = 'Wanneer willen jullie de poster komen ophalen? *';
            } else {
                deliveryLabel.className = 'cursor-pointer relative flex items-start p-5 rounded-2xl border-2 border-blue-600 bg-blue-50/40 transition-all';
                pickupLabel.className = 'cursor-pointer relative flex items-start p-5 rounded-2xl border-2 border-slate-200 bg-white hover:border-slate-300 transition-all';
                addressFields.classList.remove('hidden');
                if (scheduleTitle) scheduleTitle.textContent = 'Wanneer willen jullie de poster bezorgd krijgen? *';
            }
        }

        function handleAccountSave(event) {
            event.preventDefault();
            const company = document.getElementById('acc-company').value.trim();
            const contact = document.getElementById('acc-contact').value.trim();
            const email = document.getElementById('acc-email').value.trim();
            const phone = document.getElementById('acc-phone').value.trim();
            const method = document.querySelector('input[name="deliveryMethod"]:checked').value;
            const rawDate = document.getElementById('del-date').value;
            const delTime = document.getElementById('del-time').value;

            if (!rawDate || !delTime) {
                showToast('Kies een datum en tijdstip voor het ophalen of bezorgen.');
                return;
            }

            // Formatteer datum netjes naar DD-MM-YYYY
            const dateParts = rawDate.split('-');
            const formattedDate = dateParts.length === 3 ? `${dateParts[2]}-${dateParts[1]}-${dateParts[0]}` : rawDate;
            const scheduleText = `${formattedDate} om ${delTime} uur`;

            let addressText = 'Afhalen bij R&Co. (Geen bezorgkosten)';
            let methodTitle = 'Ophalen bij R&Co.';
            let deliveryCostText = 'Extra kosten: €0,00';

            if (method === 'delivery') {
                const street = document.getElementById('del-street').value.trim();
                const zip = document.getElementById('del-zip').value.trim();
                const city = document.getElementById('del-city').value.trim();
                const note = document.getElementById('del-note').value.trim();

                if (!street || !zip || !city) {
                    showToast('Vul het volledige bezorgadres in (straat, postcode en plaats).');
                    return;
                }

                addressText = `${street}, ${zip} ${city}${note ? ' (' + note + ')' : ''}`;
                methodTitle = 'Bezorgen op bedrijfslocatie';
                deliveryCostText = 'Extra kosten: + €10,00';
            }

            currentAccount = {
                company,
                contact,
                email,
                phone,
                method,
                methodTitle,
                addressText,
                scheduleText
            };

            // Vul profielkaart en navigatiebalk
            setElementText('profile-avatar', company.charAt(0).toUpperCase());
            setElementText('profile-company', company);
            setElementText('profile-contact-info', `${contact} • ${email}`);
            setElementText('profile-delivery-method', methodTitle);
            setElementText('profile-delivery-cost', deliveryCostText);
            setElementText('profile-schedule', scheduleText);
            setElementText('profile-address', addressText);
            setElementText('profile-phone', `Tel: ${phone}`);
            setElementText('nav-account-text', company);

            document.getElementById('account-form-card').classList.add('hidden');
            document.getElementById('account-profile-card').classList.remove('hidden');

            updatePricing();
            showToast(`Account en planning voor ${company} opgeslagen!`);
        }

        function editAccount() {
            document.getElementById('account-profile-card').classList.add('hidden');
            document.getElementById('account-form-card').classList.remove('hidden');
        }

        // Hulpfunctie om veilig tekst in te vullen zonder null-errors
        function setElementText(id, text, className) {
            const el = document.getElementById(id);
            if (!el) return;
            el.textContent = text;
            if (className) {
                el.className = className;
            }
        }

        // 6. Live Prijscalculator bijwerken
        function updatePricing() {
            const basePrice = selectedFormatObj.numericPrice;
            const designCost = 15.00;
            const deliveryCost = (currentAccount && currentAccount.method === 'delivery') ? 10.00 : 0.00;
            const total = basePrice + designCost + deliveryCost;

            const formatEuro = (num) => '€ ' + num.toFixed(2).replace('.', ',');

            setElementText('price-base-label', `Basisprijs ${selectedFormatObj.title} (25 stuks):`);
            setElementText('price-base-val', formatEuro(basePrice));

            setElementText('price-method-label', 'Drukwerk-opmaak & controle:');
            setElementText('price-method-val', `+ ${formatEuro(designCost)}`, 'font-semibold text-blue-400');

            setElementText(
                'price-delivery-label',
                (currentAccount && currentAccount.method === 'delivery')
                    ? 'Levering (Bezorgen op locatie):'
                    : 'Levering (Ophalen bij R&Co.):'
            );
            setElementText(
                'price-delivery-val',
                deliveryCost > 0 ? `+ ${formatEuro(deliveryCost)}` : '€ 0,00'
            );

            setElementText('price-total-val', formatEuro(total));

            // Update badge op preview als er al een afbeelding staat
            if (currentPosterDataUrl) {
                setElementText('preview-badge', `${selectedFormatObj.title.split(' ')[0]} • Eigen Foto`);
            }
        }

        // De 4 e-mailadressen van R&Co
        const RCO_RECIPIENTS = [
            "roslannoor@fiorettileerling.nl",
            "roslannoor379@gmail.com",
            "roslanaminnoor@icloud.com",
            "samvanderheden@fiorettileerling.nl"
        ];

        let latestOrderSummaryText = "";

        // Controleer poster + account en open verzendoverzicht
        function submitPosterOrder() {
            // 1. Controleer of er een posterafbeelding is geplakt of geüpload
            if (!currentPosterDataUrl) {
                showToast("Upload eerst een foto of plak er een met Ctrl+V voordat je verstuurt.");
                document.getElementById("poster-studio").scrollIntoView({ behavior: "smooth" });
                return;
            }

            // 2. Controleer of het bedrijf al een account & leveradres heeft ingevuld
            if (!currentAccount) {
                showToast("Vul eerst je bedrijfsgegevens en bezorg-/ophaalvoorkeur in!");
                document.getElementById("account-portaal").scrollIntoView({ behavior: "smooth" });
                return;
            }

            // 3. Bereken de exacte prijzen
            const basePrice = selectedFormatObj.numericPrice;
            const designCost = 15.00;
            const deliveryCost = currentAccount.method === 'delivery' ? 10.00 : 0.00;
            const total = basePrice + designCost + deliveryCost;
            const formatEuro = (num) => '€ ' + num.toFixed(2).replace('.', ',');

            const methodDescription = 'Eigen foto geplakt/geüpload (+ € 15,00)';
            const bannerText = document.getElementById('poster-overlay-text').value.trim();
            const importantNotes = document.getElementById('poster-important-notes').value.trim();

            // 4. Bouw de overzichtelijke e-mailtekst voor R&Co
            latestOrderSummaryText =
`Nieuwe Posterbestelling via R&Co. Website
=========================================

1. WIE HEEFT HET GESTUURD (KLANTGEGEVENS):
- Bedrijfsnaam: ${currentAccount.company}
- Contactpersoon: ${currentAccount.contact}
- E-mailadres: ${currentAccount.email}
- Telefoonnummer: ${currentAccount.phone}

2. WANNEER & WAAR MOET HET GELEVERD / OPGEHAALD WORDEN:
- Leverwijze: ${currentAccount.methodTitle}
- Datum & Tijdstip: ${currentAccount.scheduleText}
- Adres / Locatie: ${currentAccount.addressText}
- Bezorgkosten: ${formatEuro(deliveryCost)}

3. POSTER & DRUKWERK SPECIFICATIES:
- Gewenst formaat: ${selectedFormatObj.title} (${selectedFormatObj.dimensions})
- Ontwerpmethode: ${methodDescription}
- Actietekst op poster: ${bannerText ? bannerText : 'Geen extra tekst'}
- Totaalprijs (excl. btw): ${formatEuro(total)}

4. BELANGRIJKE INFORMATIE / AANDACHTSPUNTEN VOOR R&CO.:
${importantNotes ? importantNotes : 'Geen bijzondere opmerkingen of problemen gemeld.'}

BELANGRIJK: Voeg het gedownloade posterbestand (${selectedFormatObj.title.replace(/\s+/g, '_')}.png) als bijlage toe aan deze e-mail zodat wij hem direct op het juiste formaat kunnen uitprinten!`;

            // 5. Vul de modal met de gegevens
            setElementText('modal-customer-name', `${currentAccount.company} (${currentAccount.contact})`);
            setElementText('modal-customer-contact', `${currentAccount.email} • ${currentAccount.phone}`);
            setElementText('modal-delivery-type', currentAccount.methodTitle);
            setElementText('modal-delivery-schedule', `Datum & tijd: ${currentAccount.scheduleText}`);
            setElementText('modal-delivery-address', currentAccount.addressText);

            const modalNotesBox = document.getElementById('modal-notes-box');
            if (importantNotes) {
                setElementText('modal-important-notes', importantNotes);
                modalNotesBox.classList.remove('hidden');
            } else {
                modalNotesBox.classList.add('hidden');
            }

            document.getElementById('modal-poster-thumb').src = currentPosterDataUrl;
            setElementText('modal-poster-format', `Formaat: ${selectedFormatObj.title} (${selectedFormatObj.dimensions})`);
            setElementText('modal-poster-method', `Methode: ${methodDescription}`);
            setElementText('modal-poster-total', `Totaal: ${formatEuro(total)} (excl. btw)`);

            // Stel de mailto-link samen voor alle 4 de e-mailadressen
            const subject = encodeURIComponent(`Nieuwe Posterbestelling: ${currentAccount.company} - ${selectedFormatObj.title}`);
            const body = encodeURIComponent(latestOrderSummaryText);
            document.getElementById('modal-mailto-link').href = `mailto:${RCO_RECIPIENTS.join(',')}?subject=${subject}&body=${body}`;

            // Download ook meteen automatisch het drukklare bestand zodat de klant het direct kan bijvoegen
            downloadPrintReadyPoster();

            // Open de bevestigingsmodal
            document.getElementById('order-email-modal').classList.remove('hidden');
        }

        function closeOrderModal() {
            document.getElementById('order-email-modal').classList.add('hidden');
        }

        function handleEmailLaunched() {
            showToast("E-mailprogramma geopend! Vergeet niet het gedownloade posterbestand bij te voegen.");
        }

        // Genereer en download het definitieve posterbestand incl. eventuele actietekst op hoge resolutie
        function downloadPrintReadyPoster() {
            if (!currentPosterDataUrl) return;

            const img = new Image();
            img.onload = function() {
                const canvas = document.createElement('canvas');
                // Hoge drukwerkresolutie (3:4 verhouding)
                canvas.width = 1200;
                canvas.height = 1600;
                const ctx = canvas.getContext('2d');

                // Teken achtergrond wit
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                // Teken de afbeelding beeldvullend (cover)
                const imgRatio = img.width / img.height;
                const canvasRatio = canvas.width / canvas.height;
                let drawWidth, drawHeight, offsetX, offsetY;

                if (imgRatio > canvasRatio) {
                    drawHeight = canvas.height;
                    drawWidth = img.width * (canvas.height / img.height);
                    offsetX = (canvas.width - drawWidth) / 2;
                    offsetY = 0;
                } else {
                    drawWidth = canvas.width;
                    drawHeight = img.height * (canvas.width / img.width);
                    offsetX = 0;
                    offsetY = (canvas.height - drawHeight) / 2;
                }
                ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);

                // Teken eventuele actietekst-banner onderaan mee in het drukbestand
                const bannerText = document.getElementById('poster-overlay-text').value.trim();
                if (bannerText) {
                    const pad = 48;
                    const barHeight = 110;
                    ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
                    ctx.beginPath();
                    ctx.roundRect(pad, canvas.height - barHeight - pad, canvas.width - pad * 2, barHeight, 24);
                    ctx.fill();

                    ctx.fillStyle = '#ffffff';
                    ctx.font = 'bold 38px Inter, sans-serif';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText(bannerText.toUpperCase(), canvas.width / 2, canvas.height - pad - barHeight / 2);
                }

                // Download het bestand met bedrijfsnaam en gekozen formaat in de bestandsnaam
                const safeCompany = (currentAccount?.company || 'Klant').replace(/[^a-zA-Z0-9_-]/g, '_');
                const safeFormat = selectedFormatObj.title.replace(/[^a-zA-Z0-9_-]/g, '_');
                const link = document.createElement('a');
                link.download = `RCo_Poster_${safeCompany}_${safeFormat}.png`;
                link.href = canvas.toDataURL('image/png');
                link.click();
            };
            img.src = currentPosterDataUrl;
        }

        // Kopieer bestelgegevens naar klembord (via execCommand voor volledige browser/iframe compatibiliteit)
        function copyOrderDetailsToClipboard() {
            const tempTextarea = document.createElement('textarea');
            tempTextarea.value = latestOrderSummaryText;
            document.body.appendChild(tempTextarea);
            tempTextarea.select();
            document.execCommand('copy');
            document.body.removeChild(tempTextarea);
            showToast("Alle bestel- en levergegevens zijn gekopieerd!");
        }

        // Hulpfunctie voor toast-meldingen
        function showToast(message) {
            const toast = document.getElementById('toast-message');
            const toastText = document.getElementById('toast-text');
            if (!toast || !toastText) return;

            toastText.textContent = message;
            toast.classList.remove('translate-y-24', 'opacity-0');

            clearTimeout(window.toastTimeout);
            window.toastTimeout = setTimeout(() => {
                toast.classList.add('translate-y-24', 'opacity-0');
            }, 3500);
        }

        // Start alles zodra de pagina geladen is
        window.onload = function() {
            renderCarousel();
            startHeroWordRotation();
            updatePricing();
        };
    </script>
</body>
</html>
