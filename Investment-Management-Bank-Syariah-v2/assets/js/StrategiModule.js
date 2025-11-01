/**
 * @fileoverview StrategiModule: Merender tab "Strategi" yang interaktif.
 *
 * Mengimplementasikan "Desain v3" (Scrollytelling + Sliding Panels)
 * dan "Metafora Saringan" (Filter Metaphor) untuk visualisasi.
 *
 * v4 - Menambahkan display:none di constructor untuk perbaikan "tab bocor"
 * - Memperbaiki bug 'class_name' di _buildSlidingPanelsSectionHTML
 */
class StrategiModule {

    constructor(eventBus, kurikulumModule) {
        this.section = document.getElementById('strategi');
        this.eventBus = eventBus;
        this.kurikulumModule = kurikulumModule;
        this.hasInitialized = false;
        this.observer = null;

        // --- PERBAIKAN 'TAB BOCOR' ---
        // Baris ini secara paksa menyembunyikan section 'strategi'
        // segera setelah JavaScript dimuat. Ini akan mencegahnya
        // muncul di atas tab 'beranda' saat halaman pertama kali dibuka.
        this.section.style.display = 'none';
        // ---------------------------------

        // --- 1. DATA (KONTEN) ---
        this._contentData = {
            scrollytelling: {
                title: "Dua Jalan Investasi, Satu Prinsip Kunci",
                graphic: {
                    default: { icon: '🌌', text: 'Alam Semesta Investasi (Semua Saham)' },
                    active: { icon: '🔍', text: 'Strategi Aktif: Mencari "Pemenang"' },
                    passive: { icon: '📋', text: 'Strategi Pasif: Meniru "Indeks"' },
                    compliance: { icon: '🛡️', text: 'Filter Syariah: Hanya Aset Halal yang Lolos' }
                },
                steps: [
                    { id: 'step1', text: "Dalam investasi, ada dua filosofi utama.", highlight: 'default' },
                    { id: 'step2', text: "Satu jalan mencoba <strong>Mengalahkan Pasar</strong> (Aktif).", highlight: 'active' },
                    { id: 'step3', text: "Jalan lainnya mencoba <strong>Meniru Pasar</strong> (Pasif).", highlight: 'passive' },
                    { id: 'step4', text: "Pilihan yang sederhana, bukan?", highlight: 'passive' },
                    { id: 'step5', text: "Namun dalam Keuangan Syariah, ada lapisan ketiga yang mengubah segalanya..." },
                    { id: 'step6', text: "Prinsip <strong>Kepatuhan Syariah</strong>.", highlight: 'compliance' }
                ],
                outro: "Sekarang, mari kita bedah kedua strategi ini lebih dalam."
            },
            panels: {
                active: {
                    pillarTitle: "Investasi Aktif",
                    pillarIcon: "🎯",
                    pillarBackgroundClass: "bg-gradient-to-br from-blue-50 to-white",
                    dashboardTitle: "Investasi Aktif",
                    goal: "Mengalahkan Pasar (Beat the Market / Outperform)",
                    method: "Analisis mendalam (fundamental/teknikal), market timing, pemilihan saham proaktif.",
                    example: "Contoh: Reksa Dana Saham Syariah (yang dikelola aktif).",
                    prosCons: [
                        { icon: '🚀', title: 'Potensi Tinggi', text: 'Imbal hasil bisa melebihi pasar (alpha).' },
                        { icon: '💸', title: 'Biaya Tinggi', text: 'Biaya manajemen, riset, dan transaksi lebih besar.' },
                        { icon: '🤔', title: 'Risiko Manajer', text: 'Kinerja bergantung pada keahlian (dan kesalahan) MI.' }
                    ],
                    syariahTwist: {
                        title: "✨ The Syariah Twist (Aktif) ✨",
                        mainPoint: "<strong>Sifat Aktif Inheren:</strong> Semua investasi syariah pada dasarnya aktif. Proses <strong>Penyaringan (Screening)</strong> saham/sukuk dari Daftar Efek Syariah (DES) adalah tindakan aktif wajib yang membedakannya dari pasif konvensional.",
                        subPoints: [
                           "Kontrak bagi hasil (Mudharabah/Musyarakah) juga mendorong keterlibatan aktif bank sebagai mitra, bukan sekadar kreditur pasif."
                        ],
                        expertConcept: {
                            icon: '💡',
                            title: '[Konsep Ahli] "Alpha Kepatuhan"',
                            text: 'Keunggulan unik MI aktif syariah bukan hanya mencari untung, tapi juga memilih saham/sukuk dengan "kualitas syariah" terbaik (misal: rasio utang jauh di bawah batas 45%, model bisnis sangat selaras nilai Islam). Ini adalah sumber keunggulan kompetitif.'
                        },
                        challenge: "<strong>Tantangan:</strong> Beban kepatuhan (screening berkelanjutan), alam semesta investasi terbatas, dan risiko non-kepatuhan."
                    }
                },
                passive: {
                    pillarTitle: "Investasi Pasif",
                    pillarIcon: "🌱",
                    pillarBackgroundClass: "bg-gradient-to-br from-green-50 to-white",
                    dashboardTitle: "Investasi Pasif",
                    goal: "Meniru Pasar (Match the Market)",
                    method: "Beli & Tahan (Buy & Hold), mengikuti komposisi indeks acuan.",
                    example: "Contoh: ETF Syariah (misal: pelacak JII70) atau Reksa Dana Indeks Syariah.",
                     prosCons: [
                        { icon: '💰', title: 'Biaya Rendah', text: 'Biaya manajemen & transaksi minimal.' },
                        { icon: '🌐', title: 'Diversifikasi Instan', text: 'Otomatis terdiversifikasi seluas indeks acuan.' },
                        { icon: '📊', title: 'Hasil Rata-rata', text: 'Imbal hasil tidak akan mengungguli pasar (minus biaya).' }
                    ],
                     syariahTwist: {
                        title: "✨ The Syariah Twist (Pasif) ✨",
                        mainPoint: "<strong>Keunggulan Struktural: Efisiensi Kepatuhan.</strong> Manajer investasi pasif syariah secara efektif 'meng-outsource' pekerjaan screening yang rumit ke OJK/BEI di level Indeks (DES, JII, ISSI).",
                         subPoints: [
                            "Menyederhanakan proses kepatuhan secara drastis.",
                            "Mengurangi beban kepatuhan (compliance burden).",
                            "Secara inheren menghindari spekulasi (Maysir) karena sifat 'beli & tahan'."
                        ],
                        expertConcept: null,
                        challenge: "<strong>Tantangan:</strong> Kurang fleksibel saat pasar turun (tidak bisa beralih ke kas), potensi *tracking error*."
                    }
                }
            }
        };

        // Menggunakan 'tabChanged' string
        this.eventBus.subscribe('tabChanged', (targetId) => this.handleTabChange(targetId));
    }

    /**
     * Handles the 'tabChanged' event from the AppShell.
     */
    handleTabChange(targetId) {
        if (targetId !== 'strategi') {
            this.section.style.display = 'none';
            if (this.observer) {
                this.observer.disconnect();
                this.observer = null;
            }
            return;
        }

        // Tampilkan section ini dan inisialisasi jika belum
        this.section.style.display = 'block';

        if (this.hasInitialized) {
             if (!this.observer) this._setupScrollytellingListeners();
            return;
        }

        this.render();
        this._setupScrollytellingListeners();
        this._setupPanelListeners();
        this.hasInitialized = true;
    }

    /**
     * Renders the initial HTML structure for the interactive "Strategi" tab.
     */
    render() {
        let html = '';
        html += this._buildScrollytellingSectionHTML();
        html += this._buildSlidingPanelsSectionHTML();
        this.section.innerHTML = html;
        this.kurikulumModule._buildHTML(this.section, 'strategi');
    }

    // --- 3. INTERACTION LOGIC SETUP ---

    /**
     * Sets up IntersectionObserver for the scrollytelling effect.
     */
    _setupScrollytellingListeners() {
        const steps = this.section.querySelectorAll('.scrollytelling-step');
        if (!steps.length) return;

        if (this.observer) this.observer.disconnect();

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const id = entry.target.id;
                const graphicElement = this.section.querySelector('#scrollytelling-graphic');
                const graphicIcon = this.section.querySelector('#graphic-icon');
                const graphicText = this.section.querySelector('#graphic-text');

                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');

                    const stepData = this._contentData.scrollytelling.steps.find(s => s.id === id);
                    if (graphicElement && stepData && stepData.highlight) {
                       const highlightKey = stepData.highlight;
                       const visualData = this._contentData.scrollytelling.graphic[highlightKey];

                       if (visualData) {
                           if (graphicIcon) graphicIcon.innerHTML = visualData.icon;
                           if (graphicText) graphicText.innerHTML = visualData.text;
                           graphicElement.dataset.highlight = highlightKey;
                       }
                    }

                } else {
                    entry.target.classList.remove('is-visible');
                }
            });
        }, {
            rootMargin: '-40% 0px -60% 0px',
            threshold: 0
        });

        steps.forEach(step => this.observer.observe(step));
    }

    /**
     * Sets up click listeners for the sliding panels.
     */
    _setupPanelListeners() {
        const panelsContainer = this.section.querySelector('#sliding-panels-container');
        if (!panelsContainer) return;

        panelsContainer.addEventListener('click', (e) => {
            const button = e.target.closest('.explore-btn');
            const closeButton = e.target.closest('.panel-close-btn');
            const targetPanelId = button?.dataset.targetPanel;

            if (targetPanelId) {
                panelsContainer.querySelectorAll('.panel').forEach(p => p.classList.remove('expanded', 'shrunk'));
                panelsContainer.classList.add('panel-active');

                const targetPanel = this.section.querySelector(`#${targetPanelId}`);
                const otherPanelId = targetPanelId === 'active-panel' ? 'passive-panel' : 'active-panel';
                const otherPanel = this.section.querySelector(`#${otherPanelId}`);

                if (targetPanel) targetPanel.classList.add('expanded');
                if (otherPanel) otherPanel.classList.add('shrunk');

            } else if (closeButton || e.target.closest('.panel.shrunk')) {
                 panelsContainer.querySelectorAll('.panel').forEach(p => p.classList.remove('expanded', 'shrunk'));
                 panelsContainer.classList.remove('panel-active');
             }
        });
    }


    // --- 4. HTML BUILDER HELPER FUNCTIONS ---

    /**
     * Membangun HTML untuk Scrollytelling
     */
    _buildScrollytellingSectionHTML() {
        const scData = this._contentData.scrollytelling;
        let stepsHtml = '';
        scData.steps.forEach(step => {
            stepsHtml += `<div class="scrollytelling-step" id="${step.id}"><p>${step.text}</p></div>`;
        });

        const defaultGraphic = scData.graphic.default;

        return `
            <div class="scrollytelling-section mb-16">
                <h2 class="font-serif text-3xl text-brand-dark mb-8 text-center">${scData.title}</h2>
                <div class="scrollytelling-container">
                    <div class="scrollytelling-graphic-container">
                        <div id="scrollytelling-graphic" class="sticky-graphic" data-highlight="default">
                           <div class="graphic-content">
                               <span id="graphic-icon" class="graphic-icon">${defaultGraphic.icon}</span>
                               <span id="graphic-text" class="graphic-text">${defaultGraphic.text}</span>
                           </div>
                        </div>
                    </div>
                    <div class="scrollytelling-narrative">
                        ${stepsHtml}
                    </div>
                </div>
                 <p class="text-center mt-8 text-lg font-semibold text-brand-dark">${scData.outro}</p>
            </div>
            <hr class="my-12 border-gray-300">
        `;
    }

    /**
     * Membangun HTML untuk Sliding Panels
     */
    _buildSlidingPanelsSectionHTML() {
        const activeData = this._contentData.panels.active;
        const passiveData = this._contentData.panels.passive;

        // --- PERBAIKAN BUG 'class_name' ---
        // 'class_name' telah diubah menjadi 'class' yang benar.
        return `
            <div id="sliding-panels-container" class="sliding-panels-container">
                <div id="active-panel" class="panel panel-active ${activeData.pillarBackgroundClass}">
                    <div class="panel-pillar-content">
                        <span class="text-5xl mb-4">${activeData.pillarIcon}</span>
                        <h3 class="font-serif text-3xl text-brand-dark mb-6">${activeData.pillarTitle}</h3>
                        <button class="explore-btn" data-target-panel="active-panel">Jelajahi Aktif &rarr;</button>
                    </div>
                    <div class="panel-dashboard-content">
                        <button class="panel-close-btn">&times;</button>
                        ${this._buildPanelDashboardHTML(activeData)}
                    </div>
                </div>

                <div id="passive-panel" class="panel panel-passive ${passiveData.pillarBackgroundClass}">
                     <div class="panel-pillar-content">
                         <span class="text-5xl mb-4">${passiveData.pillarIcon}</span>
                         <h3 class="font-serif text-3xl text-brand-dark mb-6">${passiveData.pillarTitle}</h3>
                         <button class="explore-btn" data-target-panel="passive-panel">Jelajahi Pasif &rarr;</button>
                     </div>
                     <div class="panel-dashboard-content">
                         <button class="panel-close-btn">&times;</button>
                         ${this._buildPanelDashboardHTML(passiveData)}
                     </div>
                 </div>
            </div>
        `;
    }

    /**
     * Builds the inner HTML for the expanded dashboard panel.
     */
    _buildPanelDashboardHTML(panelData) {
        let html = `<h2 class="font-serif text-3xl text-brand-dark mb-2">${panelData.dashboardTitle}</h2>`;
        html += `<p class="text-brand-secondary mb-1"><strong>Tujuan Utama:</strong> ${panelData.goal}</p>`;
        html += `<p class="text-brand-secondary mb-1"><strong>Metode:</strong> ${panelData.method}</p>`;
        html += `<p class="text-brand-secondary mb-6"><strong>Contoh:</strong> ${panelData.example}</p>`;
        html += `<hr class="my-6 border-gray-300">`;

        if (panelData.prosCons) {
             html += `<h4 class="font-sans text-lg font-semibold text-brand-dark mb-3">Kelebihan & Kekurangan</h4>`;
            html += this.buildIconCards(panelData.prosCons, 'grid-cols-3');
        }

        html += `<hr class="my-6 border-gray-300">`;

        const twist = panelData.syariahTwist;
        if (twist) {
            html += `<div class="syariah-twist-section mt-6 p-6 bg-brand-light border-l-4 border-brand-accent rounded-r-lg">`;
            html += `<h4 class="font-sans text-xl font-bold text-brand-dark mb-3">${twist.title}</h4>`;
            html += `<p class="font-sans text-brand-dark/90 leading-relaxed mb-4">${twist.mainPoint}</p>`;

            if (twist.subPoints && twist.subPoints.length > 0) {
                 html += `<ul class="list-disc list-inside space-y-1 mb-4 pl-4 font-sans text-brand-dark/90 text-sm leading-relaxed">`;
                 twist.subPoints.forEach(li => html += `<li>${li}</li>`);
                 html += `</ul>`;
            }

            if (twist.expertConcept) {
                 html += this.buildCalloutBox(twist.expertConcept, 'bg-white border-brand-accent/70');
            }
             if (twist.challenge) {
                 html += `<p class="font-sans text-brand-dark/80 text-sm mt-4">${twist.challenge}</p>`;
             }
            html += `</div>`;
        }

        return `<div class="p-8">${html}</div>`;
    }


     // --- HELPER FUNCTIONS (Diadaptasi dari BerandaModule) ---

     buildIconCards(cards, gridClass = 'md:grid-cols-3') {
         const colClass = cards.length === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : gridClass;
         let cardHtml = `<div class="grid ${colClass} gap-4 my-6">`;
         cards.forEach(card => {
             cardHtml += `<div class="bg-gray-50 p-4 rounded-lg text-center border border-gray-200 shadow-sm">
                              <span class="text-3xl">${card.icon}</span>
                              <h5 class="font-semibold text-md text-brand-dark mt-2 mb-1">${card.title}</h5>
                              <p class="text-xs text-brand-dark/80">${card.text}</p>
                          </div>`;
         });
         cardHtml += '</div>';
         return cardHtml;
     }

     buildCalloutBox(item, extraClasses = 'bg-brand-light/60') {
         let iconHtml = item.icon ? `<span class="text-3xl mr-4">${item.icon}</span>` : '';
         return `<div class="${extraClasses} border-l-4 border-brand-accent p-6 my-6 rounded-r-lg shadow-sm">
                     <div class="flex items-center">
                         ${iconHtml}
                         <h5 class="font-semibold text-lg text-brand-dark">${item.title}</h5>
                     </div>
                     <p class="text-brand-dark/90 text-sm mt-2 ${item.icon ? 'pl-11' : ''}">
                         ${item.text}
                     </p>
                 </div>`;
     }
}
