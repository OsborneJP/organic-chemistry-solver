from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import os
from pathlib import Path

from models import MoleculeInput, ReactionProblem, AnswerSubmission, AnswerResponse
from chemistry_engine import ChemistryEngine
from problems import ProblemBank

# Initialize FastAPI with subpath support
app = FastAPI(
    title="Organic Chemistry Problem Solver",
    version="1.0.0",
    root_path="/orgchem"  # Important for Apache proxy!
)

# CORS for development (adjust in production)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize chemistry engine and problem bank
chem_engine = ChemistryEngine()
problem_bank = ProblemBank()

# Store active problems (in production, use a database)
active_problems = {}

# Mount static files
frontend_path = Path(__file__).parent.parent / "frontend"
if frontend_path.exists():
    app.mount("/static", StaticFiles(directory=str(frontend_path)), name="static")

@app.get("/")
async def root():
    """Serve the main HTML page"""
    frontend_file = frontend_path / "index.html"
    if frontend_file.exists():
        return FileResponse(str(frontend_file))
    return {"message": "Organic Chemistry Problem Solver API", "version": "1.0.0"}

@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "rdkit": "available"}

@app.post("/api/validate-molecule")
async def validate_molecule(molecule: MoleculeInput):
    """Validate a SMILES string and return molecule info"""
    if not chem_engine.validate_smiles(molecule.smiles):
        raise HTTPException(status_code=400, detail="Invalid SMILES string")
    
    canonical = chem_engine.canonicalize_smiles(molecule.smiles)
    image = chem_engine.generate_image(molecule.smiles)
    properties = chem_engine.get_molecular_properties(molecule.smiles)
    
    return {
        "valid": True,
        "canonical_smiles": canonical,
        "image": image,
        "properties": properties
    }

@app.get("/api/problem/new")
async def get_new_problem(problem_type: str = "sn2"):
    """Generate a new problem"""
    problem_generators = {
        "sn2": problem_bank.generate_sn2_problem,
        "sn1": problem_bank.generate_sn1_problem,
        "e2": problem_bank.generate_e2_problem,
        "e1": problem_bank.generate_e1_problem,
        "hbr": problem_bank.generate_hbr_addition_problem,
        "hydration": problem_bank.generate_hydration_problem,
        "oxidation": problem_bank.generate_oxidation_problem,
        "bromination": problem_bank.generate_bromination_problem,
        "epoxidation": problem_bank.generate_epoxidation_problem,
        "ester": problem_bank.generate_ester_formation_problem,
        "fischer": problem_bank.generate_fischer_esterification_problem,
        "nitration": problem_bank.generate_nitration_problem,
        "dielsalder": problem_bank.generate_diels_alder_problem,
    }
    
    if problem_type not in problem_generators:
        raise HTTPException(status_code=400, detail="Unknown problem type")
    
    problem = problem_generators[problem_type]()
    
    # Store the problem with its answer
    problem_id = problem["problem_id"]
    active_problems[problem_id] = {
        "answer": problem.pop("_answer"),
        "substrate": problem["reactant_smiles"],
        "type": problem_type
    }
    
    return problem

@app.post("/api/problem/submit")
async def submit_answer(submission: AnswerSubmission):
    """Submit and validate an answer"""
    if submission.problem_id not in active_problems:
        raise HTTPException(status_code=404, detail="Problem not found")
    
    problem_data = active_problems[submission.problem_id]
    
    # Validate the student's SMILES
    if not chem_engine.validate_smiles(submission.student_answer_smiles):
        raise HTTPException(status_code=400, detail="Invalid SMILES in answer")
    
    # Check the answer with the correct problem type
    result = problem_bank.validate_answer(
        submission.problem_id,
        problem_data["substrate"],
        submission.student_answer_smiles,
        problem_type=problem_data["type"]
    )
    
    # Add images for visualization
    result["student_answer_image"] = chem_engine.generate_image(
        submission.student_answer_smiles
    )
    
    # Include SMILES strings for 3D viewers
    result["student_answer_smiles"] = submission.student_answer_smiles
    
    if "correct_answer_smiles" in result and result["correct_answer_smiles"]:
        result["correct_answer_image"] = chem_engine.generate_image(
            result["correct_answer_smiles"]
        )
    
    return result

@app.get("/api/mechanism/{reaction_type}/{substrate_smiles}")
async def get_mechanism(reaction_type: str, substrate_smiles: str):
    """Get mechanism images with properly drawn structures"""
    try:
        mechanism_data = chem_engine.generate_mechanism_images(reaction_type, substrate_smiles)
        return mechanism_data
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating mechanism: {str(e)}")

@app.get("/api/problems/topics")
async def get_topics():
    """Get available problem topics"""
    return {
        "topics": [
            {"id": "sn2", "name": "SN2 Nucleophilic Substitution", "difficulty": 1},
            {"id": "sn1", "name": "SN1 Nucleophilic Substitution", "difficulty": 2},
            {"id": "e2", "name": "E2 Elimination", "difficulty": 2},
            {"id": "e1", "name": "E1 Elimination", "difficulty": 2},
            {"id": "hbr", "name": "HBr Addition (Markovnikov)", "difficulty": 2},
            {"id": "hydration", "name": "Acid-Catalyzed Hydration", "difficulty": 2},
            {"id": "bromination", "name": "Bromination (Anti Addition)", "difficulty": 2},
            {"id": "epoxidation", "name": "Epoxidation", "difficulty": 3},
            {"id": "oxidation", "name": "Alcohol Oxidation", "difficulty": 2},
            {"id": "ester", "name": "Ester Formation (Acid Chloride)", "difficulty": 2},
            {"id": "fischer", "name": "Fischer Esterification", "difficulty": 2},
            {"id": "nitration", "name": "Nitration of Benzene (EAS)", "difficulty": 2},
            {"id": "dielsalder", "name": "Diels-Alder Reaction", "difficulty": 3},
        ]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=7000)

