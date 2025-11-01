// Enhanced mechanism display using ChemDoodle Web Components
// This file provides interactive mechanism diagrams with electron-pushing arrows

// Initialize ChemDoodle settings for better display
if (typeof ChemDoodle !== 'undefined') {
    ChemDoodle.DEFAULT_STYLES.bonds_width_2D = 0.6;
    ChemDoodle.DEFAULT_STYLES.bonds_saturationWidthAbs_2D = 2.6;
    ChemDoodle.DEFAULT_STYLES.bonds_hashSpacing_2D = 2.5;
    ChemDoodle.DEFAULT_STYLES.atoms_font_size_2D = 10;
    ChemDoodle.DEFAULT_STYLES.atoms_font_families_2D = ['Helvetica', 'Arial', 'sans-serif'];
    ChemDoodle.DEFAULT_STYLES.atoms_displayTerminalCarbonLabels_2D = false;
}

// Mechanism drawing functions using ChemDoodle
const ChemDoodleMechanisms = {
    
    // SN2 Mechanism with electron-pushing arrows
    drawSN2: function(canvasId) {
        const canvas = new ChemDoodle.TransformCanvas(canvasId, 800, 300);
        canvas.styles.atoms_displayTerminalCarbonLabels_2D = true;
        canvas.styles.atoms_useJMOLColors = true;
        
        const moleculeSet = new ChemDoodle.structures.d2.MoleculeSet();
        
        // Create nucleophile (HO-)
        const nucleophile = new ChemDoodle.structures.Molecule();
        const o1 = new ChemDoodle.structures.Atom('O', -4, 0);
        o1.charge = -1;
        nucleophile.atoms.push(o1);
        
        // Create substrate (R-C-Br with H)
        const substrate = new ChemDoodle.structures.Molecule();
        const c1 = new ChemDoodle.structures.Atom('C', -1, 0);
        const br1 = new ChemDoodle.structures.Atom('Br', 1, 0);
        const h1 = new ChemDoodle.structures.Atom('H', -1, -1.5);
        substrate.atoms.push(c1, br1, h1);
        substrate.bonds.push(new ChemDoodle.structures.Bond(c1, br1, 1));
        substrate.bonds.push(new ChemDoodle.structures.Bond(c1, h1, 1));
        
        // Create product (R-C-OH)
        const product = new ChemDoodle.structures.Molecule();
        const c2 = new ChemDoodle.structures.Atom('C', 5, 0);
        const o2 = new ChemDoodle.structures.Atom('O', 7, 0);
        const h2 = new ChemDoodle.structures.Atom('H', 5, -1.5);
        product.atoms.push(c2, o2, h2);
        product.bonds.push(new ChemDoodle.structures.Bond(c2, o2, 1));
        product.bonds.push(new ChemDoodle.structures.Bond(c2, h2, 1));
        
        moleculeSet.molecules.push(nucleophile, substrate, product);
        
        // Add electron-pushing arrows
        const arrow1 = new ChemDoodle.structures.d2.Pusher(o1, c1);
        arrow1.numElectron = 2;
        moleculeSet.shapes.push(arrow1);
        
        const arrow2 = new ChemDoodle.structures.d2.Pusher(c1, br1);
        arrow2.numElectron = 2;
        moleculeSet.shapes.push(arrow2);
        
        canvas.loadMoleculeSet(moleculeSet);
        canvas.repaint();
        
        return canvas;
    },
    
    // E2 Mechanism
    drawE2: function(canvasId) {
        const canvas = new ChemDoodle.TransformCanvas(canvasId, 800, 300);
        canvas.styles.atoms_displayTerminalCarbonLabels_2D = true;
        canvas.styles.atoms_useJMOLColors = true;
        
        const moleculeSet = new ChemDoodle.structures.d2.MoleculeSet();
        
        // Base
        const base = new ChemDoodle.structures.Molecule();
        const b1 = new ChemDoodle.structures.Atom('B', -5, 0);
        b1.charge = -1;
        base.atoms.push(b1);
        
        // Substrate with beta-H
        const substrate = new ChemDoodle.structures.Molecule();
        const h = new ChemDoodle.structures.Atom('H', -2, 0);
        const c_beta = new ChemDoodle.structures.Atom('C', -1, 0);
        const c_alpha = new ChemDoodle.structures.Atom('C', 0.5, 0);
        const br = new ChemDoodle.structures.Atom('Br', 2, 0);
        
        substrate.atoms.push(h, c_beta, c_alpha, br);
        substrate.bonds.push(new ChemDoodle.structures.Bond(h, c_beta, 1));
        substrate.bonds.push(new ChemDoodle.structures.Bond(c_beta, c_alpha, 1));
        substrate.bonds.push(new ChemDoodle.structures.Bond(c_alpha, br, 1));
        
        // Product (alkene)
        const product = new ChemDoodle.structures.Molecule();
        const c1 = new ChemDoodle.structures.Atom('C', 5, 0);
        const c2 = new ChemDoodle.structures.Atom('C', 6.5, 0);
        product.atoms.push(c1, c2);
        product.bonds.push(new ChemDoodle.structures.Bond(c1, c2, 2));
        
        moleculeSet.molecules.push(base, substrate, product);
        
        // Electron-pushing arrows
        const arrow1 = new ChemDoodle.structures.d2.Pusher(b1, h);
        arrow1.numElectron = 2;
        moleculeSet.shapes.push(arrow1);
        
        const arrow2 = new ChemDoodle.structures.d2.Pusher(c_beta, c_alpha);
        arrow2.numElectron = 2;
        moleculeSet.shapes.push(arrow2);
        
        const arrow3 = new ChemDoodle.structures.d2.Pusher(c_alpha, br);
        arrow3.numElectron = 2;
        moleculeSet.shapes.push(arrow3);
        
        canvas.loadMoleculeSet(moleculeSet);
        canvas.repaint();
        
        return canvas;
    },
    
    // Bromination Mechanism - Two-step
    drawBromination: function(canvasId) {
        const canvas = new ChemDoodle.TransformCanvas(canvasId, 900, 400);
        canvas.styles.atoms_displayTerminalCarbonLabels_2D = true;
        canvas.styles.atoms_useJMOLColors = true;
        
        const moleculeSet = new ChemDoodle.structures.d2.MoleculeSet();
        
        // Step 1: Alkene
        const alkene = new ChemDoodle.structures.Molecule();
        const c1 = new ChemDoodle.structures.Atom('C', -5, 2);
        const c2 = new ChemDoodle.structures.Atom('C', -3.5, 2);
        alkene.atoms.push(c1, c2);
        alkene.bonds.push(new ChemDoodle.structures.Bond(c1, c2, 2));
        
        // Br2
        const br2_mol = new ChemDoodle.structures.Molecule();
        const br1 = new ChemDoodle.structures.Atom('Br', -1, 2);
        const br2 = new ChemDoodle.structures.Atom('Br', 0.5, 2);
        br2_mol.atoms.push(br1, br2);
        br2_mol.bonds.push(new ChemDoodle.structures.Bond(br1, br2, 1));
        
        // Bromonium ion intermediate
        const bromonium = new ChemDoodle.structures.Molecule();
        const c3 = new ChemDoodle.structures.Atom('C', -5, -2);
        const c4 = new ChemDoodle.structures.Atom('C', -3.5, -2);
        const br_bridge = new ChemDoodle.structures.Atom('Br', -4.25, -0.8);
        br_bridge.charge = 1;
        bromonium.atoms.push(c3, c4, br_bridge);
        bromonium.bonds.push(new ChemDoodle.structures.Bond(c3, c4, 1));
        bromonium.bonds.push(new ChemDoodle.structures.Bond(c3, br_bridge, 1));
        bromonium.bonds.push(new ChemDoodle.structures.Bond(c4, br_bridge, 1));
        
        // Product
        const product = new ChemDoodle.structures.Molecule();
        const c5 = new ChemDoodle.structures.Atom('C', 3, -2);
        const c6 = new ChemDoodle.structures.Atom('C', 4.5, -2);
        const br3 = new ChemDoodle.structures.Atom('Br', 3, -3.5);
        const br4 = new ChemDoodle.structures.Atom('Br', 4.5, -0.5);
        product.atoms.push(c5, c6, br3, br4);
        product.bonds.push(new ChemDoodle.structures.Bond(c5, c6, 1));
        product.bonds.push(new ChemDoodle.structures.Bond(c5, br3, 1));
        product.bonds.push(new ChemDoodle.structures.Bond(c6, br4, 1));
        
        moleculeSet.molecules.push(alkene, br2_mol, bromonium, product);
        
        // Add arrows
        const arrow1 = new ChemDoodle.structures.d2.Pusher(c2, br1);
        arrow1.numElectron = 2;
        moleculeSet.shapes.push(arrow1);
        
        canvas.loadMoleculeSet(moleculeSet);
        canvas.repaint();
        
        return canvas;
    }
};

// Function to create 3D molecule viewer
function create3DMoleculeViewer(canvasId, smiles, width = 300, height = 300) {
    if (typeof ChemDoodle === 'undefined') {
        console.error('ChemDoodle not loaded');
        return null;
    }
    
    try {
        // Create 3D viewer with rotation capabilities
        const viewer = new ChemDoodle.TransformCanvas3D(canvasId, width, height);
        viewer.specs.set3DRepresentation('Ball and Stick');
        viewer.specs.backgroundColor = '#f9fafb';
        viewer.specs.atoms_useJMOLColors = true;
        viewer.specs.atoms_resolution_3D = 15;
        viewer.specs.bonds_resolution_3D = 15;
        viewer.specs.crystals_unitCellLineWidth = 1.5;
        
        // Parse SMILES and create 3D molecule
        const mol = ChemDoodle.readSMILES(smiles);
        
        // Add hydrogens for better 3D representation
        if (mol && mol.atoms) {
            // Simple 3D optimization (basic positioning)
            const optimizer = new ChemDoodle.informatics.MolecularOptimizer();
            optimizer.optimize(mol, 100); // 100 iterations
            
            viewer.loadMolecule(mol);
            viewer.startAnimation();
            
            return viewer;
        } else {
            console.error('Failed to parse SMILES:', smiles);
            return null;
        }
    } catch (error) {
        console.error('Error creating 3D viewer:', error);
        return null;
    }
}

// Function to display mechanism with ChemDoodle
function displayChemDoodleMechanism(reactionType, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    // Create unique canvas ID
    const canvasId = `mechanism_canvas_${reactionType}_${Date.now()}`;
    
    // Mapping of reaction types to drawing functions
    const mechanismMap = {
        'sn2': {
            title: 'SN2 Mechanism: Concerted Backside Attack',
            drawer: ChemDoodleMechanisms.drawSN2
        },
        'e2': {
            title: 'E2 Mechanism: Concerted Elimination',
            drawer: ChemDoodleMechanisms.drawE2
        },
        'bromination': {
            title: 'Bromination: Bromonium Ion Intermediate',
            drawer: ChemDoodleMechanisms.drawBromination
        }
    };
    
    const mechanism = mechanismMap[reactionType];
    
    if (mechanism && typeof ChemDoodle !== 'undefined') {
        container.innerHTML = `
            <h4>${mechanism.title}</h4>
            <div class="mechanism-diagram">
                <canvas id="${canvasId}"></canvas>
                <p style="font-size: 12px; color: #666; margin-top: 10px;">
                    <strong>Interactive:</strong> Click and drag to pan, scroll to zoom
                </p>
            </div>
        `;
        container.style.display = 'block';
        
        // Draw mechanism after DOM update
        setTimeout(() => {
            try {
                mechanism.drawer(canvasId);
            } catch (error) {
                console.error('Error drawing mechanism:', error);
                // Fall back to SVG if ChemDoodle fails
                if (typeof displayMechanism === 'function') {
                    displayMechanism(reactionType, containerId);
                }
            }
        }, 100);
    } else {
        // Fall back to SVG mechanisms for reactions not yet implemented in ChemDoodle
        if (typeof displayMechanism === 'function') {
            displayMechanism(reactionType, containerId);
        }
    }
}

// Export functions for use in app.js
if (typeof window !== 'undefined') {
    window.create3DMoleculeViewer = create3DMoleculeViewer;
    window.displayChemDoodleMechanism = displayChemDoodleMechanism;
    window.ChemDoodleMechanisms = ChemDoodleMechanisms;
}

