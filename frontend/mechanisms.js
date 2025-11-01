// Reaction mechanism definitions
// Each mechanism will be rendered with ChemDoodle

const reactionMechanisms = {
    // SN2 Mechanism Example
    sn2: {
        title: "SN2 Mechanism: Concerted Backside Attack",
        svg: `<svg viewBox="0 0 900 320" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <marker id="redarrow-sn2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#ff0000"/>
                </marker>
                <marker id="blackarrow-sn2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#000"/>
                </marker>
            </defs>
            <style>
                .arrow { fill: none; stroke: #ff0000; stroke-width: 2.5; }
                .bond { stroke: #000; stroke-width: 2; }
                text { font-family: Arial; font-size: 15px; }
                .small { font-size: 11px; }
            </style>
            
            <!-- Nucleophile (HO-) with lone pairs -->
            <text x="40" y="155" font-weight="bold">HO<tspan baseline-shift="super" font-size="11">−</tspan></text>
            <circle cx="50" cy="148" r="1.5" fill="#ff0000"/>
            <circle cx="54" cy="148" r="1.5" fill="#ff0000"/>
            
            <!-- Curved arrow from lone pair to C (nucleophilic attack) -->
            <path class="arrow" d="M 70,150 Q 130,135 175,150" marker-end="url(#redarrow-sn2)"/>
            <text x="120" y="130" class="small" fill="#ff0000">electron pair</text>
            
            <!-- Central carbon with R groups -->
            <line class="bond" x1="180" y1="150" x2="230" y2="150"/>
            <text x="200" y="145" font-weight="bold">C</text>
            <line class="bond" x1="200" y1="135" x2="200" y2="120"/>
            <text x="195" y="115" class="small">H</text>
            <line class="bond" x1="200" y1="165" x2="200" y2="180"/>
            <text x="194" y="195" class="small">R</text>
            <line class="bond" x1="210" y1="155" x2="225" y2="170"/>
            <text x="227" y="180" class="small">R</text>
            
            <!-- C-Br bond -->
            <line class="bond" x1="230" y1="150" x2="280" y2="150"/>
            <text x="285" y="155" font-weight="bold">Br</text>
            
            <!-- Curved arrow from C-Br to Br (bond breaking) -->
            <path class="arrow" d="M 255,145 Q 280,135 305,145" marker-end="url(#redarrow-sn2)"/>
            <text x="275" y="125" class="small" fill="#ff0000">bond breaks</text>
            
            <!-- Reaction arrow -->
            <path d="M 370,155 L 430,155" stroke="#000" stroke-width="3" marker-end="url(#blackarrow-sn2)"/>
            <text x="380" y="145" class="small">concerted</text>
            
            <!-- Product (alcohol) with inverted stereochemistry -->
            <text x="450" y="155" font-weight="bold">HO</text>
            <line class="bond" x1="475" y1="150" x2="525" y2="150"/>
            <text x="505" y="145" font-weight="bold">C</text>
            <line class="bond" x1="505" y1="135" x2="505" y2="120"/>
            <text x="500" y="115" class="small">R</text>
            <line class="bond" x1="505" y1="165" x2="505" y2="180"/>
            <text x="499" y="195" class="small">R</text>
            <line class="bond" x1="515" y1="155" x2="530" y2="170"/>
            <text x="532" y="180" class="small">H</text>
            
            <!-- Leaving group -->
            <text x="575" y="155" font-weight="bold">+ Br<tspan baseline-shift="super" font-size="11">−</tspan></text>
            
            <!-- Annotations -->
            <text x="50" y="250" font-size="13" fill="#333">• Single concerted step - no intermediate</text>
            <text x="50" y="270" font-size="13" fill="#333">• Nucleophile attacks from backside (180° from leaving group)</text>
            <text x="50" y="290" font-size="13" fill="#333">• Results in inversion of stereochemistry (Walden inversion)</text>
        </svg>`
    },
    
    // E2 Elimination Mechanism
    e2: {
        title: "E2 Mechanism: Concerted Anti-Periplanar Elimination",
        svg: `<svg viewBox="0 0 950 340" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <marker id="redarrow-e2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#ff0000"/>
                </marker>
                <marker id="blackarrow-e2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#000"/>
                </marker>
            </defs>
            <style>
                .arrow { fill: none; stroke: #ff0000; stroke-width: 2.5; }
                .bond { stroke: #000; stroke-width: 2; }
                text { font-family: Arial; font-size: 15px; }
                .small { font-size: 11px; }
            </style>
            
            <!-- Base (e.g., OH- or EtO-) -->
            <text x="40" y="150" font-weight="bold">B<tspan baseline-shift="super" font-size="11">−</tspan></text>
            <text x="38" y="165" class="small">(strong base)</text>
            
            <!-- Curved arrow 1: Base to H (proton abstraction) -->
            <path class="arrow" d="M 70,145 Q 115,130 145,145" marker-end="url(#redarrow-e2)"/>
            <text x="95" y="125" class="small" fill="#ff0000">1</text>
            
            <!-- Beta hydrogen -->
            <text x="150" y="150" font-weight="bold">H</text>
            <line class="bond" x1="165" y1="145" x2="200" y2="145"/>
            
            <!-- Beta carbon -->
            <text x="200" y="140" font-weight="bold">C</text>
            <text x="195" y="160" class="small" fill="#0066cc">β</text>
            <line class="bond" x1="208" y1="152" x2="208" y2="172"/>
            <text x="203" y="187" class="small">R</text>
            <line class="bond" x1="208" y1="130" x2="208" y2="110"/>
            <text x="203" y="105" class="small">R</text>
            
            <!-- C-C bond -->
            <line class="bond" x1="218" y1="145" x2="268" y2="145"/>
            
            <!-- Curved arrow 2: C-H electrons form pi bond -->
            <path class="arrow" d="M 180,140 Q 220,120 250,140" marker-end="url(#redarrow-e2)"/>
            <text x="215" y="115" class="small" fill="#ff0000">2</text>
            
            <!-- Alpha carbon -->
            <text x="268" y="140" font-weight="bold">C</text>
            <text x="263" y="160" class="small" fill="#0066cc">α</text>
            <line class="bond" x1="276" y1="130" x2="276" y2="110"/>
            <text x="271" y="105" class="small">R</text>
            
            <!-- C-Br bond -->
            <line class="bond" x1="286" y1="145" x2="336" y2="145"/>
            <text x="340" y="150" font-weight="bold">Br</text>
            
            <!-- Curved arrow 3: C-Br bond breaks -->
            <path class="arrow" d="M 310,140 Q 335,125 360,140" marker-end="url(#redarrow-e2)"/>
            <text x="335" y="120" class="small" fill="#ff0000">3</text>
            
            <!-- Reaction arrow -->
            <path d="M 430,145 L 490,145" stroke="#000" stroke-width="3" marker-end="url(#blackarrow-e2)"/>
            <text x="440" y="135" class="small">concerted</text>
            <text x="435" y="165" class="small">anti-periplanar</text>
            
            <!-- Product: Alkene -->
            <line class="bond" x1="520" y1="145" x2="570" y2="145"/>
            <text x="525" y="140" font-weight="bold">C</text>
            <line class="bond" x1="533" y1="130" x2="533" y2="110"/>
            <text x="528" y="105" class="small">R</text>
            <line class="bond" x1="533" y1="152" x2="533" y2="172"/>
            <text x="528" y="187" class="small">R</text>
            
            <!-- Double bond -->
            <line class="bond" x1="545" y1="145" x2="570" y2="145"/>
            <line class="bond" x1="545" y1="140" x2="570" y2="140"/>
            
            <text x="570" y="140" font-weight="bold">C</text>
            <line class="bond" x1="578" y1="130" x2="578" y2="110"/>
            <text x="573" y="105" class="small">R</text>
            
            <!-- By-products -->
            <text x="640" y="150" font-weight="bold">+ BH + Br<tspan baseline-shift="super" font-size="11">−</tspan></text>
            
            <!-- Annotations -->
            <text x="40" y="250" font-size="13" fill="#333">• One concerted step with three simultaneous electron movements</text>
            <text x="40" y="270" font-size="13" fill="#333">• Anti-periplanar geometry required: H and Br must be 180° apart</text>
            <text x="40" y="290" font-size="13" fill="#333">• Zaitsev's rule: More substituted alkene is major product</text>
            <text x="40" y="310" font-size="13" fill="#333">• 2nd order kinetics: Rate = k[substrate][base]</text>
        </svg>`
    },
    
    // Bromination Mechanism
    bromination: {
        title: "Bromination: Cyclic Bromonium Ion Intermediate",
        svg: `<svg viewBox="0 0 900 350" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <marker id="redarrow2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#ff0000"/>
                </marker>
                <marker id="blackarrow2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#000"/>
                </marker>
            </defs>
            <style>
                .arrow { fill: none; stroke: #ff0000; stroke-width: 2; }
                .bond { fill: none; stroke: #000; stroke-width: 2; }
                text { font-family: Arial; font-size: 14px; }
            </style>
            
            <!-- Step 1: Formation of bromonium ion -->
            <text x="50" y="30" font-weight="bold">Step 1: Bromonium Ion Formation</text>
            
            <!-- Alkene -->
            <text x="50" y="100">R</text>
            <line class="bond" x1="65" y1="95" x2="90" y2="95"/>
            <text x="90" y="100">C</text>
            <line class="bond" x1="105" y1="95" x2="130" y2="95"/>
            <line class="bond" x1="105" y1="90" x2="130" y2="90"/>
            <text x="130" y="100">C</text>
            <line class="bond" x1="145" y1="95" x2="170" y2="95"/>
            <text x="170" y="100">R</text>
            
            <!-- Br2 -->
            <text x="200" y="100">Br-Br</text>
            
            <!-- Curved arrow from pi bond to Br -->
            <path class="arrow" d="M 117,85 Q 140,70 175,85" marker-end="url(#redarrow2)"/>
            
            <!-- Curved arrow from Br-Br to Br -->
            <path class="arrow" d="M 217,95 Q 240,95 265,95" marker-end="url(#redarrow2)"/>
            
            <!-- Arrow to intermediate -->
            <path d="M 300,95 L 340,95" stroke="#000" stroke-width="2" marker-end="url(#blackarrow2)"/>
            
            <!-- Bromonium ion (cyclic intermediate) -->
            <ellipse cx="400" cy="85" rx="30" ry="25" fill="none" stroke="#000" stroke-width="1"/>
            <text x="390" y="90">C C</text>
            <text x="395" y="70">Br</text>
            <text x="405" y="65" font-size="10">+</text>
            <text x="445" y="90">+ Br<tspan baseline-shift="super" font-size="10">-</tspan></text>
            
            <!-- Step 2: Backside attack -->
            <text x="50" y="180" font-weight="bold">Step 2: Anti Addition (Backside Attack)</text>
            
            <!-- Bromonium ion -->
            <ellipse cx="100" cy="230" rx="30" ry="25" fill="none" stroke="#000" stroke-width="1"/>
            <text x="90" y="235">C C</text>
            <text x="95" y="215">Br</text>
            <text x="105" y="210" font-size="10">+</text>
            
            <!-- Br- attacking -->
            <text x="40" y="265">Br<tspan baseline-shift="super" font-size="10">-</tspan></text>
            
            <!-- Curved arrow from Br- to C -->
            <path class="arrow" d="M 60,260 Q 75,245 90,235" marker-end="url(#redarrow2)"/>
            
            <!-- Arrow to product -->
            <path d="M 160,230 L 200,230" stroke="#000" stroke-width="2" marker-end="url(#blackarrow2)"/>
            
            <!-- Product (dibromide) -->
            <text x="230" y="220">Br</text>
            <line class="bond" x1="230" y1="225" x2="230" y2="235"/>
            <text x="230" y="250">C</text>
            <line class="bond" x1="245" y1="235" x2="270" y2="235"/>
            <text x="270" y="240">C</text>
            <line class="bond" x1="285" y1="230" x2="285" y2="240"/>
            <text x="285" y="225">Br</text>
            
            <!-- Annotation -->
            <text x="50" y="310" font-size="12">Anti addition: Two bromines add to opposite faces of the double bond</text>
        </svg>`
    },
    
    // Nitration Mechanism
    nitration: {
        title: "Nitration: Electrophilic Aromatic Substitution",
        svg: `<svg viewBox="0 0 900 400" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <marker id="redarrow3" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#ff0000"/>
                </marker>
                <marker id="blackarrow3" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#000"/>
                </marker>
            </defs>
            <style>
                .arrow { fill: none; stroke: #ff0000; stroke-width: 2; }
                text { font-family: Arial; font-size: 14px; }
            </style>
            
            <!-- Step 1: Generation of NO2+ -->
            <text x="50" y="30" font-weight="bold">Step 1: Formation of Nitronium Ion</text>
            <text x="50" y="80">HNO₃ + H₂SO₄ → NO₂<tspan baseline-shift="super" font-size="10">+</tspan> + HSO₄<tspan baseline-shift="super" font-size="10">-</tspan> + H₂O</text>
            
            <!-- Step 2: Electrophilic attack -->
            <text x="50" y="140" font-weight="bold">Step 2: Electrophilic Attack (slow)</text>
            
            <!-- Benzene ring -->
            <circle cx="120" cy="200" r="40" fill="none" stroke="#000" stroke-width="2"/>
            <circle cx="120" cy="200" r="5" fill="none" stroke="#000" stroke-width="1"/>
            
            <!-- NO2+ -->
            <text x="200" y="205">NO₂<tspan baseline-shift="super" font-size="10">+</tspan></text>
            
            <!-- Curved arrow from benzene to NO2+ -->
            <path class="arrow" d="M 155,185 Q 175,180 195,190" marker-end="url(#redarrow3)"/>
            
            <!-- Arrow to intermediate -->
            <path d="M 280,200 L 320,200" stroke="#000" stroke-width="2" marker-end="url(#blackarrow3)"/>
            
            <!-- Arenium ion intermediate -->
            <circle cx="380" cy="200" r="40" fill="none" stroke="#000" stroke-width="2"/>
            <text x="370" y="180">NO₂</text>
            <text x="370" y="205">H</text>
            <text x="395" y="195" font-size="10">+</text>
            <text x="340" y="250" font-size="12">(σ-complex)</text>
            
            <!-- Step 3: Deprotonation -->
            <text x="50" y="300" font-weight="bold">Step 3: Deprotonation (fast)</text>
            
            <!-- Arenium ion -->
            <circle cx="120" cy="350" r="40" fill="none" stroke="#000" stroke-width="2"/>
            <text x="110" y="330">NO₂</text>
            <text x="110" y="355">H</text>
            <text x="135" y="345" font-size="10">+</text>
            
            <!-- Base -->
            <text x="200" y="355">HSO₄<tspan baseline-shift="super" font-size="10">-</tspan></text>
            
            <!-- Curved arrow from C-H to base -->
            <path class="arrow" d="M 125,345 Q 145,345 170,345" marker-end="url(#redarrow3)"/>
            
            <!-- Arrow to product -->
            <path d="M 280,350 L 320,350" stroke="#000" stroke-width="2" marker-end="url(#blackarrow3)"/>
            
            <!-- Product (nitrobenzene) -->
            <circle cx="380" cy="350" r="40" fill="none" stroke="#000" stroke-width="2"/>
            <circle cx="380" cy="350" r="5" fill="none" stroke="#000" stroke-width="1"/>
            <text x="370" y="330">NO₂</text>
        </svg>`
    },
    
    // Diels-Alder Mechanism
    dielsalder: {
        title: "Diels-Alder: [4+2] Cycloaddition",
        svg: `<svg viewBox="0 0 900 350" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <marker id="redarrow4" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#ff0000"/>
                </marker>
                <marker id="bluearrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#0000ff"/>
                </marker>
                <marker id="blackarrow4" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#000"/>
                </marker>
            </defs>
            <style>
                .arrow { fill: none; stroke-width: 2; }
                .bond { fill: none; stroke: #000; stroke-width: 2; }
                .doublebond { fill: none; stroke: #000; stroke-width: 3; }
                text { font-family: Arial; font-size: 14px; }
            </style>
            
            <text x="50" y="30" font-weight="bold">Concerted [4+2] Cycloaddition</text>
            <text x="50" y="55" font-size="12" fill="#666">Six π electrons move simultaneously in a single step</text>
            
            <!-- Diene (butadiene) -->
            <text x="50" y="120">Diene (4π electrons):</text>
            <path class="doublebond" d="M 80,150 L 110,150"/>
            <path class="bond" d="M 110,150 L 140,150"/>
            <path class="doublebond" d="M 140,150 L 170,150"/>
            <text x="60" y="155">C</text>
            <text x="90" y="155">C</text>
            <text x="120" y="155">C</text>
            <text x="150" y="155">C</text>
            
            <!-- Dienophile (ethene) -->
            <text x="50" y="200">Dienophile (2π electrons):</text>
            <path class="doublebond" d="M 110,220 L 140,220"/>
            <text x="90" y="225">C</text>
            <text x="120" y="225">C</text>
            
            <!-- Curved arrows showing electron movement -->
            <path class="arrow" stroke="#ff0000" d="M 85,145 Q 95,170 105,190" marker-end="url(#redarrow4)"/>
            <path class="arrow" stroke="#0000ff" d="M 125,190 Q 135,170 145,145" marker-end="url(#bluearrow)"/>
            <path class="arrow" stroke="#ff0000" d="M 165,145 Q 155,165 145,185" marker-end="url(#redarrow4)"/>
            
            <!-- Arrow to product -->
            <path d="M 220,170 L 280,170" stroke="#000" stroke-width="2" marker-end="url(#blackarrow4)"/>
            
            <!-- Product (cyclohexene) -->
            <text x="320" y="120">Product (cyclohexene):</text>
            <path class="bond" d="M 340,160 L 370,140"/>
            <path class="bond" d="M 370,140 L 400,140"/>
            <path class="bond" d="M 400,140 L 430,160"/>
            <path class="bond" d="M 430,160 L 420,190"/>
            <path class="bond" d="M 420,190 L 380,190"/>
            <path class="bond" d="M 380,190 L 340,160"/>
            <path class="doublebond" d="M 400,142 L 430,162"/>
            
            <text x="325" y="165">C</text>
            <text x="365" y="135">C</text>
            <text x="405" y="135">C</text>
            <text x="435" y="165">C</text>
            <text x="425" y="200">C</text>
            <text x="375" y="200">C</text>
            
            <!-- Annotation -->
            <text x="50" y="280" font-size="12">• Suprafacial: Both new bonds form on same face</text>
            <text x="50" y="300" font-size="12">• Stereospecific: Geometry of diene preserved in product</text>
            <text x="50" y="320" font-size="12">• No intermediate: All bonds form/break simultaneously</text>
        </svg>`
    },
    
    // SN1 Mechanism  
    sn1: {
        title: "SN1 Mechanism: Carbocation Intermediate",
        svg: `<svg viewBox="0 0 800 200" xmlns="http://www.w3.org/2000/svg">
            <text x="50" y="100" font-size="16">SN1 Mechanism diagram coming soon...</text>
            <text x="50" y="130" font-size="12">Step 1: Leaving group departs (slow)</text>
            <text x="50" y="150" font-size="12">Step 2: Nucleophile attacks carbocation (fast)</text>
        </svg>`
    }
};

// Function to get mechanism for a reaction type
function getMechanism(reactionType) {
    return reactionMechanisms[reactionType] || {
        title: `${reactionType.toUpperCase()} Mechanism`,
        svg: `<svg viewBox="0 0 800 200" xmlns="http://www.w3.org/2000/svg">
            <text x="50" y="100" font-size="16">Mechanism diagram for ${reactionType} coming soon...</text>
            <text x="50" y="130" font-size="12">Check back later for detailed electron-pushing mechanism</text>
        </svg>`
    };
}

// Function to display mechanism with RDKit-generated structures
async function displayMechanismWithRDKit(reactionType, containerId, substrateSmiles) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    // Show loading state
    container.innerHTML = `
        <h4>Loading mechanism...</h4>
        <div class="mechanism-diagram">
            <p>Generating properly drawn chemical structures...</p>
        </div>
    `;
    container.style.display = 'block';
    
    try {
        // Fetch mechanism with RDKit-generated structures
        const response = await fetch(`/orgchem/api/mechanism/${reactionType}/${encodeURIComponent(substrateSmiles)}`);
        if (!response.ok) {
            throw new Error('Failed to fetch mechanism');
        }
        
        const mechanismData = await response.json();
        
        // Build HTML for mechanism display
        let mechanismHTML = `<h4>${getTitleForReactionType(reactionType)}</h4>`;
        mechanismHTML += '<div class="mechanism-steps">';
        
        mechanismData.steps.forEach((step, stepIndex) => {
            mechanismHTML += `
                <div class="mechanism-step">
                    <h5>Step ${stepIndex + 1}: ${step.description}</h5>
                    <div class="mechanism-structures">
            `;
            
            step.structures.forEach((structure, structIndex) => {
                mechanismHTML += `
                    <div class="mechanism-structure">
                        <img src="${structure.image}" alt="${structure.label}">
                        <p class="structure-label">${structure.label}</p>
                    </div>
                `;
                
                // Add arrow between structures (not after last one)
                if (structIndex < step.structures.length - 1) {
                    mechanismHTML += `
                        <div class="mechanism-arrow">
                            <svg width="60" height="40" viewBox="0 0 60 40">
                                <defs>
                                    <marker id="arrow-${stepIndex}-${structIndex}" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                                        <polygon points="0 0, 10 3, 0 6" fill="#ff0000"/>
                                    </marker>
                                </defs>
                                <path d="M 5,20 L 50,20" stroke="#ff0000" stroke-width="2" marker-end="url(#arrow-${stepIndex}-${structIndex})"/>
                            </svg>
                        </div>
                    `;
                }
            });
            
            mechanismHTML += `
                    </div>
                </div>
            `;
            
            // Add arrow to next step
            if (stepIndex < mechanismData.steps.length - 1) {
                mechanismHTML += `
                    <div class="step-arrow">→</div>
                `;
            }
        });
        
        mechanismHTML += '</div>';
        mechanismHTML += getAnnotationsForReactionType(reactionType);
        
        container.innerHTML = mechanismHTML;
        
    } catch (error) {
        console.error('Error loading mechanism:', error);
        // Fall back to SVG mechanism
        displayMechanism(reactionType, containerId);
    }
}

// Helper function to get title for reaction type
function getTitleForReactionType(reactionType) {
    const titles = {
        'sn2': 'SN2 Mechanism: Concerted Backside Attack',
        'e2': 'E2 Mechanism: Concerted Anti-Periplanar Elimination',
        'bromination': 'Bromination: Bromonium Ion Intermediate',
        'sn1': 'SN1 Mechanism: Carbocation Intermediate',
        'e1': 'E1 Mechanism: Two-Step Elimination'
    };
    return titles[reactionType] || `${reactionType.toUpperCase()} Mechanism`;
}

// Helper function to get annotations for reaction type
function getAnnotationsForReactionType(reactionType) {
    const annotations = {
        'sn2': `
            <div class="mechanism-annotations">
                <p>• Single concerted step - no intermediate</p>
                <p>• Nucleophile attacks from backside (180° from leaving group)</p>
                <p>• Results in inversion of stereochemistry (Walden inversion)</p>
                <p>• 2nd order kinetics: Rate = k[substrate][nucleophile]</p>
            </div>
        `,
        'e2': `
            <div class="mechanism-annotations">
                <p>• One concerted step with three simultaneous electron movements</p>
                <p>• Anti-periplanar geometry required: H and Br must be 180° apart</p>
                <p>• Zaitsev's rule: More substituted alkene is major product</p>
                <p>• 2nd order kinetics: Rate = k[substrate][base]</p>
            </div>
        `,
        'bromination': `
            <div class="mechanism-annotations">
                <p>• Two-step mechanism via bromonium ion intermediate</p>
                <p>• Anti addition: Two bromines add to opposite faces</p>
                <p>• Stereospecific: trans product from bromonium ion</p>
            </div>
        `
    };
    return annotations[reactionType] || '';
}

// Original SVG-based display (fallback)
function displayMechanism(reactionType, containerId) {
    const mechanism = getMechanism(reactionType);
    const container = document.getElementById(containerId);
    
    if (container) {
        container.innerHTML = `
            <h4>${mechanism.title}</h4>
            <div class="mechanism-diagram">
                ${mechanism.svg}
            </div>
        `;
        container.style.display = 'block';
    }
}

