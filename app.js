<!DOCTYPE html>
<html lang="nl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>R&Co | Prachtige Posters voor je Interieur</title>
    <!-- Tailwind CSS voor de styling -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        serif: ['Playfair Display', 'serif'],
                    },
                    colors: {
                        'brand-black': '#111111',
                        'brand-gray': '#F9F9F9',
                    }
                }
            }
        }
    </script>
    <style>
        /* Extra soepele scroll-animaties */
        html {
            scroll-behavior: smooth;
        }
    </style>
</head>
<body class="font-sans text-brand-black bg-white antialiased">

    <!-- Navigatiebalk -->
    <nav class="fixed w-full z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100 transition-all duration-300">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-20">
                <!-- Logo -->
                <div class="flex-shrink-0 flex items-center">
                    <a href="#" class="font-serif text-3xl font-bold tracking-tight">R&Co.</a>
                </div>
                <!-- Desktop Menu -->
                <div class="hidden md:flex space-x-8">
                    <a href="#home" class="text-gray-600 hover:text-brand-black px-3 py-2 text-sm font-medium transition-colors">Home</a>
                    <a href="#collectie" class="text-gray-600 hover:text-brand-black px-3 py-2 text-sm font-medium transition-colors">Collectie</a>
                    <a href="#over-ons" class="text-gray-600 hover:text-brand-black px-3 py-2 text-sm font-medium transition-colors">Over Ons</a>
                </div>
                <!-- Winkelwagen Knop (Visueel) -->
                <div class="flex items-center">
                    <button class="p-2 text-gray-400 hover:text-brand-black transition-colors relative">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                        </svg>
                        <span class="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-brand-black rounded-full">0</span>
                    </button>
                </div>
            </div>
        </div>
    </nav>

    <!-- Hero Sectie -->
    <section id="home" class="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-brand-gray overflow-hidden">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h1 class="text-5xl md:text-7xl font-serif font-bold tracking-tight text-brand-black mb-6">
                Kunst die spreekt. <br>
                <span class="text-gray-500 italic">Muren die leven.</span>
            </h1>
            <p class="mt-4 max-w-2xl text-lg text-gray-600 mx-auto mb-10">
                Ontdek de exclusieve postercollectie van R&Co. Minimalistisch, modern en gedrukt op premium museumkwaliteit papier.
            </p>
            <div class="flex justify-center gap-4">
                <a href="#collectie" class="bg-brand-black text-white px-8 py-4 rounded-full font-medium hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                    Bekijk de Collectie
                </a>
            </div>
        </div>
        <!-- Decoratieve achtergrond elementen -->
        <div class="absolute top-0 left-1/2 transform -translate-x-1/2 w-full h-full max-w-7xl opacity-5 pointer-events-none">
            <svg viewBox="0 0 100 100" class="w-full h-full" preserveAspectRatio="none">
                <circle cx="50" cy="0" r="40" fill="currentColor" />
            </svg>
        </div>
    </section>

    <!-- Poster Collectie Sectie -->
    <section id="collectie" class="py-24 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <h2 class="text-3xl md:text-4xl font-serif font-bold mb-4">Uitgelichte Posters</h2>
                <p class="text-gray-500 max-w-2xl mx-auto">Onze meest populaire ontwerpen van dit moment. Perfect voor in de woonkamer, slaapkamer of op kantoor.</p>
            </div>

            <!-- Poster Grid -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                
                <!-- Product 1 -->
                <div class="group cursor-pointer">
                    <div class="relative w-full overflow-hidden bg-gray-100 rounded-lg shadow-md aspect-[3/4] mb-4">
                        <!-- VERVANG DE 'src' HIERONDER MET DE LINK NAAR JOUW POSTER AFBEELDING -->
                        <img src="https://placehold.co/600x800/e2e8f0/64748b?text=Jouw+Poster+\nAfbeelding" alt="Poster 1" class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500">
                        <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-opacity duration-300 flex items-center justify-center">
                            <button class="opacity-0 group-hover:opacity-100 bg-white text-brand-black px-6 py-3 rounded-full font-medium shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                Snel bekijken
                            </button>
                        </div>
                    </div>
                    <div class="flex justify-between items-start">
                        <div>
                            <h3 class="text-lg font-medium text-brand-black">Naam van Poster 1</h3>
                            <p class="text-sm text-gray-500 mt-1">50x70 cm</p>
                        </div>
                        <p class="text-lg font-medium text-brand-black">€39,95</p>
                    </div>
                </div>

                <!-- Product 2 -->
                <div class="group cursor-pointer">
                    <div class="relative w-full overflow-hidden bg-gray-100 rounded-lg shadow-md aspect-[3/4] mb-4">
                        <!-- VERVANG DE 'src' HIERONDER MET DE LINK NAAR JOUW POSTER AFBEELDING -->
                        <img src="https://placehold.co/600x800/e2e8f0/64748b?text=Jouw+Poster+\nAfbeelding" alt="Poster 2" class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500">
                        <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-opacity duration-300 flex items-center justify-center">
                            <button class="opacity-0 group-hover:opacity-100 bg-white text-brand-black px-6 py-3 rounded-full font-medium shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                Snel bekijken
                            </button>
                        </div>
                    </div>
                    <div class="flex justify-between items-start">
                        <div>
                            <h3 class="text-lg font-medium text-brand-black">Naam van Poster 2</h3>
                            <p class="text-sm text-gray-500 mt-1">50x70 cm</p>
                        </div>
                        <p class="text-lg font-medium text-brand-black">€39,95</p>
                    </div>
                </div>

                <!-- Product 3 -->
                <div class="group cursor-pointer">
                    <div class="relative w-full overflow-hidden bg-gray-100 rounded-lg shadow-md aspect-[3/4] mb-4">
                        <!-- VERVANG DE 'src' HIERONDER MET DE LINK NAAR JOUW POSTER AFBEELDING -->
                        <img src="https://placehold.co/600x800/e2e8f0/64748b?text=Jouw+Poster+\nAfbeelding" alt="Poster 3" class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500">
                        <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-opacity duration-300 flex items-center justify-center">
                            <button class="opacity-0 group-hover:opacity-100 bg-white text-brand-black px-6 py-3 rounded-full font-medium shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                Snel bekijken
                            </button>
                        </div>
                    </div>
                    <div class="flex justify-between items-start">
                        <div>
                            <h3 class="text-lg font-medium text-brand-black">Naam van Poster 3</h3>
                            <p class="text-sm text-gray-500 mt-1">30x40 cm</p>
                        </div>
                        <p class="text-lg font-medium text-brand-black">€24,95</p>
                    </div>
                </div>

            </div>
            
            <div class="mt-16 text-center">
                <button class="border border-brand-black text-brand-black px-8 py-3 rounded-full font-medium hover:bg-brand-black hover:text-white transition-colors">
                    Bekijk alle posters
                </button>
            </div>
        </div>
    </section>

    <!-- USP's / Over Ons -->
    <section id="over-ons" class="py-20 bg-brand-gray border-t border-gray-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
                <div class="p-6">
                    <div class="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                        <svg class="w-6 h-6 text-brand-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M5 13l4 4L19 7"></path></svg>
                    </div>
                    <h3 class="text-lg font-medium mb-2">Premium Kwaliteit</h3>
                    <p class="text-gray-500 text-sm">Gedrukt op 200g/m² mat FSC-gecertificeerd papier voor de mooiste kleuren.</p>
                </div>
                <div class="p-6">
                    <div class="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                        <svg class="w-6 h-6 text-brand-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>
                    </div>
                    <h3 class="text-lg font-medium mb-2">Snelle Levering</h3>
                    <p class="text-gray-500 text-sm">Bestel voor 22:00, morgen in huis. Veilig verzonden in een stevige koker.</p>
                </div>
                <div class="p-6">
                    <div class="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                        <svg class="w-6 h-6 text-brand-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                    </div>
                    <h3 class="text-lg font-medium mb-2">Gemaakt met Liefde</h3>
                    <p class="text-gray-500 text-sm">Elke poster is uniek geselecteerd en ontworpen door ons eigen design team.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="bg-brand-black text-white py-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex flex-col md:flex-row justify-between items-center">
                <div class="mb-6 md:mb-0 text-center md:text-left">
                    <span class="font-serif text-2xl font-bold tracking-tight">R&Co.</span>
                    <p class="text-gray-400 text-sm mt-2">Breng je muren tot leven.</p>
                </div>
                <div class="flex space-x-6">
                    <a href="#" class="text-gray-400 hover:text-white transition-colors text-sm">Contact</a>
                    <a href="#" class="text-gray-400 hover:text-white transition-colors text-sm">Voorwaarden</a>
                    <a href="#" class="text-gray-400 hover:text-white transition-colors text-sm">Privacy</a>
                    <a href="#" class="text-gray-400 hover:text-white transition-colors text-sm">Instagram</a>
                </div>
            </div>
            <div class="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
                &copy; 2026 R&Co. Alle rechten voorbehouden.
            </div>
        </div>
    </footer>

</body>
</html>
