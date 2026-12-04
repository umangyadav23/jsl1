function evaluateRecommendation(cryogenic) {
    const env = document.getElementById('envInput').value;
    const temp = parseInt(tempInput.value);
    const weld = document.getElementById('weldInput').value;
    const form = document.getElementById('formInput').value;
    const cost = document.getElementById('costInput').value;

    let recName = "304";
    let alt1Name = "304L";
    let alt2Name = "J202";
    let whyReason = "";

    // Decision Logic Hierarchy
    if (cryogenic) {
        alt2Name = "904L";
        if (weld === 'heavy') {
            recName = "304L";
            alt1Name = "304";
            whyReason = "The JSL 300-series brochure lists J304L for cryogenic process equipment. Its low-carbon grade is the starting candidate here because heavy welding is selected.";
        } else {
            whyReason = "The JSL 300-series brochure lists J304 for cryogenic vessels. J304L is also listed for cryogenic equipment, and the brochure describes cryogenic impact strength for annealed J904L.";
        }
    } else if (temp > 950) {
        recName = "310S";
        alt1Name = "309S";
        alt2Name = "321";
        whyReason = `Operating temperature reaches ${temp}°C. JSL 310S provides maximum continuous oxidation scaling resistance up to 1150°C with high Nickel/Chromium reserves.`;
    } else if (temp > 750) {
        recName = "309S";
        alt1Name = "321";
        alt2Name = "310S";
        whyReason = `Elevated continuous operating temperature (${temp}°C) demands high-temperature scaling resistance offered by 309S / 321 without needing full high-nickel 310S grade.`;
    } else if (env === 'extreme_heat') {
        recName = "321";
        alt1Name = "309S";
        alt2Name = "304";
        whyReason = `For continuous intermediate thermal exposure (400-850°C), titanium-stabilized JSL 321 prevents chromium carbide precipitation and retains high creep rupture strength.`;
    } else if (env === 'acidic') {
        recName = "904L";
        alt1Name = "316L";
        alt2Name = "J216L";
        whyReason = `Aggressive chemical/acidic media requires a high Pitting Resistance Equivalent (PREN >= 35) and Molybdenum/Copper additions found in JSL 904L.`;
    } else if (env === 'marine') {
        if (weld === 'heavy') {
            recName = "316L";
            alt1Name = "316";
            alt2Name = "J216L";
            whyReason = `Coastal/Marine chloride environment requires Molybdenum (PREN ~ 23.5), and heavy welding demands low carbon (316L) to eliminate weld sensitization.`;
        } else if (cost === 'lean') {
            recName = "J216L";
            alt1Name = "316L";
            alt2Name = "316";
            whyReason = `Lean Mo-bearing alloy J216L provides target pitting resistance (PREN ~22) for marine atmospheric exposure at significant cost savings over 316.`;
        } else {
            recName = "316";
            alt1Name = "316L";
            alt2Name = "J216L";
            whyReason = `Molybdenum addition (2.0-2.5% Mo) in JSL 316 prevents pit initiation from airborne chlorides in marine/coastal environments.`;
        }
    } else if (form === 'deep_draw' && (cost === 'lean' || cost === 'balanced') && env === 'mild') {
        recName = "J204/Cu";
        alt1Name = "JSL AUS";
        alt2Name = "304";
        whyReason = `Extra deep drawing requirement combined with a cost-sensitive strategy makes J204/Cu optimal. Added Copper lowers work hardening and yields high LDR (2.18).`;
    } else if (weld === 'heavy') {
        if (cost === 'lean') {
            recName = "J201";
            alt1Name = "304L";
            alt2Name = "J202";
            whyReason = `Heavy structural welding with cost constraints. J201 offers higher Yield strength (340 MPa) and low raw material cost while retaining structural weldability.`;
        } else {
            recName = "304L";
            alt1Name = "304";
            alt2Name = "J202";
            whyReason = `Heavy welding in atmospheric conditions demands low carbon (C <= 0.030%) JSL 304L to prevent intergranular grain-boundary corrosion without post-weld annealing.`;
        }
    } else if (cost === 'lean') {
        recName = "J4";
        alt1Name = "J202";
        alt2Name = "304";
        whyReason = `Cost-optimized selection for ambient indoor/mild atmospheric service. J4 replaces expensive Nickel with Manganese & Copper while maintaining an austenitic structure.`;
    } else {
        recName = "304";
        alt1Name = "304L";
        alt2Name = "J202";
        whyReason = `JSL 304 represents the standard benchmark alloy offering balanced corrosion resistance, excellent cold formability, and reliable structural performance.`;
    }

    // Find grade objects
    const recGrade = jslGrades.find(g => g.name === recName) || jslGrades[0];
    const alt1Grade = jslGrades.find(g => g.name === alt1Name) || jslGrades[1];
    const alt2Grade = jslGrades.find(g => g.name === alt2Name) || jslGrades[2];

    // Render Output
    renderRecommendation(recGrade, whyReason);
    renderComparisonMatrix(recGrade, alt1Grade, alt2Grade);
    setTradeoffGrades(recGrade, alt1Grade, alt2Grade);
}

function formatMoCu(g) {
    let parts = [];
    if (g.mo !== '-') parts.push(`Mo: ${g.mo}`);
    if (g.cu && g.cu !== '-') parts.push(`Cu: ${g.cu}`);
    if (g.n && g.n !== '-') parts.push(`N: ${g.n}`);
    return parts.length > 0 ? parts.join(', ') : '-';
}
