from typing import List, Dict
import random
from chemistry_engine import ChemistryEngine

class ProblemBank:
    """Generate and manage organic chemistry problems"""
    
    def __init__(self):
        self.engine = ChemistryEngine()
        
        # Problem templates for SN2 reactions (primary/secondary halides)
        self.sn2_substrates = [
            {"smiles": "CCCCBr", "name": "1-bromobutane"},
            {"smiles": "CC(C)CCl", "name": "1-chloro-2-methylpropane"},
            {"smiles": "CCBr", "name": "bromoethane"},
            {"smiles": "CCCCCBr", "name": "1-bromopentane"},
            {"smiles": "CCCCl", "name": "1-chloropropane"},
        ]
        
        # Problem templates for SN1 reactions (tertiary halides)
        self.sn1_substrates = [
            {"smiles": "CC(C)(C)Br", "name": "2-bromo-2-methylpropane (tert-butyl bromide)"},
            {"smiles": "CC(Br)(C)CC", "name": "2-bromo-2-methylbutane"},
            {"smiles": "CC(Cl)(C1CCCCC1)C", "name": "2-chloro-2-methylcyclohexane"},
        ]
        
        # Problem templates for E2 reactions
        self.e2_substrates = [
            {"smiles": "CCCCBr", "name": "1-bromobutane"},
            {"smiles": "CC(Br)CC", "name": "2-bromobutane"},
            {"smiles": "CCC(Br)C", "name": "2-bromopentane"},
        ]
        
        # Problem templates for E1 reactions
        self.e1_substrates = [
            {"smiles": "CC(C)(Br)C", "name": "2-bromo-2-methylpropane"},
            {"smiles": "CC(Cl)(C)CC", "name": "2-chloro-2-methylbutane"},
        ]
        
        # Problem templates for HBr addition (alkenes)
        self.alkenes_for_addition = [
            {"smiles": "C=CC", "name": "propene"},
            {"smiles": "C=CCC", "name": "1-butene"},
            {"smiles": "CC=C", "name": "2-methylpropene"},
            {"smiles": "C=CCCC", "name": "1-pentene"},
        ]
        
        # Problem templates for oxidation (alcohols)
        self.alcohols_for_oxidation = [
            {"smiles": "CCCCO", "name": "1-butanol"},
            {"smiles": "CCCO", "name": "1-propanol"},
            {"smiles": "CCCCCO", "name": "1-pentanol"},
            {"smiles": "CC(O)CCC", "name": "2-pentanol"},
        ]
        
        # Problem templates for bromination (same alkenes as HBr addition)
        self.alkenes_for_bromination = self.alkenes_for_addition
        
        # Problem templates for epoxidation
        self.alkenes_for_epoxidation = self.alkenes_for_addition
        
        # Problem templates for ester formation (acid chlorides)
        self.acid_chlorides = [
            {"smiles": "CC(=O)Cl", "name": "acetyl chloride"},
            {"smiles": "CCC(=O)Cl", "name": "propanoyl chloride"},
            {"smiles": "CCCC(=O)Cl", "name": "butanoyl chloride"},
            {"smiles": "CC(C)C(=O)Cl", "name": "isobutyryl chloride"},
        ]
        
        # Problem templates for Fischer esterification (carboxylic acids)
        self.carboxylic_acids = [
            {"smiles": "CC(=O)O", "name": "acetic acid"},
            {"smiles": "CCC(=O)O", "name": "propanoic acid"},
            {"smiles": "CCCC(=O)O", "name": "butanoic acid"},
            {"smiles": "CC(C)C(=O)O", "name": "isobutyric acid"},
        ]
        
        # Problem templates for nitration (benzene and simple aromatics)
        self.aromatics_for_nitration = [
            {"smiles": "c1ccccc1", "name": "benzene"},
        ]
        
        # Problem templates for Diels-Alder (dienes)
        self.dienes = [
            {"smiles": "C=CC=C", "name": "1,3-butadiene"},
            {"smiles": "CC(=C)C=C", "name": "isoprene"},
            {"smiles": "C=CC(C)=C", "name": "2-methyl-1,3-butadiene"},
        ]
    
    def generate_sn2_problem(self) -> Dict:
        """Generate an SN2 reaction problem"""
        substrate = random.choice(self.sn2_substrates)
        
        problem = {
            "problem_id": f"sn2_{random.randint(1000, 9999)}",
            "problem_type": "predict_product",
            "question": f"Predict the major product when {substrate['name']} reacts with hydroxide ion (OH⁻).",
            "reactant_smiles": substrate["smiles"],
            "reactant_image": self.engine.generate_image(substrate["smiles"]),
            "reagents": "NaOH",
            "conditions": "aqueous, room temperature",
            "difficulty": 1,
            "topic": "SN2 Nucleophilic Substitution"
        }
        
        # Generate correct answer
        correct_product = self.engine.apply_reaction_sn2(substrate["smiles"])
        problem["_answer"] = correct_product  # Store internally, don't send to frontend
        
        return problem
    
    def generate_sn1_problem(self) -> Dict:
        """Generate an SN1 reaction problem"""
        substrate = random.choice(self.sn1_substrates)
        
        problem = {
            "problem_id": f"sn1_{random.randint(1000, 9999)}",
            "problem_type": "predict_product",
            "question": f"Predict the major product when {substrate['name']} reacts with water.",
            "reactant_smiles": substrate["smiles"],
            "reactant_image": self.engine.generate_image(substrate["smiles"]),
            "reagents": "H₂O",
            "conditions": "heat, aqueous",
            "difficulty": 2,
            "topic": "SN1 Nucleophilic Substitution"
        }
        
        correct_product = self.engine.apply_reaction_sn1(substrate["smiles"])
        problem["_answer"] = correct_product
        return problem
    
    def generate_e2_problem(self) -> Dict:
        """Generate an E2 elimination problem"""
        substrate = random.choice(self.e2_substrates)
        
        problem = {
            "problem_id": f"e2_{random.randint(1000, 9999)}",
            "problem_type": "predict_product",
            "question": f"Predict the major elimination product when {substrate['name']} reacts with a strong base.",
            "reactant_smiles": substrate["smiles"],
            "reactant_image": self.engine.generate_image(substrate["smiles"]),
            "reagents": "NaOCH₃ (sodium methoxide)",
            "conditions": "strong base, room temperature",
            "difficulty": 2,
            "topic": "E2 Elimination"
        }
        
        correct_product = self.engine.apply_reaction_e2(substrate["smiles"])
        problem["_answer"] = correct_product
        return problem
    
    def generate_e1_problem(self) -> Dict:
        """Generate an E1 elimination problem"""
        substrate = random.choice(self.e1_substrates)
        
        problem = {
            "problem_id": f"e1_{random.randint(1000, 9999)}",
            "problem_type": "predict_product",
            "question": f"Predict the major elimination product when {substrate['name']} is heated.",
            "reactant_smiles": substrate["smiles"],
            "reactant_image": self.engine.generate_image(substrate["smiles"]),
            "reagents": "Heat",
            "conditions": "elevated temperature, no strong base",
            "difficulty": 2,
            "topic": "E1 Elimination"
        }
        
        correct_product = self.engine.apply_reaction_e1(substrate["smiles"])
        problem["_answer"] = correct_product
        return problem
    
    def generate_hbr_addition_problem(self) -> Dict:
        """Generate an HBr addition problem"""
        substrate = random.choice(self.alkenes_for_addition)
        
        problem = {
            "problem_id": f"hbr_{random.randint(1000, 9999)}",
            "problem_type": "predict_product",
            "question": f"Predict the major product when {substrate['name']} reacts with HBr (Markovnikov addition).",
            "reactant_smiles": substrate["smiles"],
            "reactant_image": self.engine.generate_image(substrate["smiles"]),
            "reagents": "HBr",
            "conditions": "room temperature",
            "difficulty": 2,
            "topic": "Addition to Alkenes"
        }
        
        correct_product = self.engine.apply_reaction_hbr_addition(substrate["smiles"])
        problem["_answer"] = correct_product
        return problem
    
    def generate_hydration_problem(self) -> Dict:
        """Generate an acid-catalyzed hydration problem"""
        substrate = random.choice(self.alkenes_for_addition)
        
        problem = {
            "problem_id": f"hydration_{random.randint(1000, 9999)}",
            "problem_type": "predict_product",
            "question": f"Predict the major product when {substrate['name']} undergoes acid-catalyzed hydration (Markovnikov addition).",
            "reactant_smiles": substrate["smiles"],
            "reactant_image": self.engine.generate_image(substrate["smiles"]),
            "reagents": "H₂O, H⁺",
            "conditions": "acid catalyst",
            "difficulty": 2,
            "topic": "Acid-Catalyzed Hydration"
        }
        
        correct_product = self.engine.apply_reaction_hydration(substrate["smiles"])
        problem["_answer"] = correct_product
        return problem
    
    def generate_oxidation_problem(self) -> Dict:
        """Generate an oxidation problem"""
        substrate = random.choice(self.alcohols_for_oxidation)
        
        problem = {
            "problem_id": f"oxidation_{random.randint(1000, 9999)}",
            "problem_type": "predict_product",
            "question": f"Predict the product when {substrate['name']} is oxidized.",
            "reactant_smiles": substrate["smiles"],
            "reactant_image": self.engine.generate_image(substrate["smiles"]),
            "reagents": "PCC (pyridinium chlorochromate)",
            "conditions": "mild oxidation",
            "difficulty": 2,
            "topic": "Alcohol Oxidation"
        }
        
        correct_product = self.engine.apply_reaction_oxidation(substrate["smiles"])
        problem["_answer"] = correct_product
        return problem
    
    def generate_bromination_problem(self) -> Dict:
        """Generate a bromination problem"""
        substrate = random.choice(self.alkenes_for_bromination)
        
        problem = {
            "problem_id": f"bromination_{random.randint(1000, 9999)}",
            "problem_type": "predict_product",
            "question": f"Predict the product when {substrate['name']} reacts with Br₂.",
            "reactant_smiles": substrate["smiles"],
            "reactant_image": self.engine.generate_image(substrate["smiles"]),
            "reagents": "Br₂",
            "conditions": "room temperature or CCl₄",
            "difficulty": 2,
            "topic": "Electrophilic Addition - Bromination"
        }
        
        correct_product = self.engine.apply_reaction_bromination(substrate["smiles"])
        problem["_answer"] = correct_product
        return problem
    
    def generate_epoxidation_problem(self) -> Dict:
        """Generate an epoxidation problem"""
        substrate = random.choice(self.alkenes_for_epoxidation)
        
        problem = {
            "problem_id": f"epoxidation_{random.randint(1000, 9999)}",
            "problem_type": "predict_product",
            "question": f"Predict the product when {substrate['name']} is treated with a peroxyacid (epoxidation).",
            "reactant_smiles": substrate["smiles"],
            "reactant_image": self.engine.generate_image(substrate["smiles"]),
            "reagents": "mCPBA (meta-chloroperoxybenzoic acid)",
            "conditions": "room temperature",
            "difficulty": 3,
            "topic": "Epoxidation"
        }
        
        correct_product = self.engine.apply_reaction_epoxidation(substrate["smiles"])
        problem["_answer"] = correct_product
        return problem
    
    def generate_ester_formation_problem(self) -> Dict:
        """Generate an ester formation problem"""
        substrate = random.choice(self.acid_chlorides)
        
        problem = {
            "problem_id": f"ester_{random.randint(1000, 9999)}",
            "problem_type": "predict_product",
            "question": f"Predict the product when {substrate['name']} reacts with methanol.",
            "reactant_smiles": substrate["smiles"],
            "reactant_image": self.engine.generate_image(substrate["smiles"]),
            "reagents": "CH₃OH",
            "conditions": "base (pyridine or triethylamine)",
            "difficulty": 2,
            "topic": "Nucleophilic Acyl Substitution"
        }
        
        correct_product = self.engine.apply_reaction_ester_formation(substrate["smiles"])
        problem["_answer"] = correct_product
        return problem
    
    def generate_fischer_esterification_problem(self) -> Dict:
        """Generate a Fischer esterification problem"""
        substrate = random.choice(self.carboxylic_acids)
        
        problem = {
            "problem_id": f"fischer_{random.randint(1000, 9999)}",
            "problem_type": "predict_product",
            "question": f"Predict the product of Fischer esterification of {substrate['name']} with methanol.",
            "reactant_smiles": substrate["smiles"],
            "reactant_image": self.engine.generate_image(substrate["smiles"]),
            "reagents": "CH₃OH, H⁺ (acid catalyst)",
            "conditions": "heat, acid catalyst",
            "difficulty": 2,
            "topic": "Fischer Esterification"
        }
        
        correct_product = self.engine.apply_reaction_fischer_esterification(substrate["smiles"])
        problem["_answer"] = correct_product
        return problem
    
    def generate_nitration_problem(self) -> Dict:
        """Generate a nitration of benzene problem"""
        substrate = random.choice(self.aromatics_for_nitration)
        
        problem = {
            "problem_id": f"nitration_{random.randint(1000, 9999)}",
            "problem_type": "predict_product",
            "question": f"Predict the product when {substrate['name']} undergoes nitration.",
            "reactant_smiles": substrate["smiles"],
            "reactant_image": self.engine.generate_image(substrate["smiles"]),
            "reagents": "HNO₃, H₂SO₄",
            "conditions": "concentrated acids",
            "difficulty": 2,
            "topic": "Electrophilic Aromatic Substitution"
        }
        
        correct_product = self.engine.apply_reaction_nitration_benzene(substrate["smiles"])
        problem["_answer"] = correct_product
        return problem
    
    def generate_diels_alder_problem(self) -> Dict:
        """Generate a Diels-Alder problem"""
        substrate = random.choice(self.dienes)
        
        problem = {
            "problem_id": f"dielsalder_{random.randint(1000, 9999)}",
            "problem_type": "predict_product",
            "question": f"Predict the product of the Diels-Alder reaction between {substrate['name']} and ethylene.",
            "reactant_smiles": substrate["smiles"],
            "reactant_image": self.engine.generate_image(substrate["smiles"]),
            "reagents": "CH₂=CH₂ (ethylene)",
            "conditions": "heat or room temperature",
            "difficulty": 3,
            "topic": "Diels-Alder Reaction"
        }
        
        correct_product = self.engine.apply_reaction_diels_alder(substrate["smiles"])
        problem["_answer"] = correct_product
        return problem
    
    def validate_answer(self, problem_id: str, substrate_smiles: str, 
                       student_answer: str, problem_type: str = "sn2") -> Dict:
        """Validate a student's answer"""
        
        # Generate the correct answer based on problem type
        reaction_map = {
            "sn2": self.engine.apply_reaction_sn2,
            "sn1": self.engine.apply_reaction_sn1,
            "e2": self.engine.apply_reaction_e2,
            "e1": self.engine.apply_reaction_e1,
            "hbr": self.engine.apply_reaction_hbr_addition,
            "hydration": self.engine.apply_reaction_hydration,
            "oxidation": self.engine.apply_reaction_oxidation,
            "bromination": self.engine.apply_reaction_bromination,
            "epoxidation": self.engine.apply_reaction_epoxidation,
            "ester": self.engine.apply_reaction_ester_formation,
            "fischer": self.engine.apply_reaction_fischer_esterification,
            "nitration": self.engine.apply_reaction_nitration_benzene,
            "dielsalder": self.engine.apply_reaction_diels_alder,
        }
        
        if problem_type not in reaction_map:
            return {"correct": False, "message": "Unknown problem type"}
        
        print(f"Validating answer for problem_type={problem_type}, substrate={substrate_smiles}")
        correct_answer = reaction_map[problem_type](substrate_smiles)
        print(f"Correct answer computed: {correct_answer}")
        
        if correct_answer is None:
            print(f"ERROR: Failed to compute correct answer for {problem_type} with substrate {substrate_smiles}")
            return {
                "correct": False,
                "message": "Error processing reaction - please report this problem to your instructor"
            }
        
        # Explanations for each reaction type
        explanations = {
            "sn2": "The hydroxide ion acts as a nucleophile, attacking the carbon bearing the halogen from the backside, resulting in inversion of configuration (if chiral) and formation of the alcohol.",
            "sn1": "The reaction proceeds through a carbocation intermediate. The leaving group (halogen) departs first, forming a planar carbocation, which is then attacked by water from either side, leading to a racemic mixture if the carbon is chiral.",
            "e2": "In this E2 elimination, a strong base abstracts a β-hydrogen while the halogen leaves simultaneously in a concerted mechanism, forming a C=C double bond. The reaction follows Zaitsev's rule, favoring the more substituted alkene.",
            "e1": "The reaction proceeds in two steps: first, the leaving group departs to form a carbocation intermediate, then a proton is removed from a β-carbon to form the alkene. The major product follows Zaitsev's rule.",
            "hbr": "HBr adds across the double bond following Markovnikov's rule: the hydrogen adds to the carbon with more hydrogens, and the bromine adds to the more substituted carbon, forming the more stable carbocation intermediate.",
            "hydration": "In acid-catalyzed hydration, the alkene is protonated to form the more stable carbocation (Markovnikov's rule), which is then attacked by water. Deprotonation gives the alcohol with the OH group on the more substituted carbon.",
            "oxidation": "Oxidation removes hydrogen from the alcohol. Primary alcohols (R-CH₂-OH) are oxidized to aldehydes (R-CHO), while secondary alcohols (R-CH(OH)-R') are oxidized to ketones (R-CO-R'). The oxidizing agent (PCC) removes two hydrogens from the alcohol group.",
            "bromination": "Bromination occurs via a cyclic bromonium ion intermediate. The two bromines add anti to each other across the double bond. This is an example of electrophilic addition with a cyclic transition state, resulting in stereospecific anti addition.",
            "epoxidation": "The peroxyacid transfers an oxygen to the alkene in a concerted mechanism, forming a three-membered ring (epoxide). This is a stereospecific syn addition, where the stereochemistry of the alkene is preserved in the epoxide.",
            "ester": "This is a nucleophilic acyl substitution reaction. The alcohol attacks the carbonyl carbon of the acid chloride, forming a tetrahedral intermediate. The chloride leaving group then departs, forming the ester. A base is used to neutralize the HCl produced.",
            "fischer": "Fischer esterification is an equilibrium reaction catalyzed by acid. The carboxylic acid is protonated, making the carbonyl more electrophilic. The alcohol attacks, forming a tetrahedral intermediate. Water is eliminated to form the ester. The reaction is driven forward by removing water or using excess alcohol.",
            "nitration": "Electrophilic aromatic substitution begins with formation of the nitronium ion (NO₂⁺) from HNO₃ and H₂SO₄. The electrophile attacks the benzene ring, forming a resonance-stabilized arenium ion intermediate. Deprotonation restores aromaticity, giving nitrobenzene.",
            "dielsalder": "The Diels-Alder is a [4+2] cycloaddition reaction between a conjugated diene and a dienophile. It's a concerted pericyclic reaction that forms two new σ-bonds and one new π-bond simultaneously, creating a six-membered ring. The reaction is stereospecific and follows the endo rule for substituted dienophiles."
        }
        
        # Compare student answer with correct answer
        is_correct = self.engine.compare_molecules(
            student_answer, 
            correct_answer,
            ignore_stereochemistry=False
        )
        
        if is_correct:
            return {
                "correct": True,
                "message": "Correct! Well done!",
                "explanation": explanations.get(problem_type, "Good job!"),
                "correct_answer_smiles": correct_answer
            }
        else:
            # Check if they're close (same without stereochemistry)
            close = self.engine.compare_molecules(
                student_answer,
                correct_answer,
                ignore_stereochemistry=True
            )
            
            if close:
                return {
                    "correct": False,
                    "message": "Close! Check the stereochemistry.",
                    "hints": [
                        f"Review the stereochemistry of {problem_type.upper()} reactions",
                        "Consider the mechanism and approach of the nucleophile/base"
                    ]
                }
            else:
                return {
                    "correct": False,
                    "message": f"Not quite. Review {problem_type.upper()} reactions.",
                    "hints": [
                        f"Review the mechanism for {problem_type.upper()} reactions",
                        "Consider what happens to the functional groups involved"
                    ],
                    "correct_answer_smiles": correct_answer
                }

