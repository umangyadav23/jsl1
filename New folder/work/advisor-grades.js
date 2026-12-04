const jslGrades = [
    // 200 SERIES
    {
        name: "J4",
        series: "200",
        cr: "15.0 - 16.0",
        ni: "1.0 - 1.5",
        mo: "-",
        cu: "1.5 - 2.0",
        n: "0.10 - 0.15",
        ys: 310,
        uts: 630,
        el: 40,
        pren: 16.5,
        ldr: 2.15,
        maxTemp: 450,
        costIndex: "$",
        apps: "Kitchenware, tableware, washing machine tubs, decorative pipes.",
        pros: [
            "Highly economical alternative replacing high-cost Nickel with Manganese & Nitrogen.",
            "Copper addition improves drawability and lowers work-hardening rate.",
            "Good ambient tensile strength."
        ],
        cons: [
            "Lower general corrosion resistance compared to 304.",
            "Susceptible to pitting in chloride or coastal environments.",
            "Not recommended for severe chemical processing."
        ]
    },
    {
        name: "J4-16Cr",
        series: "200",
        cr: "15.5 - 16.5",
        ni: "1.0 - 1.5",
        mo: "-",
        cu: "1.5 - 2.0",
        n: "0.12 - 0.18",
        ys: 320,
        uts: 640,
        el: 40,
        pren: 17.2,
        ldr: 2.15,
        maxTemp: 450,
        costIndex: "$",
        apps: "Sinks, cookware, architectural trims, household appliances.",
        pros: [
            "Slightly elevated Chromium enhances atmospheric corrosion resistance over J4.",
            "Low raw material cost structure.",
            "Excellent forming performance for shallow to medium draws."
        ],
        cons: [
            "Higher work hardening compared to standard 304.",
            "Limited elevated temperature scaling resistance."
        ]
    },
    {
        name: "J201",
        series: "200",
        cr: "16.0 - 18.0",
        ni: "3.5 - 5.5",
        mo: "-",
        cu: "-",
        n: "0.15 - 0.25",
        ys: 340,
        uts: 680,
        el: 40,
        pren: 18.5,
        ldr: 2.05,
        maxTemp: 500,
        costIndex: "$$",
        apps: "Structural members, bus bodies, railway coaches, industrial cladding.",
        pros: [
            "Higher Yield strength than standard 304 in the annealed condition.",
            "Good structural integrity and toughness down to sub-zero temperatures.",
            "Cost advantage over 304."
        ],
        cons: [
            "Higher spring-back during cold forming due to higher yield strength.",
            "Slightly harder to machine than 304."
        ]
    },
    {
        name: "J202",
        series: "200",
        cr: "17.0 - 19.0",
        ni: "4.0 - 6.0",
        mo: "-",
        cu: "-",
        n: "0.15 - 0.25",
        ys: 350,
        uts: 700,
        el: 40,
        pren: 19.2,
        ldr: 2.05,
        maxTemp: 500,
        costIndex: "$$",
        apps: "Restaurant equipment, architectural cladding, automotive trim, structural frames.",
        pros: [
            "Corrosion resistance approaching standard 304 in urban/atmospheric media.",
            "High yield and tensile strength allows down-gauging in structural designs.",
            "Cost-effective austenitic option."
        ],
        cons: [
            "Rapid work-hardening rate requires higher forming loads.",
            "Not suitable for aggressive acidic exposure."
        ]
    },
    {
        name: "J204/Cu",
        series: "200",
        cr: "15.0 - 17.0",
        ni: "1.5 - 3.5",
        mo: "-",
        cu: "1.5 - 2.0",
        n: "0.12 - 0.20",
        ys: 320,
        uts: 650,
        el: 45,
        pren: 17.8,
        ldr: 2.18,
        maxTemp: 500,
        costIndex: "$",
        apps: "Extra deep-drawn utensils, vacuum flasks, complex pressed components.",
        pros: [
            "Tailored Copper addition enables high deep-drawing ratios (LDR > 2.15).",
            "Significantly cheaper than 304 while offering superior drawability.",
            "Excellent surface finish retention."
        ],
        cons: [
            "Reduced pitting resistance in marine/saltwater environments.",
            "Lower maximum continuous service temperature."
        ]
    },
    {
        name: "J216L",
        series: "200",
        cr: "16.0 - 18.0",
        ni: "4.0 - 6.0",
        mo: "1.0 - 1.5",
        cu: "-",
        n: "0.15 - 0.22",
        ys: 330,
        uts: 660,
        el: 42,
        pren: 22.0,
        ldr: 2.08,
        maxTemp: 600,
        costIndex: "$$",
        apps: "Coastal hardware, outdoor structures, mild chemical handling.",
        pros: [
            "Molybdenum addition boosts PREN to ~22, offering strong pitting resistance.",
            "Low carbon (L-grade) prevents weld sensitization.",
            "Lower cost than 316/316L."
        ],
        cons: [
            "Higher tool wear during machining compared to non-Mo grades.",
            "Slightly lower ductility than 316L."
        ]
    },
    {
        name: "JSL AUS",
        series: "200",
        cr: "15.0 - 17.0",
        ni: "0.8 - 1.5",
        mo: "-",
        cu: "1.5 - 2.2",
        n: "0.10 - 0.16",
        ys: 300,
        uts: 620,
        el: 45,
        pren: 16.8,
        ldr: 2.20,
        maxTemp: 450,
        costIndex: "$",
        apps: "Utensils, hollowware, catering equipment, deep pressed vessels.",
        pros: [
            "Designed specifically for deep drawing with low work-hardening rates.",
            "High cost efficiency for consumer goods.",
            "Smooth aesthetic polish."
        ],
        cons: [
            "Intended for mild atmospheric or domestic environments only.",
            "Low elevated-temperature resistance."
        ]
    },

    // 300 SERIES
    {
        name: "301",
        series: "300",
        cr: "16.0 - 18.0",
        ni: "6.0 - 8.0",
        mo: "-",
        cu: "-",
        n: "-",
        ys: 275,
        uts: 620,
        el: 40,
        pren: 17.5,
        ldr: 2.05,
        maxTemp: 750,
        costIndex: "$$",
        apps: "Railway coach structures, trailer bodies, automotive trim, springs, conveyor belts.",
        pros: [
            "High rate of work hardening provides strong structural strength when cold worked.",
            "Good ductility and formability in the annealed state.",
            "Lower nickel than 304, slightly reducing cost."
        ],
        cons: [
            "Lower corrosion resistance than 304 due to lower Chromium/Nickel.",
            "Higher spring-back in cold-formed parts."
        ]
    },
    {
        name: "304",
        series: "300",
        cr: "18.0 - 20.0",
        ni: "8.0 - 10.5",
        mo: "-",
        cu: "-",
        n: "-",
        ys: 230,
        uts: 560,
        el: 45,
        pren: 19.0,
        ldr: 2.10,
        maxTemp: 800,
        costIndex: "$$",
        apps: "Food & beverage processing, architectural paneling, kitchen equipment, piping.",
        pros: [
            "Industry benchmark for general corrosion resistance and deep drawability.",
            "Excellent weldability and cryogenic toughness.",
            "Broad chemical compatibility."
        ],
        cons: [
            "Prone to pitting in marine or high-chloride environments (PREN < 22).",
            "Subject to intergranular corrosion in heavy-section welds if sensitized."
        ]
    },
    {
        name: "304L",
        series: "300",
        cr: "18.0 - 20.0",
        ni: "8.0 - 12.0",
        mo: "-",
        cu: "-",
        n: "-",
        ys: 220,
        uts: 520,
        el: 45,
        pren: 19.0,
        ldr: 2.10,
        maxTemp: 800,
        costIndex: "$$",
        apps: "Heavy welded structures, chemical tanks, brewery equipment, pharmaceutical vessels.",
        pros: [
            "Ultra-low carbon (C <= 0.030%) eliminates carbide precipitation during welding.",
            "No post-weld heat treatment required for corrosion resistance.",
            "Widely available standard alloy."
        ],
        cons: [
            "Slightly lower initial yield strength compared to standard 304.",
            "Not optimized for extreme heat (>800°C) scaling resistance."
        ]
    },
    {
        name: "309S",
        series: "300",
        cr: "22.0 - 24.0",
        ni: "12.0 - 15.0",
        mo: "-",
        cu: "-",
        n: "-",
        ys: 240,
        uts: 580,
        el: 40,
        pren: 23.5,
        ldr: 2.00,
        maxTemp: 1000,
        costIndex: "$$$",
        apps: "Furnace parts, boiler baffles, heating element supports, oven liners.",
        pros: [
            "Exceptional high-temperature oxidation and scaling resistance up to 1000°C.",
            "Higher strength at elevated temperatures than 304/316.",
            "Good resistance to hot corrosive gases."
        ],
        cons: [
            "Higher cost due to 23% Cr and 12% Ni content.",
            "Lower room-temperature formability than 304."
        ]
    },
    {
        name: "310S",
        series: "300",
        cr: "24.0 - 26.0",
        ni: "19.0 - 22.0",
        mo: "-",
        cu: "-",
        n: "-",
        ys: 245,
        uts: 590,
        el: 40,
        pren: 25.0,
        ldr: 1.95,
        maxTemp: 1150,
        costIndex: "$$$$",
        apps: "Kiln linings, heat exchangers, combustion chambers, high-temp furnace retorts.",
        pros: [
            "Superior resistance to cyclic thermal scaling and oxidation up to 1150°C.",
            "High creep strength at elevated temperatures.",
            "Resists carburizing atmospheres."
        ],
        cons: [
            "High material cost (high Nickel & Chromium).",
            "Susceptible to sigma phase embrittlement after prolonged exposure at 650-850°C."
        ]
    },
    {
        name: "316",
        series: "300",
        cr: "16.0 - 18.0",
        ni: "10.0 - 14.0",
        mo: "2.0 - 2.5",
        cu: "-",
        n: "-",
        ys: 240,
        uts: 580,
        el: 45,
        pren: 23.5,
        ldr: 2.08,
        maxTemp: 850,
        costIndex: "$$$",
        apps: "Marine hardware, chemical processing tanks, coastal architecture, paper industry.",
        pros: [
            "2.0-2.5% Molybdenum provides excellent pitting and crevice corrosion resistance in chlorides.",
            "Superior performance in acidic environments (sulfuric, acetic, organic acids).",
            "High elevated-temperature strength."
        ],
        cons: [
            "Higher cost than 304/304L due to Mo and Ni additions.",
            "Higher tool wear during machining."
        ]
    },
    {
        name: "316L",
        series: "300",
        cr: "16.0 - 18.0",
        ni: "10.0 - 14.0",
        mo: "2.0 - 2.5",
        cu: "-",
        n: "-",
        ys: 230,
        uts: 550,
        el: 45,
        pren: 23.5,
        ldr: 2.08,
        maxTemp: 850,
        costIndex: "$$$",
        apps: "Pharmaceutical equipment, marine welded structures, medical implants, offshore piping.",
        pros: [
            "Combines Molybdenum pitting resistance with low-carbon weldability.",
            "Prevents intergranular corrosion in heavy welded joints.",
            "Gold standard for pharmaceutical and marine applications."
        ],
        cons: [
            "Slightly lower room-temperature yield strength than standard 316.",
            "Premium cost over standard 304/304L."
        ]
    },
    {
        name: "321",
        series: "300",
        cr: "17.0 - 19.0",
        ni: "9.0 - 12.0",
        mo: "-",
        cu: "-",
        n: "-",
        ys: 230,
        uts: 560,
        el: 40,
        pren: 18.5,
        ldr: 2.05,
        maxTemp: 900,
        costIndex: "$$$",
        apps: "Aircraft exhaust manifolds, expansion joints, furnace mufflers, heavy pressure vessels.",
        pros: [
            "Titanium stabilized (Ti >= 5xC) to prevent carbide precipitation in 425-850°C temp range.",
            "High creep-rupture performance at high temperatures.",
            "Excellent weldability without post-weld annealing."
        ],
        cons: [
            "Titanium inclusions mean it cannot take a high-mirror cosmetic polish.",
            "Slightly higher raw material cost than 304."
        ]
    },
    {
        name: "904L",
        series: "300",
        cr: "19.0 - 23.0",
        ni: "23.0 - 28.0",
        mo: "4.0 - 5.0",
        cu: "1.0 - 2.0",
        n: "-",
        ys: 220,
        uts: 530,
        el: 35,
        pren: 35.0,
        ldr: 1.95,
        maxTemp: 700,
        costIndex: "$$$$$",
        apps: "Sulfuric/phosphoric acid plants, seawater cooling, oil refinery scrubbers.",
        pros: [
            "Extreme corrosion resistance (PREN ~ 35) against aggressive reducing acids and seawater.",
            "Copper addition provides strong resistance to sulfuric acid.",
            "Virtually immune to stress corrosion cracking."
        ],
        cons: [
            "Very high cost due to 25% Ni and 4.5% Mo.",
            "Lower mechanical strength compared to duplex alternatives."
        ]
    }
];
