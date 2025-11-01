# Organic Chemistry Problem Solver

An interactive web application for practicing 300-level undergraduate organic chemistry reactions. Built for teaching Organic Chemistry II at Manchester University.

![Python](https://img.shields.io/badge/python-3.10+-blue.svg)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104-green.svg)
![RDKit](https://img.shields.io/badge/RDKit-2023.9-orange.svg)

## Features

### 🧪 Interactive Problem Solving
- **Draw molecular structures** using Ketcher editor (hosted locally)
- **Submit answers** as SMILES strings or drawings
- **Instant validation** with detailed feedback
- **13 reaction types** covering core organic chemistry mechanisms

### 🎯 Reaction Types Supported

1. **Nucleophilic Substitution**
   - SN2 (bimolecular, concerted)
   - SN1 (unimolecular, carbocation intermediate)

2. **Elimination Reactions**
   - E2 (anti-periplanar, concerted)
   - E1 (carbocation intermediate)

3. **Addition to Alkenes**
   - HBr Addition (Markovnikov)
   - Acid-Catalyzed Hydration
   - Bromination (bromonium ion)
   - Epoxidation (mCPBA)

4. **Oxidation/Reduction**
   - Alcohol Oxidation (PCC)

5. **Acyl Substitution**
   - Ester Formation (acid chloride + alcohol)
   - Fischer Esterification (carboxylic acid + alcohol/H⁺)

6. **Aromatic Chemistry**
   - Nitration of Benzene (EAS)

7. **Pericyclic Reactions**
   - Diels-Alder ([4+2] cycloaddition)

### 📊 Mechanism Visualization
- **RDKit-generated structures**: Chemically accurate molecule drawings
- **Electron-pushing arrows**: Visual representation of electron flow
- **Step-by-step breakdown**: Clear mechanistic explanations
- **Educational annotations**: Key concepts, stereochemistry, kinetics

### ✅ Answer Validation
- SMILES comparison using RDKit
- Stereochemistry checking
- Helpful hints for incorrect answers
- Detailed mechanistic explanations for correct answers

## Technology Stack

### Backend
- **Python 3.10+**
- **FastAPI**: Modern web framework for APIs
- **RDKit**: Chemistry informatics toolkit
  - Molecule validation and canonicalization
  - Structure comparison
  - Image generation
  - Reaction transformations

### Frontend
- **Vanilla JavaScript**: No framework dependencies
- **Ketcher**: Open-source molecule editor (locally hosted)
- **ChemDoodle Web Components**: Chemical visualization (optional)
- **Responsive CSS**: Mobile-friendly design

### Deployment
- **Apache**: Reverse proxy
- **Systemd**: Service management
- **Self-hosted**: Complete control, no external dependencies

## Installation

### Prerequisites
```bash
# Python 3.10 or higher
python --version

# Conda (recommended for RDKit installation)
conda --version
```

### 1. Clone Repository
```bash
git clone https://github.com/YOUR_USERNAME/organic-chemistry-solver.git
cd organic-chemistry-solver
```

### 2. Set Up Python Environment
```bash
# Create conda environment with RDKit
conda create -n orgchem python=3.10 rdkit -c conda-forge
conda activate orgchem

# Install Python dependencies
cd backend
pip install -r requirements.txt
```

### 3. Download Ketcher Editor
```bash
cd ../frontend
wget https://github.com/epam/ketcher/releases/download/v2.7.2/ketcher-standalone-2.7.2.zip
unzip ketcher-standalone-2.7.2.zip -d ketcher
```

### 4. (Optional) Install ChemDoodle
If you have academic access to ChemDoodle Web Components:
```bash
# Place ChemDoodle files in:
# frontend/chemdoodle/ChemDoodleWeb-11.0.0/
```

### 5. Configure Systemd Service
```bash
# Edit paths in orgchem.service.example
sudo cp orgchem.service.example /etc/systemd/system/orgchem.service
sudo systemctl daemon-reload
sudo systemctl enable orgchem
sudo systemctl start orgchem
```

### 6. Configure Apache (if using reverse proxy)
```bash
# Add to your Apache virtual host:
<Location "/orgchem/">
    ProxyPass http://127.0.0.1:7000/
    ProxyPassReverse http://127.0.0.1:7000/
    RequestHeader set X-Forwarded-Proto "https"
    RequestHeader set X-Forwarded-Prefix "/orgchem"
    RequestHeader set X-Script-Name "/orgchem"
</Location>

sudo systemctl reload apache2
```

## Development

### Running Locally
```bash
# Backend
cd backend
conda activate orgchem
uvicorn app:app --reload --host 127.0.0.1 --port 7000

# Frontend (serve static files)
cd ../frontend
python -m http.server 8000
```

### API Endpoints

- `GET /api/health` - Health check
- `GET /api/problems/topics` - List available reaction types
- `GET /api/problem/new?problem_type={type}` - Generate new problem
- `POST /api/problem/submit` - Submit answer for validation
- `POST /api/validate-molecule` - Validate SMILES string
- `GET /api/mechanism/{type}/{smiles}` - Get mechanism with RDKit images

## Project Structure

```
organic-chemistry-solver/
├── backend/
│   ├── app.py                    # FastAPI application
│   ├── chemistry_engine.py       # RDKit operations
│   ├── problems.py               # Problem generation
│   ├── models.py                 # Pydantic models
│   └── requirements.txt          # Python dependencies
├── frontend/
│   ├── index.html                # Main page
│   ├── app.js                    # JavaScript logic
│   ├── style.css                 # Styling
│   ├── mechanisms.js             # Mechanism definitions
│   ├── mechanisms-chemdoodle.js  # ChemDoodle integration
│   └── ketcher/                  # Ketcher editor (local)
├── orgchem.service.example       # Systemd service template
├── .gitignore
└── README.md
```

## Usage

1. **Select a reaction type** from the dropdown menu
2. **Get a new problem** - view the reactant structure
3. **Draw your answer** using the Ketcher editor or enter SMILES
4. **Submit** for instant feedback
5. **Review the mechanism** with properly drawn structures
6. **Learn from explanations** about stereochemistry, kinetics, and key concepts

## Educational Value

This application is designed for:
- **Self-paced learning**: Students can practice at their own speed
- **Immediate feedback**: No waiting for grading
- **Visual learning**: Mechanisms with electron-pushing arrows
- **Diverse reactions**: Comprehensive coverage of Org Chem II topics
- **Stereochemistry practice**: Correct 3D understanding required

## Contributing

Contributions welcome! Areas for enhancement:
- [ ] Add more reaction types
- [ ] Expand substrate libraries
- [ ] Add difficulty levels
- [ ] Track student progress
- [ ] Export problems to PDF
- [ ] Multi-step synthesis problems
- [ ] Spectroscopy integration (NMR, IR)

## License

This project is licensed under the MIT License - see LICENSE file for details.

## Acknowledgments

- **RDKit**: Open-source cheminformatics toolkit
- **Ketcher**: EPAM Systems molecular structure editor
- **ChemDoodle**: iChemLabs chemical visualization
- **FastAPI**: Sebastián Ramírez and contributors
- **Manchester University Chemistry Department**

## Contact

Developed for Organic Chemistry II instruction at Manchester University.

For questions or issues, please open a GitHub issue.

---

**Spring 2027** - Teaching organic chemistry through interactive problem-solving! 🧪

