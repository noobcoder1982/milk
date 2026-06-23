
        const { useState, useEffect, useRef, useCallback } = React;

        // Custom SVGs for Brutalist Accents
        const PlusIcon = () => (
            <svg className="w-4 h-4 text-dark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
        );

        const ArrowRight = () => (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
        );

        const ZeroIcon = () => (
            <svg className="w-8 h-8 text-saffron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square">
                <circle cx="12" cy="12" r="10" />
                <line x1="4" y1="20" x2="20" y2="4" />
            </svg>
        );

        const ChaiIcon = () => (
            <svg className="w-8 h-8 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square">
                <path d="M6 3h12l-2 17H8L6 3z" />
                <line x1="7" y1="12" x2="17" y2="12" />
                <path d="M9 1v2M12 0v3M15 1v2" />
            </svg>
        );

        const KadhaiIcon = () => (
            <svg className="w-8 h-8 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square">
                <path d="M2 12a10 10 0 0 0 20 0H2z" />
                <path d="M2 12c-2-1-2-3 0-4M22 12c2-1 2-3 0-4" />
                <path d="M8 8s1-2 0-4M12 8s1-2 0-4M16 8s1-2 0-4" />
            </svg>
        );

        const SpiteIcon = () => (
            <svg className="w-8 h-8 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" strokeLinejoin="miter">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
        );

        const QuoteIcon = () => (
            <svg className="w-8 h-8 text-gold" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
            </svg>
        );

        // Sub-component: BlurTextReveal implements modern, high-end text reveal
        function BlurTextReveal({ text, loaded, delay = 0, splitType = "words", className = "" }) {
            const containerRef = useRef(null);

            useEffect(() => {
                if (!loaded) return;
                const elements = containerRef.current.querySelectorAll('.reveal-item');
                gsap.fromTo(elements, {
                    filter: 'blur(12px)',
                    opacity: 0,
                    y: 20,
                    scale: 0.95
                }, {
                    filter: 'blur(0px)',
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 1.0,
                    stagger: splitType === "chars" ? 0.04 : 0.12,
                    ease: "power3.out",
                    delay: delay
                });
            }, [loaded, delay, splitType]);

            const itemStyle = {
                opacity: 0,
                filter: 'blur(12px)',
                transform: 'translateY(20px) scale(0.95)',
                willChange: 'filter, opacity, transform'
            };

            if (splitType === "chars") {
                const chars = text.split("");
                return (
                    <span ref={containerRef} className={`inline-block ${className}`}>
                        {chars.map((char, idx) => (
                            <span 
                                key={idx} 
                                className="reveal-item inline-block"
                                style={{ 
                                    ...itemStyle, 
                                    display: char === " " ? "inline" : "inline-block", 
                                    minWidth: char === " " ? "0.25em" : "auto" 
                                }}
                            >
                                {char}
                            </span>
                        ))}
                    </span>
                );
            } else {
                const words = text.split(" ");
                return (
                    <span ref={containerRef} className={`inline-block ${className}`}>
                        {words.map((word, idx) => (
                            <span 
                                key={idx} 
                                className="reveal-item inline-block mr-[0.25em]"
                                style={{ ...itemStyle, display: 'inline-block' }}
                            >
                                {word}
                            </span>
                        ))}
                    </span>
                );
            }
        }

        // Sub-component: BlurTextInView implements blur reveal on scroll
        function BlurTextInView({ text, delay = 0, splitType = "words", className = "" }) {
            const containerRef = useRef(null);
            const [inView, setInView] = useState(false);

            useEffect(() => {
                const observer = new IntersectionObserver(([entry]) => {
                    if (entry.isIntersecting) {
                        setInView(true);
                        observer.disconnect();
                    }
                }, { threshold: 0.05 });
                if (containerRef.current) {
                    observer.observe(containerRef.current);
                }
                return () => observer.disconnect();
            }, []);

            useEffect(() => {
                if (!inView) return;
                const elements = containerRef.current.querySelectorAll('.reveal-item');
                gsap.fromTo(elements, {
                    filter: 'blur(8px)',
                    opacity: 0,
                    y: 12,
                    scale: 0.98
                }, {
                    filter: 'blur(0px)',
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.8,
                    stagger: splitType === "chars" ? 0.03 : 0.08,
                    ease: "power2.out",
                    delay: delay
                });
            }, [inView, delay, splitType]);

            const itemStyle = {
                opacity: 0,
                filter: 'blur(8px)',
                transform: 'translateY(12px) scale(0.98)',
                willChange: 'filter, opacity, transform'
            };

            if (splitType === "chars") {
                const chars = text.split("");
                return (
                    <span ref={containerRef} className={`inline-block ${className}`}>
                        {chars.map((char, idx) => (
                            <span 
                                key={idx} 
                                className="reveal-item inline-block"
                                style={{ 
                                    ...itemStyle, 
                                    display: char === " " ? "inline" : "inline-block", 
                                    minWidth: char === " " ? "0.25em" : "auto" 
                                }}
                            >
                                {char}
                            </span>
                        ))}
                    </span>
                );
            } else {
                const words = text.split(" ");
                return (
                    <span ref={containerRef} className={`inline-block ${className}`}>
                        {words.map((word, idx) => (
                            <span 
                                key={idx} 
                                className="reveal-item inline-block mr-[0.25em]"
                                style={{ ...itemStyle, display: 'inline-block' }}
                            >
                                {word}
                            </span>
                        ))}
                    </span>
                );
            }
        }

        // Main Preloader Component with curtain exit split and can progress indicator
        const LoaderCan = () => (
            <svg className="w-10 h-14 text-gold fill-current" viewBox="0 0 24 36" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="6" width="18" height="28" rx="2" stroke="var(--border)" strokeWidth="2.5" fill="var(--card)" />
                <ellipse cx="12" cy="6" rx="9" ry="2.5" stroke="var(--border)" strokeWidth="2.5" fill="var(--gold)" />
                <line x1="3" y1="14" x2="21" y2="14" stroke="var(--border)" strokeWidth="2" />
                <line x1="3" y1="26" x2="21" y2="26" stroke="var(--border)" strokeWidth="2" />
                <text x="12" y="22" textAnchor="middle" fontSize="6.5" fontWeight="900" fill="var(--border)" fontFamily="Noto Sans Devanagari" dy=".3em">दूध</text>
            </svg>
        );

        function Preloader({ loaded, onDone }) {
            const [progress, setProgress] = useState(0);
            const containerRef = useRef(null);

            useEffect(() => {
                let val = 0;
                const interval = setInterval(() => {
                    const increment = val < 40 ? Math.random() * 5 + 3 :
                                      val < 80 ? Math.random() * 4 + 2 :
                                                 Math.random() * 2 + 1;
                    val += increment;
                    if (val >= 100) {
                        val = 100;
                        clearInterval(interval);
                        
                        setTimeout(() => {
                            triggerCurtainSplit();
                        }, 800);
                    }
                    setProgress(Math.min(100, Math.round(val)));
                }, 100);

                return () => clearInterval(interval);
            }, []);

            useEffect(() => {
                document.body.style.overflow = 'hidden';
                return () => {
                    document.body.style.overflow = '';
                };
            }, []);

            const triggerCurtainSplit = () => {
                document.body.style.overflow = ''; // Restore scroll
                onDone(); 

                const tl = gsap.timeline({
                    onComplete: () => {
                        if (containerRef.current) {
                            containerRef.current.style.display = 'none';
                        }
                    }
                });

                // Exit animation: top curtain UP, bottom curtain DOWN
                tl.to(".top-curtain", {
                    yPercent: -100,
                    duration: 1.2,
                    ease: "power4.inOut"
                }, 0);

                tl.to(".bottom-curtain", {
                    yPercent: 100,
                    duration: 1.2,
                    ease: "power4.inOut"
                }, 0);

                // Simultaneously scale up/reveal the hero elements
                gsap.fromTo(".hero-image-box", {
                    opacity: 0,
                    scale: 0.9,
                    y: 40
                }, {
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    duration: 1.2,
                    ease: "power3.out",
                    delay: 0.6
                });

                gsap.fromTo(".hero-hindi-badge", {
                    opacity: 0,
                    scale: 0.5,
                    rotation: -10
                }, {
                    opacity: 1,
                    scale: 1,
                    rotation: 0,
                    duration: 0.8,
                    ease: "back.out(1.7)",
                    delay: 0.6
                });

                gsap.fromTo(".hero-cta-btn", {
                    opacity: 0,
                    y: 30
                }, {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: "power2.out",
                    delay: 1.0
                });

                gsap.fromTo(".hero-tech-grid", {
                    opacity: 0,
                    y: 30
                }, {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: "power2.out",
                    delay: 1.2
                });
            };

            return (
                <div 
                    ref={containerRef}
                    className="preloader-overlay fixed inset-0 z-[9999] flex flex-col justify-between pointer-events-none select-none"
                >
                    {/* TOP CURTAIN */}
                    <div className="top-curtain absolute top-0 left-0 right-0 h-1/2 bg-milk border-b-3 border-dark flex flex-col justify-end items-center overflow-hidden pointer-events-auto transition-colors duration-300">
                        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none"></div>
                        <div className="w-full max-w-[800px] px-8 pb-16 flex flex-col items-center relative z-10">
                            {/* Brand Header */}
                            <div className="w-full flex justify-between items-center border-b-2 border-dark pb-2 mb-8 font-mono text-[10px] font-bold text-muted uppercase tracking-widest">
                                <span>बस दूध • ORIGINAL RAW MILK</span>
                                <span className="text-dark font-bold">[ ESTD. 2026 ]</span>
                            </div>
                        </div>

                        {/* Horizontal conveyor belt track */}
                        <div className="w-full h-16 absolute bottom-0 left-0 right-0 border-t border-dark/10 flex items-end">
                            <div className="w-full h-[3px] bg-dark"></div>
                            <div className="absolute bottom-0 left-0 right-0 h-1 border-b border-dashed border-dark/40"></div>
                            
                            {/* Loader can and progress percentage number moving together */}
                            <div 
                                className="absolute bottom-1.5 flex flex-col items-center transition-all duration-100 ease-out z-20"
                                style={{ left: `${progress}%`, transform: 'translateX(-50%)' }}
                            >
                                {/* Counting number badge */}
                                <div className="font-mono text-[10px] font-black bg-dark text-milk px-1.5 py-0.5 brutal-border shadow-[2px_2px_0px_var(--gold)] mb-1 tabular-nums">
                                    {progress}%
                                </div>
                                <LoaderCan />
                            </div>
                        </div>
                    </div>

                    {/* BOTTOM CURTAIN */}
                    <div className="bottom-curtain absolute bottom-0 left-0 right-0 h-1/2 bg-milk flex flex-col justify-start items-center overflow-hidden pointer-events-auto transition-colors duration-300 border-t-3 border-dark">
                        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none"></div>
                        <div className="w-full max-w-[800px] px-8 pt-12 flex flex-col items-center relative z-10">
                            <span className="font-mono text-[10px] text-muted font-bold uppercase tracking-widest mb-4">
                                {progress === 100 ? "DISPATCH READY FOR SHIPPING" : "SECURE COLD CHAIN LOADING"}
                            </span>
                            
                            {/* Hindi status tag */}
                            <div className="font-hindi text-lg font-black bg-gold text-milk px-4 py-1.5 brutal-border brutal-shadow">
                                {progress === 100 ? "वितरण के लिए तैयार!" : "कैन पैक हो रहे हैं..."}
                            </div>
                        </div>
                    </div>
                </div>
            );
        }

        // Product data (Premium Classics)
        const FLAVORS = {
            plain: {
                id: 'plain',
                name: 'CLASSIC GOLD',
                hindiName: 'बस दूध गोल्ड',
                img: 'assets/images/can_gold.jpg',
                desc_en: 'The essence of pure cow milk. Rich, creamy, and completely unadulterated. Exactly the way milk was meant to be enjoyed. Sourced directly from local green fields.',
                desc_hi: 'ताजा और शुद्ध गाय का दूध। गाढ़ा, मलाईदार और पूरी तरह से मिलावट रहित। जैसा कि प्रकृति ने बनाया था।',
                accentColor: '#c9a227',
                specs: {
                    Volume: { en: '500ml Can', hi: '500ml कैन' },
                    Fat: { en: '3.6% Butterfat', hi: '3.6% वसा (Fat)' },
                    Ingredients: { en: '100% Raw Cow Milk', hi: '100% शुद्ध गाय का दूध' },
                    Temperature: { en: 'Chilled at 4°C', hi: '4°C पर ठंडा' }
                }
            },
            kesar: {
                id: 'kesar',
                name: 'KESAR SAFFRON',
                hindiName: 'केसर दूध',
                img: 'assets/images/can_kesar.jpg',
                desc_en: 'Infused with select strands of authentic Kashmiri saffron. Indulgent, aromatic, and carrying a golden glow of royal tradition mixed with modern dairy purity.',
                desc_hi: 'असली कश्मीरी केसर से भरपूर। मनमोहक सुगंध और शुद्ध पोषण का एक शाही संगम।',
                accentColor: '#8b2020',
                specs: {
                    Volume: { en: '500ml Can', hi: '500ml कैन' },
                    Fat: { en: '3.8% Butterfat', hi: '3.8% वसा (Fat)' },
                    Ingredients: { en: 'Raw Cow Milk, Kashmir Saffron', hi: 'शुद्ध दूध, कश्मीरी केसर' },
                    Temperature: { en: 'Chilled at 4°C', hi: '4°C पर ठंडा' }
                }
            },
            chocolate: {
                id: 'chocolate',
                name: 'BELGIAN CHOCOLATE',
                hindiName: 'चॉकलेट दूध',
                img: 'assets/images/four_cans.jpg',
                desc_en: 'Decadent Belgian cocoa fused with our premium whole milk. A mature chocolate treat that balances sweetness with rich, velvety dark chocolate notes.',
                desc_hi: 'बेल्जियम कोको और प्रीमियम दूध का शानदार मिश्रण। चॉकलेट प्रेमियों के लिए एक अनोखा स्वाद।',
                accentColor: '#5c4033',
                specs: {
                    Volume: { en: '500ml Can', hi: '500ml कैन' },
                    Fat: { en: '3.5% Butterfat', hi: '3.5% वसा (Fat)' },
                    Ingredients: { en: 'Raw Cow Milk, Belgian Cocoa', hi: 'शुद्ध दूध, बेल्जियम कोको' },
                    Temperature: { en: 'Chilled at 4°C', hi: '4°C पर ठंडा' }
                }
            },
            pista: {
                id: 'pista',
                name: 'PISTA PISTACHIO',
                hindiName: 'पिस्ता दूध',
                img: 'assets/images/four_cans.jpg',
                desc_en: 'Real pistachios, crushed and infused into cold milk. Natural green hue, slightly nutty, creamy and incredibly satisfying on a hot afternoon.',
                desc_hi: 'असली पिस्ता के बारीक टुकड़ों से समृद्ध। गर्मियों के लिए एक ऊर्जादायक और स्वादिष्ट विकल्प।',
                accentColor: '#4f7942',
                specs: {
                    Volume: { en: '500ml Can', hi: '500ml कैन' },
                    Fat: { en: '3.6% Butterfat', hi: '3.6% वसा (Fat)' },
                    Ingredients: { en: 'Raw Cow Milk, Crushed Pistachios', hi: 'शुद्ध दूध, पिस्ता के टुकड़े' },
                    Temperature: { en: 'Chilled at 4°C', hi: '4°C पर ठंडा' }
                }
            }
        };

        // Comprehensive Translation Dictionary
        const TRANSLATIONS = {
            en: {
                // Navbar
                story: 'STORY',
                collection: 'COLLECTION',
                specs: 'SPECS',
                order: 'ORDER',
                home: 'HOME',
                getCans: 'GET CANS',
                sourcingInfo: '100% PURE COW MILK',
                chilledInfo: 'CHILLED AT SOURCE',
                
                // Hero
                heroBadge: 'FRESH RAW WHOLE MILK SOURCING',
                heroTitle: 'PURE MILK.',
                heroSubtitle: 'NO BULLSHIT.',
                heroDesc: 'HORMONE-FREE. NO ADDITIVES. DIRECTLY MILKED. COLD-DELIVERED IN HIGH-GRADE ALUMINUM CANS. MILK AS IT WAS INTENDED BY NATURE.',
                discoverFlavors: 'DISCOVER FLAVORS',
                readStory: 'READ STORY',
                techHighlight1: '01. SOURCE',
                techHighlight1Text: '100% REGIONAL FARMS',
                techHighlight2: '02. TEMPERATURE',
                techHighlight2Text: 'DELIVERED AT 4°C',
                techHighlight3: '03. TESTING',
                techHighlight3Text: 'ZERO ANTIBIOTICS',
                fig1Label: 'FIG 01. CLASSIC CAN',
                vol500: '500ML',
                statusFresh: 'STATUS: FRESHLY STOCKED',
                
                // Story Section
                storySub: '[ THE CHRONICLES OF OLD DELHI ]',
                storyTitle: 'The Legend of Sonic',
                storySubtitle: 'Sourced from Grit & Spite',
                ch1Num: 'CHAPTER 01 // ORIGIN',
                ch1Title: 'The Paternal Overhead',
                ch1Text: 'In the labyrinthine streets of Chandni Chowk, survival is not just a grind—it is a lesson in seasonal adaptability and coping with local family drama. For the young milkman known simply as Sonic, the financial survival of his entire household landed squarely on his shoulders at an early age. This was primarily due to the fact that his father chose to dedicate his life to passionately auditing local liquor brands, contributing exactly zero rupees to the family budget.',
                ch1FooterLeft: 'BUDGET CONTRIBUTION: 0.00%',
                ch1FooterRight: 'AUDITING STATUS: ACTIVE',
                
                ch2Num: 'PHASE 02 // SUMMER',
                ch2Title: '45°C Tea Boiler',
                ch2Text: 'To keep the kitchen fires burning, Sonic established a masterclass in street-level operations. In the scorching summers, where pavements literally melted in the 45°C capital heat, he brewed strong, steaming masala chai. Because drinking boiling liquid while the air itself is melting is the Chandni Chowk way of keeping cool.',
                ch2FooterLeft: 'OPERATING TEMP: 45°C',
                ch2FooterRight: 'LIQUID PROFILE: MASALA CHAI',
                
                ch3Num: 'PHASE 03 // WINTER',
                ch3Title: '6°C Charcoal Fires',
                ch3Text: 'As the seasons turned, he pivoted. In the bitter 6°C winter nights of Old Delhi, he set up heavy brass kadhais over charcoal, boiling fresh raw milk to keep local residents warm. If you cannot afford to buy your way out of the winter chill, a searing mug of raw milk is the next best thing.',
                ch3FooterLeft: 'OPERATING TEMP: 6°C',
                ch3FooterRight: 'VESSEL: BRASS KADHAI',
                
                ch4Num: 'SYSTEM 04 // LAUNCH',
                ch4Title: 'The Pure Spite Enterprise',
                ch4Text: 'Tired of major commercial operations selling synthetic dairy compounds, Sonic launched बस दूध out of sheer spite. It was built on a simple promise: milk as it was meant to be enjoyed. 100% raw, cold-delivered in rapid-cooling aluminum canisters, with no synthetic additives, no compromise, and absolutely zero paternal assistance.',
                ch4FooterLeft: 'DAIRY INTEGRITY: 100% RAW',
                ch4FooterRight: 'COMPROMISE LEVEL: ABSOLUTE ZERO',
                
                quoteText: '"If the city\'s dairies are going to sell diluted starch water, then the milk we brew must be pure enough to shield our neighbors."',
                quoteAuthor: '— Sonic, Founder of बस दूध',
                
                storyFooterLeft: 'FOUNDER STUDY: BD-02-SONIC',
                storyFooterRight: 'ORIGIN: CHANDNI CHOWK, DELHI',
                
                // Collection
                collectionSub: 'PREMIUM CLASSICS',
                collectionTitle: 'THE FLAVOR GRID',
                collectionDesc: 'Four core flavors sourced under raw purity standards. Select a flavor to customize your order.',
                selectedLabel: 'SELECTED',
                availableLabel: 'AVAILABLE',
                containerLabel: 'CONTAINER:',
                butterfatLabel: 'BUTTERFAT:',
                ingredientsLabel: 'INGREDIENTS:',
                orderBtnText: 'ORDER CAN',
                
                // Manifesto
                manifestoSub: 'PRINT MEDIA ADVERTISEMENT',
                manifestoTitle: 'UNFILTERED DESIGN.',
                manifestoSubtitle: 'SHUDH DOODH.',
                manifestoDesc: 'Extreme typography standards meet raw Indian dairy farming. We strip away the unnecessary branding fluff, marketing lies, and colorful cow drawings. What remains is बस दूध.',
                manifestoPoint1: 'NO MILK POWDER INFUSIONS',
                manifestoPoint2: 'NO SYNTHETIC EMULSIFIERS',
                manifestoPoint3: 'HIGH THERMAL CONDUCTIVITY ALUMINUM CANS FOR RAPID CHILLING',
                manifestoRef: 'AD DESIGN REF: BD-401',
                
                // Specs Section
                specsSub: 'RAW PARAMETERS',
                specsTitle: 'TECHNICAL ANALYSIS',
                figA: 'FIGURE A // COMPILATION',
                figATitle: 'CAN PACKAGING STRUCTURE',
                figADesc: 'Hermetically sealed aluminum canister preserves milk at 4°C, preventing bacterial growth and maintaining farm freshness without chemical stabilizers.',
                compositionTitle: 'NUTRITIONAL SPECS (PER 100ML)',
                complianceTitle: 'CHEMICAL LAB COMPLIANCE',
                figB: 'FIGURE B // VECTOR',
                figBTitle: 'THE RAW LOGO IDENTITY',
                figBDesc: 'Brutalist type systems represent our raw dairy philosophy. We do not hide behind fancy carton graphics. Purity is absolute.',
                
                // Order Section
                orderTitle: 'ORDER PURE MILK',
                orderSub: 'DIRECT DOORSTEP DISPATCH WITHIN 4 HOURS OF MILKING',
                labelFlavor: '1. SELECT MILK FLAVOR PROFILE',
                labelQuantity: '2. CHOOSE CONTAINER QUANTITY (500ML CANS)',
                labelName: '3. RECIPIENT NAME',
                labelAddress: '4. DISPATCH ADDRESS',
                labelPriceUnit: 'UNIT PRICE (500ML CAN):',
                labelQty: 'QUANTITY:',
                labelInvoiceTotal: 'TOTAL INVOICE (SHIPPING INCLUDED):',
                placeholderName: 'ENTER NAME',
                placeholderAddress: 'ENTER DELIVERY LOCATION',
                btnPlaceOrder: 'PLACE ORDER NOW',
                invoiceTitle: 'DELIVERY INVOICE',
                invoiceSub: 'COLD-CHAIN DISPATCH VERIFIED',
                shippingLabel: 'SHIPPING:',
                shippingValue: 'FREE COLD DELIVERY',
                dispatchTime: 'EST. DISPATCH: 4 HOURS',
                verifiedStamp: 'DISPATCH OK',
                
                // Footer
                footerDesc: 'INDEPENDENT RAW DAIRY STANDARD. BRANDING MINIMALISM. UNFILTERED AND RAW VALUE. ALL REGISTERED DESIGNS PROTECTED UNDER PATENT 2026.',
                footerContactTitle: 'DIRECT CONTACT DETAILS',
                footerAddressLabel: 'OFFICE: BAS DOODH HQ, SECTOR-5, GURUGRAM',
                footerPurityGuarantee: 'NO ANTIBIOTICS. NO HORMONES. 100% REGIONAL LACTATION SOURCING.',
                footerRights: '© 2026 BAS DOODH CORPORATION. ALL RIGHTS RESERVED.'
            },
            hi: {
                // Navbar
                story: 'कहानी',
                collection: 'कलेक्शन',
                specs: 'विवरण',
                order: 'ऑर्डर करें',
                home: 'होम',
                getCans: 'कैन प्राप्त करें',
                sourcingInfo: '100% शुद्ध गाय का दूध',
                chilledInfo: 'तुरंत ठंडा किया गया',
                
                // Hero
                heroBadge: 'ताजा शुद्ध दूध सीधे फार्म से',
                heroTitle: 'शुद्ध दूध।',
                heroSubtitle: 'कोई बकवास नहीं।',
                heroDesc: 'हॉर्मोन-मुक्त। कोई मिलावट नहीं। सीधे दुहा हुआ। उच्च श्रेणी के एल्युमिनियम कैन में ठंडा वितरित। जैसा कि प्रकृति का इरादा था।',
                discoverFlavors: 'फ्लेवर देखें',
                readStory: 'कहानी पढ़ें',
                techHighlight1: '01. स्रोत',
                techHighlight1Text: '100% स्थानीय डेयरी फार्म',
                techHighlight2: '02. तापमान',
                techHighlight2Text: '4°C पर ठंडी डिलीवरी',
                techHighlight3: '03. परीक्षण',
                techHighlight3Text: 'एंटीबायोटिक रहित',
                fig1Label: 'चित्र 01. क्लासिक कैन',
                vol500: '500ML',
                statusFresh: 'स्थिति: ताज़ा स्टॉक उपलब्ध',
                
                // Story Section
                storySub: '[ पुरानी दिल्ली की अमर दास्तान ]',
                storyTitle: 'सोनिक की कहानी',
                storySubtitle: 'दृढ़ संकल्प और संघर्ष से प्रेरित',
                ch1Num: 'अध्याय 01 // उत्पत्ति',
                ch1Title: 'पारिवारिक बोझ',
                ch1Text: 'चांदनी चौक की तंग गलियों में, जीवित रहना केवल एक संघर्ष नहीं है—यह मौसम के अनुसार खुद को ढालने और पारिवारिक परिस्थितियों से निपटने का सबक है। सोनिक के लिए, पूरे परिवार का भरण-पोषण कम उम्र में ही उसके कंधों पर आ गया। इसका मुख्य कारण यह था कि उसके पिता ने स्थानीय शराब ब्रांडों के निरीक्षण में अपना जीवन समर्पित कर दिया, जिससे पारिवारिक खर्च में उनका योगदान शून्य रहा।',
                ch1FooterLeft: 'बजट योगदान: 0.00%',
                ch1FooterRight: 'निरीक्षण स्थिति: सक्रिय',
                
                ch2Num: 'चरण 02 // गर्मी',
                ch2Title: '45°C पर चाय',
                ch2Text: 'घर का चूल्हा जलता रहे, इसके लिए सोनिक ने सड़क पर चाय का काम शुरू किया। दिल्ली की तपती 45°C गर्मी में, जहां सड़कें पिघल जाती थीं, वह कड़क मसाला चाय बनाता था। क्योंकि जब हवा खुद गर्म हो, तब खौलती हुई चाय पीना ही पुरानी दिल्ली का कूल रहने का तरीका है।',
                ch2FooterLeft: 'कार्य तापमान: 45°C',
                ch2FooterRight: 'उत्पाद: मसाला चाय',
                
                ch3Num: 'चरण 03 // सर्दी',
                ch3Title: '6°C पर कोयले की आंच',
                ch3Text: 'मौसम बदलते ही वह अपनी रणनीति बदल लेता था। पुरानी दिल्ली की कड़ाके की 6°C सर्दियों की रातों में, वह कोयले की आंच पर पीतल की भारी कड़ाही चढ़ाता था, और ताज़ा दूध उबालकर लोगों को गर्माहट देता था। ठंड से बचने का इससे सस्ता और बेहतर उपाय कोई और नहीं हो सकता।',
                ch3FooterLeft: 'कार्य तापमान: 6°C',
                ch3FooterRight: 'बर्तन: पीतल की कड़ाही',
                
                ch4Num: 'प्रणाली 04 // शुभारंभ',
                ch4Title: 'सच्चा और शुद्ध संकल्प',
                ch4Text: 'बड़ी डेयरी कंपनियों के नकली & मिलावटी दूध से तंग आकर, सोनिक ने \'बस दूध\' की शुरुआत की। यह एक सरल वादे पर बना है: दूध वैसा ही जैसा होना चाहिए। 100% शुद्ध, तुरंत ठंडा होने वाले एल्युमिनियम कैन में डिलीवर, कोई मिलावट नहीं, कोई समझौता नहीं, और पिता की ओर से शून्य मदद।',
                ch4FooterLeft: 'दूध की शुद्धता: 100% कच्चा',
                ch4FooterRight: 'समझौता स्तर: बिल्कुल शून्य',
                
                quoteText: '"अगर शहर की डेयरियां स्टार्च मिला पानी बेचने जा रही हैं, तो हमारा दूध इतना शुद्ध होना चाहिए कि हमारे पड़ोसियों की सेहत की रक्षा कर सके।"',
                quoteAuthor: '— सोनिक, संस्थापक - बस दूध',
                
                storyFooterLeft: 'संस्थापक अध्ययन: BD-02-SONIC',
                storyFooterRight: 'मूल स्थान: चांदनी चौक, दिल्ली',
                
                // Collection
                collectionSub: 'प्रीमियम क्लासिक्स',
                collectionTitle: 'फ्लेवर ग्रिड',
                collectionDesc: 'शुद्धता के मानकों पर तैयार चार मुख्य फ्लेवर। अपना ऑर्डर अनुकूलित करने के लिए फ्लेवर चुनें।',
                selectedLabel: 'चयनित',
                availableLabel: 'उपलब्ध',
                containerLabel: 'कंटेनर:',
                butterfatLabel: 'वसा (Fat):',
                ingredientsLabel: 'सामग्री:',
                orderBtnText: 'कैन ऑर्डर करें',
                
                // Manifesto
                manifestoSub: 'प्रिंट मीडिया विज्ञापन',
                manifestoTitle: 'बिना फ़िल्टर डिज़ाइन।',
                manifestoSubtitle: 'शुद्ध दूध।',
                manifestoDesc: 'असाधारण टाइपोग्राफी और विशुद्ध भारतीय डेयरी फार्मिंग का मेल। हम फालतू की ब्रांडिंग, मार्केटिंग झूठ और गायों के रंगीन चित्रों को दूर करते हैं। जो बचता है वह है बस दूध।',
                manifestoPoint1: 'कोई मिल्क पाउडर मिलावट नहीं',
                manifestoPoint2: 'कोई रासायनिक मिलावट नहीं',
                manifestoPoint3: 'तेजी से ठंडा करने के लिए थर्मल एल्युमिनियम कैन',
                manifestoRef: 'विज्ञापन संदर्भ: BD-401',
                
                // Specs Section
                specsSub: 'शुद्धता के मानक',
                specsTitle: 'तकनीकी विश्लेषण',
                figA: 'चित्र ए // संकलन',
                figATitle: 'कैन पैकेजिंग संरचना',
                figADesc: 'वायुरोधी एल्युमिनियम कैन दूध को 4°C पर सुरक्षित रखता है, जिससे बिना किसी रासायनिक स्टेबलाइजर के फार्म जैसी ताज़गी बनी रहती है।',
                compositionTitle: 'पोषण संबंधी विवरण (प्रति 100ml)',
                complianceTitle: 'रासायनिक प्रयोगशाला परीक्षण रिपोर्ट',
                figB: 'चित्र बी // वेक्टर',
                figBTitle: 'ब्रांड लोगो पहचान',
                figBDesc: 'ब्रूटलिस्ट डिज़ाइन हमारी शुद्ध डेयरी दर्शन को दर्शाता है। हम फैंसी कार्टन ग्राफिक्स के पीछे नहीं छिपते। शुद्धता ही हमारी पहचान है।',
                
                // Order Section
                orderTitle: 'ताज़ा दूध ऑर्डर करें',
                orderSub: 'दुहने के 4 घंटे के भीतर सीधे आपके द्वार पर डिलीवरी',
                labelFlavor: '1. दूध का फ्लेवर चुनें',
                labelQuantity: '2. कैन की मात्रा चुनें (500ml कैन)',
                labelName: '3. प्राप्तकर्ता का नाम',
                labelAddress: '4. डिलीवरी का पता',
                labelPriceUnit: 'प्रति कैन मूल्य (500ml):',
                labelQty: 'मात्रा:',
                labelInvoiceTotal: 'कुल देय राशि (शिपिंग सहित):',
                placeholderName: 'अपना नाम दर्ज करें',
                placeholderAddress: 'डिलीवरी का पता दर्ज करें',
                btnPlaceOrder: 'अभी ऑर्डर करें',
                invoiceTitle: 'डिलीवरी चालान',
                invoiceSub: 'कोल्ड-चेन डिलीवरी सत्यापित',
                shippingLabel: 'शिपिंग:',
                shippingValue: 'मुफ़्त कोल्ड डिलीवरी',
                dispatchTime: 'अनुमानित समय: 4 घंटे',
                verifiedStamp: 'सत्यापित',
                
                // Footer
                footerDesc: 'स्वतंत्र रॉ डेयरी मानक। ब्रांडिंग में न्यूनतमवाद। शुद्ध और स्पष्ट मूल्य। सभी पंजीकृत डिजाइन पेटेंट 2026 के तहत सुरक्षित हैं।',
                footerContactTitle: 'सीधा संपर्क विवरण',
                footerAddressLabel: 'कार्यालय: बस दूध मुख्यालय, सेक्टर-5, गुरुग्राम',
                footerPurityGuarantee: 'कोई एंटीबायोटिक्स नहीं। कोई हार्मोन नहीं। 100% क्षेत्रीय दुग्ध उत्पादन स्रोत।',
                footerRights: '© 2026 बस दूध कॉर्पोरेशन। सर्वाधिकार सुरक्षित।'
            }
        };

        // Redesigned Static Product Specifications Section Component (Minimal Swiss Brutalist)
        function SpecificationsSection({ lang, t }) {
            return (
                <section id="specifications" className="py-20 brutal-border-b bg-card">
                    <div className="max-w-[1400px] mx-auto px-4 md:px-8">
                        <div className="mb-16 border-b-3 border-dark pb-6 text-center">
                            <span className="font-mono text-xs uppercase tracking-widest text-gold block mb-2">{t.specsSub}</span>
                            <h2 className="font-sans text-5xl md:text-7xl font-black text-dark tracking-tighter leading-none">{t.specsTitle}</h2>
                        </div>

                        {/* Three-column Brutalist Print Layout */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
                            
                            {/* COLUMN 1: PACKAGING ANATOMY */}
                            <div className="brutal-border border-dark p-6 bg-milk shadow-brutal flex flex-col justify-between h-full">
                                <div>
                                    <div className="font-mono text-[10px] text-muted mb-4 pb-2 border-b border-dark/10 uppercase tracking-widest font-bold">
                                        {t.figA}
                                    </div>
                                    <div className="border-2 border-dark bg-card p-4 flex items-center justify-center h-80 overflow-hidden brutal-shadow mb-6 relative">
                                        <div className="absolute inset-0 dot-matrix opacity-10 pointer-events-none"></div>
                                        <img 
                                            src="assets/images/can_back.jpg" 
                                            alt="Can Packaging Back Label" 
                                            className="h-full object-contain object-center z-10 hover:scale-105 transition-transform duration-300"
                                        />
                                    </div>
                                </div>
                                <div className="border-t border-dark/20 pt-4">
                                    <h4 className="font-mono text-xs font-bold text-dark uppercase mb-2">{t.figATitle}</h4>
                                    <p className="font-sans text-xs text-muted leading-relaxed">
                                        {t.figADesc}
                                    </p>
                                </div>
                            </div>

                            {/* COLUMN 2: LAB DATA & PURITY ASSURANCE */}
                            <div className="brutal-border border-dark p-6 bg-milk shadow-brutal flex flex-col justify-between h-full">
                                <div>
                                    <div className="font-mono text-[10px] text-muted mb-4 pb-2 border-b border-dark/10 uppercase tracking-widest font-bold">
                                        {t.compositionTitle}
                                    </div>
                                    
                                    {/* Nutrition table */}
                                    <div className="bg-card brutal-border border-dark mb-6 overflow-hidden">
                                        <table className="w-full font-mono text-xs divide-y divide-dark">
                                            <tbody>
                                                <tr className="bg-milk/30"><td className="p-3 font-bold border-r border-dark">{lang === 'en' ? 'ENERGY' : 'ऊर्जा'}</td><td className="p-3 text-right">67 KCAL</td></tr>
                                                <tr><td className="p-3 font-bold border-r border-dark">{lang === 'en' ? 'PROTEIN' : 'प्रोटीन'}</td><td className="p-3 text-right">3.2 G</td></tr>
                                                <tr className="bg-milk/30"><td className="p-3 font-bold border-r-2 border-dark">{lang === 'en' ? 'CARBOHYDRATE' : 'कार्बोहाइड्रेट'}</td><td className="p-3 text-right">4.7 G</td></tr>
                                                <tr><td className="p-3 font-bold border-r-2 border-dark">{lang === 'en' ? 'TOTAL BUTTERFAT' : 'कुल वसा (Fat)'}</td><td className="p-3 text-right">3.6 G</td></tr>
                                                <tr className="bg-milk/30"><td className="p-3 font-bold border-r-2 border-dark">{lang === 'en' ? 'CALCIUM' : 'कैल्शियम'}</td><td className="p-3 text-right">120 MG</td></tr>
                                            </tbody>
                                        </table>
                                    </div>

                                    {/* Purity list */}
                                    <div className="bg-card brutal-border border-dark overflow-hidden">
                                        <div className="bg-dark text-milk font-mono text-[10px] font-bold p-2 text-center uppercase tracking-wider">
                                            {t.complianceTitle}
                                        </div>
                                        <table className="w-full font-mono text-[10px] divide-y divide-dark">
                                            <tbody>
                                                <tr><td className="p-2 border-r border-dark">{lang === 'en' ? 'SYNTHETIC HORMONES' : 'कृत्रिम हॉर्मोन'}</td><td className="p-2 text-right text-saffron font-bold">0.00% / {lang === 'en' ? 'ABSENT' : 'अनुपस्थित'}</td></tr>
                                                <tr className="bg-milk/30"><td className="p-2 border-r border-dark">{lang === 'en' ? 'ADDED ANTIBIOTICS' : 'एंटीबायोटिक्स'}</td><td className="p-2 text-right text-saffron font-bold">0.00% / {lang === 'en' ? 'ABSENT' : 'अनुपस्थित'}</td></tr>
                                                <tr><td className="p-2 border-r border-dark">{lang === 'en' ? 'CHEMICAL EMULSIFIERS' : 'रासायनिक मिलावट'}</td><td className="p-2 text-right text-saffron font-bold">0.00% / {lang === 'en' ? 'ABSENT' : 'अनुपस्थित'}</td></tr>
                                                <tr className="bg-milk/30"><td className="p-2 border-r border-dark">{lang === 'en' ? 'PRESERVATIVES' : 'परिरक्षक (Preservatives)'}</td><td className="p-2 text-right text-saffron font-bold">0.00% / {lang === 'en' ? 'ABSENT' : 'अनुपस्थित'}</td></tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>

                            {/* COLUMN 3: MONOGRAM LOCKUP & DESIGN */}
                            <div className="brutal-border border-dark p-6 bg-milk shadow-brutal flex flex-col justify-between h-full">
                                <div>
                                    <div className="font-mono text-[10px] text-muted mb-4 pb-2 border-b border-dark/10 uppercase tracking-widest font-bold">
                                        {t.figB}
                                    </div>
                                    <div className="border-2 border-dark bg-card p-4 flex items-center justify-center h-80 overflow-hidden brutal-shadow mb-6 relative">
                                        <div className="absolute inset-0 dot-matrix opacity-10 pointer-events-none"></div>
                                        <img 
                                            src="assets/images/logo_assets.jpg" 
                                            alt="Brand Monogram logo assets" 
                                            className="h-full object-contain object-center z-10 hover:scale-105 transition-transform duration-300"
                                        />
                                    </div>
                                </div>
                                <div className="border-t border-dark/20 pt-4">
                                    <h4 className="font-mono text-xs font-bold text-dark uppercase mb-2">{t.figBTitle}</h4>
                                    <p className="font-sans text-xs text-muted leading-relaxed">
                                        {t.figBDesc}
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>
            );
        }

        // Main App Component
        function App() {
            const [loaded, setLoaded] = useState(false);
            const [orderQty, setOrderQty] = useState(2);
            const [orderFlavor, setOrderFlavor] = useState('plain');
            const [lang, setLang] = useState('en');
            const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
            const [navState, setNavState] = useState('floating'); // 'floating' | 'scaling' | 'sticky'
            const [activeSection, setActiveSection] = useState('home');

            const handleDone = useCallback(() => setLoaded(true), []);

            // Apply theme toggle classes on document context
            useEffect(() => {
                if (theme === 'dark') {
                    document.documentElement.classList.add('dark-mode');
                    document.body.classList.add('dark-mode');
                } else {
                    document.documentElement.classList.remove('dark-mode');
                    document.body.classList.remove('dark-mode');
                }
                localStorage.setItem('theme', theme);
            }, [theme]);

            // Unified scroll listener for Sticky Navbar transition and Scrollspy
            useEffect(() => {
                const handleScroll = () => {
                    const sy = window.scrollY;
                    
                    // 1. Navbar Position state switching
                    if (sy < 50) {
                        setNavState('floating');
                    } else if (sy < 150) {
                        setNavState('scaling');
                    } else {
                        setNavState('sticky');
                    }

                    // 2. Scrollspy active link detection
                    const sections = ['home', 'story', 'collection', 'specifications', 'order'];
                    const scrollPos = sy + 250; // offset
                    for (const section of sections) {
                        const el = document.getElementById(section);
                        if (el) {
                            const top = el.offsetTop;
                            const height = el.offsetHeight;
                            if (scrollPos >= top && scrollPos < top + height) {
                                setActiveSection(section);
                                break;
                            }
                        }
                    }
                };

                window.addEventListener('scroll', handleScroll);
                // Trigger once on mount
                handleScroll();
                return () => window.removeEventListener('scroll', handleScroll);
            }, []);

            const t = TRANSLATIONS[lang];

            const marqueeTexts = lang === 'en' 
                ? ['100% PURE COW MILK', 'HORMONE FREE', 'ZERO ADDITIVES', 'COLD DELIVERY', 'LOCAL DAIRY FARMING', 'बस दूध']
                : ['100% शुद्ध दूध', 'हॉर्मोन रहित', 'मिलावट रहित', 'कोल्ड-चेन डिलीवरी', 'स्थानीय डेयरी', 'बस दूध'];

            return (
                <>
                    <Preloader loaded={loaded} onDone={handleDone} />
                    
                    <div className={`main-content ${loaded ? 'visible' : ''} bg-milk min-h-screen text-dark flex flex-col`}>
                        
                        {/* REDESIGNED FLOATING & STICKY DOCK NAV BAR */}
                        <nav className={`fixed z-50 bg-milk text-dark transition-all duration-300 ease-out flex items-stretch h-14 md:h-16 justify-between select-none ${
                            navState === 'floating'
                                ? 'top-4 md:top-6 left-4 right-4 md:left-8 md:right-8 border-3 border-dark brutal-shadow scale-100'
                                : navState === 'scaling'
                                ? 'top-2 md:top-3 left-6 right-6 md:left-10 md:right-10 border-3 border-dark brutal-shadow scale-95 opacity-95'
                                : 'top-0 left-0 right-0 w-full border-b-3 border-dark border-t-0 border-l-0 border-r-0 shadow-none scale-100'
                        }`}>
                            {/* Brand Column */}
                            <div className="flex items-center px-4 md:px-6 brutal-border-r bg-gold text-milk font-black">
                                <a href="#home" className="font-hindi text-2.5xl md:text-3xl tracking-tighter hover:scale-105 transition-transform flex items-center gap-2">
                                    बस दूध
                                </a>
                            </div>

                            {/* Nav Links Grid (Scrollspy Highlights) */}
                            <div className="hidden md:flex flex-grow divide-x-3 divide-dark font-mono text-xs font-bold uppercase items-stretch">
                                <a href="#home" className={`flex items-center justify-center px-6 transition-all duration-150 ${activeSection === 'home' ? 'bg-dark text-milk' : 'hover:bg-dark hover:text-milk'}`}>{t.home}</a>
                                <a href="#story" className={`flex items-center justify-center px-6 transition-all duration-150 ${activeSection === 'story' ? 'bg-dark text-milk' : 'hover:bg-dark hover:text-milk'}`}>{t.story}</a>
                                <a href="#collection" className={`flex items-center justify-center px-6 transition-all duration-150 ${activeSection === 'collection' ? 'bg-dark text-milk' : 'hover:bg-dark hover:text-milk'}`}>{t.collection}</a>
                                <a href="#specifications" className={`flex items-center justify-center px-6 transition-all duration-150 ${activeSection === 'specifications' ? 'bg-dark text-milk' : 'hover:bg-dark hover:text-milk'}`}>{t.specs}</a>
                                <a href="#order" className={`flex items-center justify-center px-6 transition-all duration-150 ${activeSection === 'order' ? 'bg-dark text-milk' : 'hover:bg-dark hover:text-milk'}`}>{t.order}</a>
                            </div>
 
                            {/* Control Panels: Theme + Lang Switcher + CTA */}
                            <div className="flex items-stretch divide-x-3 divide-dark">
                                {/* Theme Switcher Toggle */}
                                <button 
                                    onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                                    className="flex items-center justify-center px-4 hover:bg-dark hover:text-milk transition-colors font-mono text-base font-bold cursor-pointer"
                                    title="Toggle Light/Dark Theme"
                                >
                                    {theme === 'light' ? '☀' : '☾'}
                                </button>

                                {/* Tactile Bilingual Language Toggle */}
                                <div className="flex items-center px-3 bg-milk select-none">
                                    <button 
                                        onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
                                        className="relative flex items-center bg-card brutal-border border-dark text-xs font-mono font-bold p-1 rounded-none cursor-pointer overflow-hidden shadow-[2px_2px_0px_var(--border)] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_var(--border)] active:translate-y-[1px] active:shadow-[1px_1px_0px_var(--border)] transition-all"
                                    >
                                        <span className={`px-2 py-0.5 transition-colors ${lang === 'en' ? 'bg-dark text-milk' : 'text-dark'}`}>A</span>
                                        <span className="text-dark/30 font-light mx-0.5 select-none">|</span>
                                        <span className={`px-2 py-0.5 font-hindi text-xs transition-colors ${lang === 'hi' ? 'bg-dark text-milk' : 'text-dark'}`}>अ</span>
                                    </button>
                                </div>

                                {/* Sourcing info (Desktop only) */}
                                <div className="hidden lg:flex items-center px-6 font-mono text-[9px] font-bold text-muted uppercase tracking-widest divide-x-2 divide-dark gap-3">
                                    <span className="text-dark">{t.sourcingInfo}</span>
                                    <span className="pl-3 text-gold">{t.chilledInfo}</span>
                                </div>
 
                                {/* Header CTA Action Button */}
                                <div className="flex items-stretch bg-dark text-milk">
                                    <a href="#order" className="flex items-center justify-center px-6 font-mono text-xs font-bold uppercase hover:bg-gold hover:text-dark transition-all duration-150 gap-2">
                                        {t.getCans} <ArrowRight />
                                    </a>
                                </div>
                            </div>
                        </nav>
 
                        {/* HERO SECTION */}
                        <section id="home" className="pt-28 md:pt-36 pb-16 damascus-bg brutal-border-b text-milk relative overflow-hidden">
                            <div className="max-w-[1400px] mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0">
                                {/* Hero Left Text */}
                                <div className="lg:col-span-7 flex flex-col justify-center lg:pr-12 py-8">
                                    <div className="inline-flex items-center gap-3 bg-milk text-dark px-3 py-1.5 font-mono text-xs tracking-widest uppercase mb-6 w-fit brutal-shadow-gold border-3 border-dark">
                                        <PlusIcon /> {t.heroBadge}
                                    </div>
                                    
                                    <h1 className="font-sans text-6xl md:text-[8rem] font-black leading-none tracking-tighter mb-4 text-milk select-none">
                                        <BlurTextReveal text={t.heroTitle} loaded={loaded} delay={0.2} splitType="chars" />
                                    </h1>
                                    <div className="flex flex-wrap items-center gap-4 mb-6">
                                        <h1 className="font-sans text-5xl md:text-7xl font-black tracking-tight text-milk uppercase">
                                            <BlurTextReveal text={t.heroSubtitle} loaded={loaded} delay={0.6} splitType="chars" />
                                        </h1>
                                        <span className="font-hindi text-4xl md:text-6xl font-black px-4 py-2 bg-gold text-milk brutal-border brutal-shadow opacity-0 hero-hindi-badge">बस दूध</span>
                                    </div>
                                    
                                    <p className="font-mono text-sm md:text-base uppercase tracking-wider text-milk/70 mb-8 max-w-xl leading-relaxed">
                                        <BlurTextReveal text={t.heroDesc} loaded={loaded} delay={1.0} splitType="words" />
                                    </p>
 
                                    <div className="flex flex-wrap gap-4 mb-10 hero-cta-btn opacity-0">
                                        <a href="#collection" className="brutal-btn-gold px-6 py-4 text-base md:text-lg">
                                            {t.discoverFlavors} <ArrowRight />
                                        </a>
                                        <a href="#story" className="brutal-btn px-6 py-4 text-base md:text-lg bg-milk text-dark">
                                            {t.readStory}
                                        </a>
                                    </div>
 
                                    {/* Tech Highlights Grid */}
                                    <div className="grid grid-cols-3 brutal-border border-white divide-x-3 divide-white font-mono text-[10px] md:text-xs text-center bg-dark text-milk brutal-shadow-gold hero-tech-grid opacity-0">
                                        <div className="p-3">
                                            <div className="font-bold text-gold">{t.techHighlight1}</div>
                                            <div>{t.techHighlight1Text}</div>
                                        </div>
                                        <div className="p-3">
                                            <div className="font-bold text-gold">{t.techHighlight2}</div>
                                            <div>{t.techHighlight2Text}</div>
                                        </div>
                                        <div className="p-3">
                                            <div className="font-bold text-gold">{t.techHighlight3}</div>
                                            <div>{t.techHighlight3Text}</div>
                                        </div>
                                    </div>
                                </div>
 
                                {/* Hero Right Image */}
                                <div className="lg:col-span-5 flex justify-center items-center lg:pl-8 lg:border-l-3 lg:border-white/20 py-8">
                                    <div className="w-full max-w-[420px] bg-dark brutal-border border-white brutal-shadow-lg-gold p-6 relative text-milk hero-image-box opacity-0">
                                        <div className="absolute top-4 left-4 z-10 font-mono text-[10px] bg-milk text-dark px-2 py-0.5 brutal-border border-dark">
                                            {t.fig1Label}
                                        </div>
                                        <div className="absolute top-4 right-4 z-10 font-mono text-[10px] bg-gold text-dark px-2 py-0.5 brutal-border border-dark font-bold brutal-shadow">
                                            {t.vol500}
                                        </div>
                                        
                                        <div className="w-full h-[380px] md:h-[450px] overflow-hidden brutal-border border-white mb-4 bg-dark relative flex items-center justify-center">
                                            <div className="absolute inset-0 dot-matrix opacity-10 pointer-events-none"></div>
                                            <img 
                                                src="assets/images/can_gold.jpg" 
                                                alt="Bas Doodh Can Classic Gold" 
                                                className="w-full h-full object-cover object-center"
                                            />
                                        </div>
                                        
                                        <div className="border-t-3 border-white pt-3 flex justify-between items-center font-mono text-xs">
                                            <span className="font-bold">BAS DOODH® ORIGINAL</span>
                                            <span className="text-gold">{t.statusFresh}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
 
                        {/* FOUNDER'S STORY SECTION (BENTO GRID WITH ICONOGRAPHY) */}
                        <section id="story" className="min-h-screen py-24 brutal-border-b bg-milk relative text-dark flex flex-col justify-center">
                            <div className="absolute inset-0 grid-bg opacity-[0.06] pointer-events-none"></div>
                            
                            <div className="max-w-[1200px] mx-auto px-4 md:px-8 relative z-10">
                                <div className="text-center mb-16">
                                    <div className="font-mono text-xs uppercase tracking-widest text-gold mb-4 font-bold">
                                        {t.storySub}
                                    </div>
                                    
                                    <h2 className="font-cinematic text-5xl md:text-7xl font-bold tracking-tight text-dark mb-4 italic leading-none">
                                        <BlurTextInView text={t.storyTitle} splitType="words" />
                                    </h2>
                                    <h3 className="font-sans text-lg md:text-xl uppercase font-black tracking-widest text-muted">
                                        <BlurTextInView text={t.storySubtitle} splitType="words" />
                                    </h3>
                                </div>

                                {/* BENTO GRID */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                                    
                                    {/* CARD 1: Paternal Overhead (Spans 2 columns on desktop) */}
                                    <div className="bg-card brutal-border border-dark p-6 md:p-8 brutal-shadow relative flex flex-col justify-between md:col-span-2 min-h-[300px]">
                                        <div className="absolute inset-0 dot-matrix opacity-5 pointer-events-none"></div>
                                        <div>
                                            <div className="flex justify-between items-start mb-6">
                                                <span className="font-mono text-xs font-bold text-muted bg-milk px-2.5 py-1 brutal-border border-dark/20 uppercase">
                                                    {t.ch1Num}
                                                </span>
                                                <ZeroIcon />
                                            </div>
                                            <h4 className="font-cinematic text-3xl font-bold text-dark mb-4 italic">
                                                <BlurTextInView text={t.ch1Title} splitType="words" />
                                            </h4>
                                            <p className="font-sans text-sm md:text-base text-muted leading-relaxed font-normal">
                                                <BlurTextInView text={t.ch1Text} />
                                            </p>
                                        </div>
                                        <div className="border-t border-dark/10 pt-4 mt-6 flex justify-between font-mono text-[10px] text-muted font-bold">
                                            <span>{t.ch1FooterLeft}</span>
                                            <span>{t.ch1FooterRight}</span>
                                        </div>
                                    </div>

                                    {/* CARD 2: Summer Chai Ops (Spans 1 column) */}
                                    <div className="bg-card brutal-border border-dark p-6 md:p-8 brutal-shadow relative flex flex-col justify-between min-h-[300px]">
                                        <div className="absolute inset-0 dot-matrix opacity-5 pointer-events-none"></div>
                                        <div>
                                            <div className="flex justify-between items-start mb-6">
                                                <span className="font-mono text-xs font-bold text-muted bg-milk px-2.5 py-1 brutal-border border-dark/20 uppercase">
                                                    {t.ch2Num}
                                                </span>
                                                <ChaiIcon />
                                            </div>
                                            <h4 className="font-cinematic text-3xl font-bold text-dark mb-4 italic">
                                                <BlurTextInView text={t.ch2Title} splitType="words" />
                                            </h4>
                                            <p className="font-sans text-sm text-muted leading-relaxed font-normal">
                                                <BlurTextInView text={t.ch2Text} />
                                            </p>
                                        </div>
                                        <div className="border-t border-dark/10 pt-4 mt-6 flex justify-between font-mono text-[10px] text-muted font-bold">
                                            <span>{t.ch2FooterLeft}</span>
                                            <span>{t.ch2FooterRight}</span>
                                        </div>
                                    </div>

                                    {/* CARD 3: Winter Kadhai Ops (Spans 1 column) */}
                                    <div className="bg-card brutal-border border-dark p-6 md:p-8 brutal-shadow relative flex flex-col justify-between min-h-[300px]">
                                        <div className="absolute inset-0 dot-matrix opacity-5 pointer-events-none"></div>
                                        <div>
                                            <div className="flex justify-between items-start mb-6">
                                                <span className="font-mono text-xs font-bold text-muted bg-milk px-2.5 py-1 brutal-border border-dark/20 uppercase">
                                                    {t.ch3Num}
                                                </span>
                                                <KadhaiIcon />
                                            </div>
                                            <h4 className="font-cinematic text-3xl font-bold text-dark mb-4 italic">
                                                <BlurTextInView text={t.ch3Title} splitType="words" />
                                            </h4>
                                            <p className="font-sans text-sm text-muted leading-relaxed font-normal">
                                                <BlurTextInView text={t.ch3Text} />
                                            </p>
                                        </div>
                                        <div className="border-t border-dark/10 pt-4 mt-6 flex justify-between font-mono text-[10px] text-muted font-bold">
                                            <span>{t.ch3FooterLeft}</span>
                                            <span>{t.ch3FooterRight}</span>
                                        </div>
                                    </div>

                                    {/* CARD 4: pure spite launch (Spans 2 columns on desktop) */}
                                    <div className="bg-dark text-milk brutal-border border-white p-6 md:p-8 brutal-shadow-lg-gold damascus-bg relative flex flex-col justify-between md:col-span-2 min-h-[300px]">
                                        <div>
                                            <div className="flex justify-between items-start mb-6">
                                                <span className="font-mono text-xs font-bold text-gold bg-dark border border-gold/30 px-2.5 py-1 uppercase">
                                                    {t.ch4Num}
                                                </span>
                                                <SpiteIcon />
                                            </div>
                                            <h4 className="font-cinematic text-3xl font-bold text-milk mb-4 italic">
                                                <BlurTextInView text={t.ch4Title} splitType="words" />
                                            </h4>
                                            <p className="font-sans text-sm md:text-base text-milk/80 leading-relaxed font-normal">
                                                <BlurTextInView text={t.ch4Text} />
                                            </p>
                                        </div>
                                        <div className="border-t border-white/20 pt-4 mt-6 flex justify-between font-mono text-[10px] text-gold/80 font-bold">
                                            <span>{t.ch4FooterLeft}</span>
                                            <span>{t.ch4FooterRight}</span>
                                        </div>
                                    </div>

                                    {/* CARD 5: Cinematic Quote banner (Spans all 3 columns) */}
                                    <div className="bg-milk brutal-border border-dark p-8 md:p-10 brutal-shadow relative md:col-span-3 text-center flex flex-col items-center justify-center">
                                        <div className="absolute top-4 left-4 font-mono text-[10px] text-muted font-bold">
                                            [ BD-PHILOSOPHY-01 ]
                                        </div>
                                        <QuoteIcon />
                                        <blockquote className="font-cinematic text-2xl md:text-4xl text-dark italic font-bold my-6 max-w-4xl leading-tight">
                                            <BlurTextInView text={t.quoteText} delay={0.1} />
                                        </blockquote>
                                        <cite className="font-mono text-[10px] text-gold font-black uppercase tracking-widest block">
                                            {t.quoteAuthor}
                                        </cite>
                                    </div>
                                </div>

                                <div className="mt-16 pt-8 border-t-2 border-dark/20 flex flex-col md:flex-row justify-between items-center gap-4 font-mono text-xs text-muted">
                                    <span>{t.storyFooterLeft}</span>
                                    <span>{t.storyFooterRight}</span>
                                    <span>© ESTD. 2026</span>
                                </div>
                            </div>
                        </section>

                        {/* MARQUEE */}
                        <div className="marquee-wrap">
                            <div className="marquee-track font-mono font-black text-milk">
                                {marqueeTexts.map((text, i) => (
                                    <span key={i} className="marquee-item">/// {text}</span>
                                ))}
                                {marqueeTexts.map((text, i) => (
                                    <span key={`d-${i}`} className="marquee-item">/// {text}</span>
                                ))}
                            </div>
                        </div>

                        {/* PRODUCTS / FLAVORS SECTION (MINIMAL SWISS BRUTALIST PRINT GRID) */}
                        <section id="collection" className="py-20 brutal-border-b bg-milk">
                            <div className="max-w-[1400px] mx-auto px-4 md:px-8">
                                <div className="mb-12 border-b-3 border-dark pb-6 flex flex-col md:flex-row md:justify-between md:items-end gap-4">
                                    <div>
                                        <div className="font-mono text-xs uppercase tracking-widest text-gold mb-2">{t.collectionSub}</div>
                                        <h2 className="font-sans text-5xl md:text-7xl font-black text-dark leading-none tracking-tighter">{t.collectionTitle}</h2>
                                    </div>
                                    <div className="font-mono text-sm text-muted max-w-sm">
                                        {t.collectionDesc}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                                    {Object.values(FLAVORS).map((f, i) => {
                                        const isSelected = orderFlavor === f.id;
                                        const desc = lang === 'en' ? f.desc_en : f.desc_hi;
                                        const volume = lang === 'en' ? f.specs.Volume.en : f.specs.Volume.hi;
                                        const fat = lang === 'en' ? f.specs.Fat.en : f.specs.Fat.hi;
                                        const ingredients = lang === 'en' ? f.specs.Ingredients.en : f.specs.Ingredients.hi;
                                        return (
                                            <div 
                                                key={f.id}
                                                onClick={() => setOrderFlavor(f.id)}
                                                className={`bg-card brutal-border transition-all duration-200 flex flex-col justify-between overflow-hidden group cursor-pointer ${
                                                    isSelected ? 'scale-[1.02]' : 'hover:translate-y-[-4px]'
                                                }`}
                                                style={{ 
                                                    borderColor: isSelected ? f.accentColor : '#0a0a09',
                                                    boxShadow: isSelected ? `8px 8px 0px ${f.accentColor}` : '4px 4px 0px #0a0a09'
                                                }}
                                            >
                                                {/* Header index */}
                                                <div className="p-4 border-b-2 border-dark flex justify-between items-center font-mono text-[10px] font-bold text-muted bg-milk/50">
                                                    <span>[ 0{i+1} / 04 ]</span>
                                                    <span className="uppercase tracking-widest font-mono text-[9px]" style={{ color: isSelected ? f.accentColor : 'inherit' }}>
                                                        {isSelected ? t.selectedLabel : t.availableLabel}
                                                    </span>
                                                </div>

                                                {/* Product Image Frame */}
                                                <div className="h-64 border-b-3 border-dark overflow-hidden bg-dark flex items-center justify-center relative">
                                                    <div className="absolute inset-0 dot-matrix opacity-10 pointer-events-none"></div>
                                                    <img 
                                                        src={
                                                            f.id === 'plain' 
                                                                ? 'assets/images/can_gold.jpg' 
                                                                : (f.id === 'kesar' 
                                                                    ? 'assets/images/can_kesar.jpg' 
                                                                    : 'assets/images/four_cans.jpg')
                                                        } 
                                                        alt={f.name} 
                                                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                                                    />
                                                </div>

                                                {/* Content Block */}
                                                <div className="p-5 flex-grow flex flex-col justify-between">
                                                    <div>
                                                        <div className="flex justify-between items-baseline mb-2">
                                                            <h3 className="font-sans text-2xl font-black text-dark tracking-tight leading-none uppercase">
                                                                {f.name}
                                                            </h3>
                                                        </div>
                                                        <span className="inline-block px-2 py-0.5 font-hindi text-xs font-bold bg-dark text-milk brutal-border mb-3 select-none">
                                                            {f.hindiName}
                                                        </span>
                                                        <p className="font-sans text-xs text-muted leading-relaxed mb-4">
                                                            {desc}
                                                        </p>
                                                    </div>

                                                    {/* Product specs table */}
                                                    <div className="pt-4 border-t border-dark/15">
                                                        <table className="w-full font-mono text-[10px] text-dark/80 divide-y divide-dark/5">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="py-1.5 font-bold uppercase">{t.containerLabel}</td>
                                                                    <td className="py-1.5 text-right font-bold text-dark">{volume}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="py-1.5 font-bold uppercase">{t.butterfatLabel}</td>
                                                                    <td className="py-1.5 text-right font-bold text-dark">{fat}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="py-1.5 font-bold uppercase">{t.ingredientsLabel}</td>
                                                                    <td className="py-1.5 text-right font-bold text-dark text-[9px]">{ingredients}</td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>

                                                {/* Action Button */}
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setOrderFlavor(f.id);
                                                        const orderSection = document.getElementById('order');
                                                        if (orderSection) {
                                                            orderSection.scrollIntoView({ behavior: 'smooth' });
                                                        }
                                                    }}
                                                    className="w-full py-4 text-milk border-t-2 border-dark font-mono text-xs font-bold uppercase tracking-widest hover:bg-gold hover:text-dark transition-colors duration-150 flex items-center justify-center gap-1.5 cursor-pointer"
                                                    style={{ backgroundColor: isSelected ? f.accentColor : '#0a0a09' }}
                                                >
                                                    {t.orderBtnText} {lang === 'en' ? f.name.split(' ')[1] : f.hindiName.split(' ')[1]} CAN <ArrowRight />
                                                </button>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </section>

                        {/* BRAND MANIFESTO SECTION */}
                        <section className="py-20 bg-dark text-milk brutal-border-b damascus-bg">
                            <div className="max-w-[1400px] mx-auto px-4 md:px-8">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                                    <div>
                                        <div className="font-mono text-xs uppercase tracking-widest text-gold mb-4">{t.manifestoSub}</div>
                                        <h2 className="font-sans text-5xl md:text-7xl font-black tracking-tighter leading-none mb-6">
                                            {t.manifestoTitle}<br/>
                                            <span className="text-gold font-hindi">{t.manifestoSubtitle}</span>
                                        </h2>
                                        <p className="font-mono text-sm uppercase text-muted mb-8 leading-relaxed">
                                            {t.manifestoDesc}
                                        </p>

                                        <ul className="space-y-4 font-mono text-xs md:text-sm">
                                            <li className="flex items-center gap-3 border-b border-muted pb-2">
                                                <span className="text-gold font-bold">[✓]</span> {t.manifestoPoint1}
                                            </li>
                                            <li className="flex items-center gap-3 border-b border-muted pb-2">
                                                <span className="text-gold font-bold">[✓]</span> {t.manifestoPoint2}
                                            </li>
                                            <li className="flex items-center gap-3 border-b border-muted pb-2">
                                                <span className="text-gold font-bold">[✓]</span> {t.manifestoPoint3}
                                            </li>
                                        </ul>
                                    </div>

                                    {/* print style layout */}
                                    <div className="brutal-border border-white bg-milk brutal-shadow-lg-gold p-6 relative text-dark">
                                        <div className="absolute top-2 right-2 font-mono text-[9px] brutal-border border-dark bg-gold text-milk px-2 font-bold">
                                            {t.manifestoRef}
                                        </div>
                                        <img 
                                            src="assets/images/can_layout.jpg" 
                                            alt="Brutalist Advertisement Print Layout" 
                                            className="w-full brutal-border border-dark object-cover"
                                        />
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* REDESIGNED INTERACTIVE SPECIFICATIONS HUB */}
                        <SpecificationsSection lang={lang} t={t} />

                        {/* REDESIGNED INTERACTIVE ORDER HUB */}
                        <section id="order" className="py-24 brutal-border-b bg-milk relative">
                            <div className="absolute inset-0 grid-bg opacity-[0.04] pointer-events-none"></div>
                            <div className="max-w-[1200px] mx-auto px-4 md:px-8 relative z-10">
                                
                                <div className="text-center mb-16 border-b-3 border-dark pb-6">
                                    <span className="font-mono text-xs uppercase tracking-widest text-gold block mb-2">
                                        [ {lang === 'en' ? 'DIRECT CONCIERGE DISPATCH' : 'सीधी डिलीवरी सेवा'} ]
                                    </span>
                                    <h2 className="font-sans text-5xl md:text-7xl font-black text-dark tracking-tighter leading-none mb-4">
                                        {t.orderTitle}
                                    </h2>
                                    <p className="font-mono text-xs text-muted uppercase mt-2">
                                        {t.orderSub}
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                                    
                                    {/* LEFT COLUMN: THE VISUAL INVOICE MANIFEST */}
                                    <div className="lg:col-span-5 flex flex-col justify-between brutal-border border-dark p-6 bg-card brutal-shadow relative overflow-hidden">
                                        {/* Grid background accent */}
                                        <div className="absolute inset-0 dot-matrix opacity-10 pointer-events-none"></div>
                                        
                                        <div className="relative z-10 space-y-6">
                                            {/* Invoice Header */}
                                            <div className="border-b-2 border-dark pb-4 flex justify-between items-start font-mono">
                                                <div>
                                                    <h4 className="text-sm font-black text-dark tracking-wider">{t.invoiceTitle}</h4>
                                                    <p className="text-[9px] text-muted uppercase font-bold">{t.invoiceSub}</p>
                                                </div>
                                                <div className="text-right text-[9px] text-dark font-bold">
                                                    <div>NO: BD-${(1000 + Math.floor(Math.random() * 9000))}</div>
                                                    <div>DATE: {new Date().toLocaleDateString()}</div>
                                                </div>
                                            </div>

                                            {/* Can Render Frame */}
                                            <div className="h-64 border-2 border-dark overflow-hidden bg-dark flex items-center justify-center relative brutal-shadow">
                                                <div className="absolute top-2 left-2 z-10 font-mono text-[9px] bg-milk text-dark px-1.5 py-0.5 brutal-border border-dark">
                                                    {lang === 'en' ? 'SELECTED FLAVOR PROFILE' : 'चयनित दूध प्रकार'}
                                                </div>
                                                <img 
                                                    src={
                                                        orderFlavor === 'plain' 
                                                            ? 'assets/images/can_gold.jpg' 
                                                            : (orderFlavor === 'kesar' 
                                                                ? 'assets/images/can_kesar.jpg' 
                                                                : 'assets/images/four_cans.jpg')
                                                    } 
                                                    alt={FLAVORS[orderFlavor].name} 
                                                    className="w-full h-full object-cover object-center"
                                                />
                                            </div>

                                            {/* Dotted invoice summary sheet */}
                                            <div className="bg-milk p-4 brutal-border border-dark font-mono text-[11px] space-y-3 relative">
                                                <div className="flex justify-between items-baseline gap-2">
                                                    <span className="text-muted uppercase">FLAVOR:</span>
                                                    <span className="border-b border-dashed border-dark/30 flex-grow"></span>
                                                    <span className="font-bold text-dark">{lang === 'en' ? FLAVORS[orderFlavor].name : FLAVORS[orderFlavor].hindiName}</span>
                                                </div>
                                                
                                                <div className="flex justify-between items-baseline gap-2">
                                                    <span className="text-muted uppercase">QUANTITY:</span>
                                                    <span className="border-b border-dashed border-dark/30 flex-grow"></span>
                                                    <span className="font-bold text-dark">{orderQty} CANS (500ML)</span>
                                                </div>

                                                <div className="flex justify-between items-baseline gap-2">
                                                    <span className="text-muted uppercase">{t.labelPriceUnit.split(':')[0]}:</span>
                                                    <span className="border-b border-dashed border-dark/30 flex-grow"></span>
                                                    <span className="font-bold text-dark">₹99.00</span>
                                                </div>

                                                <div className="flex justify-between items-baseline gap-2">
                                                    <span className="text-muted uppercase">{t.shippingLabel}:</span>
                                                    <span className="border-b border-dashed border-dark/30 flex-grow"></span>
                                                    <span className="font-bold text-gold uppercase text-[9px]">{t.shippingValue}</span>
                                                </div>

                                                <div className="flex justify-between items-baseline gap-2 pt-2 border-t border-dark/20 font-bold text-dark text-xs">
                                                    <span className="uppercase">TOTAL DUE:</span>
                                                    <span className="border-b border-dashed border-dark/50 flex-grow"></span>
                                                    <span className="text-sm font-black text-dark">₹{orderQty * 99}.00</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Receipt Footer stamp and barcode */}
                                        <div className="relative z-10 border-t border-dark/20 pt-4 mt-6 flex justify-between items-end">
                                            <div className="font-mono text-[9px] text-muted">
                                                <div className="font-bold text-dark">{t.dispatchTime}</div>
                                                <div>COLD TEMP CONTROL: 4°C</div>
                                            </div>
                                            
                                            {/* Interactive Barcode */}
                                            <div className="flex flex-col items-center">
                                                <div className="flex items-stretch h-8 bg-dark p-0.5 gap-[1px]">
                                                    <div className="w-[3px] bg-milk"></div>
                                                    <div className="w-[1px] bg-milk"></div>
                                                    <div className="w-[4px] bg-milk"></div>
                                                    <div className="w-[2px] bg-milk"></div>
                                                    <div className="w-[1px] bg-milk"></div>
                                                    <div className="w-[3px] bg-milk"></div>
                                                    <div className="w-[2px] bg-milk"></div>
                                                    <div className="w-[1px] bg-milk"></div>
                                                    <div className="w-[4px] bg-milk"></div>
                                                </div>
                                                <span className="font-mono text-[8px] mt-0.5 tracking-widest text-muted">BAS-DOODH-RAW</span>
                                            </div>

                                            {/* Purity verified Stamp */}
                                            <div className="absolute right-24 bottom-2 border-3 border-saffron text-saffron font-mono text-[10px] font-black uppercase px-2.5 py-1 rotate-[-12deg] tracking-wider select-none">
                                                {t.verifiedStamp}
                                            </div>
                                        </div>
                                    </div>

                                    {/* RIGHT COLUMN: INTERACTIVE ORDER FORM */}
                                    <div className="lg:col-span-7 brutal-border border-dark p-6 md:p-8 bg-card brutal-shadow-lg flex flex-col justify-between">
                                        <form onSubmit={(e) => {
                                            e.preventDefault();
                                            alert(lang === 'en' 
                                                ? `Order Placed Successfully!\n\nFlavor: ${FLAVORS[orderFlavor].name}\nQuantity: ${orderQty} Cans\n\nYour cold-chain delivery is being prepared directly from Old Delhi.` 
                                                : `ऑर्डर सफलतापूर्वक दर्ज किया गया!\n\nफ्लेवर: ${FLAVORS[orderFlavor].hindiName}\nमात्रा: ${orderQty} कैन\n\nपुरानी दिल्ली से आपकी कोल्ड-चेन डिलीवरी तैयार की जा रही है।`
                                            );
                                        }} className="space-y-6">
                                            
                                            {/* Select Flavor */}
                                            <div>
                                                <label className="block font-mono text-xs font-bold text-dark uppercase mb-2">
                                                    {t.labelFlavor}
                                                </label>
                                                <select 
                                                    value={orderFlavor} 
                                                    onChange={(e) => setOrderFlavor(e.target.value)}
                                                    className="w-full p-4 font-mono text-sm bg-card text-dark brutal-border border-dark focus:outline-none focus:bg-milk focus:shadow-brutalGold transition-all font-bold cursor-pointer"
                                                >
                                                    {Object.values(FLAVORS).map(f => (
                                                        <option key={f.id} value={f.id}>
                                                            {lang === 'en' ? f.name : f.hindiName}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>

                                            {/* Select Quantity */}
                                            <div>
                                                <label className="block font-mono text-xs font-bold text-dark uppercase mb-2">
                                                    {t.labelQuantity}
                                                </label>
                                                <div className="grid grid-cols-4 gap-2">
                                                    {[2, 4, 6, 8].map(qty => (
                                                        <button
                                                            type="button"
                                                            key={qty}
                                                            onClick={() => setOrderQty(qty)}
                                                            className={`p-3 font-mono font-bold brutal-border brutal-shadow transition-all ${
                                                                orderQty === qty 
                                                                    ? 'bg-gold text-milk brutal-shadow-gold translate-x-0.5 translate-y-0.5' 
                                                                    : 'bg-card text-dark hover:bg-milk'
                                                            }`}
                                                        >
                                                            {qty} {lang === 'en' ? 'CANS' : 'कैन'}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Recipient Name */}
                                            <div>
                                                <label className="block font-mono text-xs font-bold text-dark uppercase mb-2">
                                                    {t.labelName}
                                                </label>
                                                <input 
                                                    type="text" 
                                                    required 
                                                    placeholder={t.placeholderName} 
                                                    className="w-full p-4 font-mono text-sm bg-card text-dark brutal-border border-dark focus:outline-none focus:bg-milk focus:shadow-brutalGold transition-all font-bold"
                                                />
                                            </div>

                                            {/* Address */}
                                            <div>
                                                <label className="block font-mono text-xs font-bold text-dark uppercase mb-2">
                                                    {t.labelAddress}
                                                </label>
                                                <textarea 
                                                    required 
                                                    rows="3"
                                                    placeholder={t.placeholderAddress} 
                                                    className="w-full p-4 font-mono text-sm bg-card text-dark brutal-border border-dark focus:outline-none focus:bg-milk focus:shadow-brutalGold transition-all font-bold"
                                                ></textarea>
                                            </div>

                                            {/* Submit Order */}
                                            <button 
                                                type="submit" 
                                                className="w-full brutal-btn-gold py-4 text-base font-black tracking-widest text-center uppercase"
                                            >
                                                {t.btnPlaceOrder} <ArrowRight />
                                            </button>
                                        </form>
                                    </div>

                                </div>
                            </div>
                        </section>

                        {/* REDESIGNED 4-COLUMN FOOTER */}
                        <footer className="bg-dark text-milk brutal-border-b py-16 damascus-bg relative">
                            <div className="max-w-[1400px] mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                                
                                {/* COLUMN 1: BRAND LOGO & DESCRIPTION */}
                                <div>
                                    <div className="font-hindi text-4xl font-black mb-4 text-gold">बस दूध</div>
                                    <p className="font-mono text-xs text-muted leading-relaxed mb-6">
                                        {t.footerDesc}
                                    </p>
                                    {/* Brutalist social badges */}
                                    <div className="flex gap-2">
                                        <a href="#" className="font-mono text-[9px] font-bold text-dark bg-milk hover:bg-gold hover:text-dark px-2 py-1 brutal-border shadow-[2px_2px_0px_var(--gold)] transition-all">[IG] INSTAGRAM</a>
                                        <a href="#" className="font-mono text-[9px] font-bold text-dark bg-milk hover:bg-gold hover:text-dark px-2 py-1 brutal-border shadow-[2px_2px_0px_var(--gold)] transition-all">[X] TWITTER</a>
                                    </div>
                                </div>

                                {/* COLUMN 2: QUICK LINKS & CREDENTIALS */}
                                <div>
                                    <h4 className="font-mono text-xs font-bold text-gold uppercase mb-4 border-b border-white/20 pb-2">
                                        {lang === 'en' ? 'NAV NAVIGATION' : 'नेविगेशन'}
                                    </h4>
                                    <ul className="font-mono text-xs space-y-2.5">
                                        <li><a href="#home" className="hover:text-gold transition-colors">/// {t.home}</a></li>
                                        <li><a href="#story" className="hover:text-gold transition-colors">/// {t.story}</a></li>
                                        <li><a href="#collection" className="hover:text-gold transition-colors">/// {t.collection}</a></li>
                                        <li><a href="#specifications" className="hover:text-gold transition-colors">/// {t.specs}</a></li>
                                        <li><a href="#order" className="hover:text-gold transition-colors">/// {t.order}</a></li>
                                    </ul>
                                    <div className="mt-6 pt-4 border-t border-white/10 font-mono text-[9px] text-muted">
                                        <div>TEST LAB: DEL-9042-RAW</div>
                                        <div>MILK SOURCE: 28.61° N, 77.23° E</div>
                                    </div>
                                </div>

                                {/* COLUMN 3: CONTACT & HQ DETAILS */}
                                <div>
                                    <h4 className="font-mono text-xs font-bold text-gold uppercase mb-4 border-b border-white/20 pb-2">
                                        {t.footerContactTitle}
                                    </h4>
                                    <div className="font-mono text-xs space-y-3">
                                        <div>
                                            <span className="text-muted block text-[10px] uppercase font-bold">HOTLINE:</span>
                                            <span className="font-bold text-milk">+91 1800-PURE-MILK</span>
                                        </div>
                                        <div>
                                            <span className="text-muted block text-[10px] uppercase font-bold">EMAIL:</span>
                                            <span className="font-bold text-milk">purity@basdoodh.in</span>
                                        </div>
                                        <div>
                                            <span className="text-muted block text-[10px] uppercase font-bold">HQ OFFICE:</span>
                                            <span className="font-bold text-milk">Lal Kuan, Chandni Chowk, Old Delhi, 110006</span>
                                        </div>
                                    </div>
                                </div>

                                {/* COLUMN 4: NEWSLETTER SIGN-UP */}
                                <div>
                                    <h4 className="font-mono text-xs font-bold text-gold uppercase mb-4 border-b border-white/20 pb-2">
                                        {lang === 'en' ? 'CHAIN DISPATCH FEED' : 'डिस्पैच सूचनाएं'}
                                    </h4>
                                    <p className="font-mono text-[10px] text-muted mb-4 leading-relaxed">
                                        {lang === 'en' 
                                            ? 'Subscribe to get real-time SMS alerts when fresh farm batches are dispatched.'
                                            : 'ताजा फार्म बैचों के डिस्पैच होने पर रियल-टाइम अलर्ट प्राप्त करने के लिए सदस्यता लें।'}
                                    </p>
                                    <form onSubmit={(e) => {
                                        e.preventDefault();
                                        alert(lang === 'en' ? 'Subscribed successfully!' : 'सफलतापूर्वक सदस्यता ली गई!');
                                    }} className="flex flex-col gap-2">
                                        <input 
                                            type="email" 
                                            required 
                                            placeholder={lang === 'en' ? 'ENTER EMAIL' : 'अपना ईमेल दर्ज करें'} 
                                            className="p-3 font-mono text-[10px] brutal-border border-dark bg-card text-dark focus:outline-none focus:border-gold placeholder:text-muted"
                                        />
                                        <button 
                                            type="submit" 
                                            className="p-3 bg-gold text-milk font-mono text-[10px] font-black uppercase brutal-border border-dark hover:bg-milk hover:text-dark transition-colors tracking-widest cursor-pointer"
                                        >
                                            {lang === 'en' ? 'SUBSCRIBE ALERT' : 'अलर्ट प्राप्त करें'}
                                        </button>
                                    </form>
                                </div>

                            </div>

                            {/* LEGAL AND COPYRIGHT LINE */}
                            <div className="max-w-[1400px] mx-auto px-4 md:px-8 mt-16 pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-4 font-mono text-[9px] text-muted">
                                <div>
                                    {t.footerPurityGuarantee}
                                </div>
                                <div>
                                    {t.footerRights}
                                </div>
                            </div>
                        </footer>
                    </div>
                </>
            );
        }

        ReactDOM.createRoot(document.getElementById('root')).render(<App />);

