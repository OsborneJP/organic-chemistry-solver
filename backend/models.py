from pydantic import BaseModel
from typing import Optional, List, Dict

class MoleculeInput(BaseModel):
    smiles: str
    name: Optional[str] = None

class ReactionProblem(BaseModel):
    problem_id: str
    question: str
    reactant_smiles: str
    reagents: str
    conditions: str
    problem_type: str  # "predict_product", "mechanism", "synthesis"
    difficulty: int

class AnswerSubmission(BaseModel):
    problem_id: str
    student_answer_smiles: str
    
class AnswerResponse(BaseModel):
    correct: bool
    message: str
    correct_answer_smiles: Optional[str] = None
    explanation: Optional[str] = None
    hints: Optional[List[str]] = None

