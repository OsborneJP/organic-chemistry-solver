from rdkit import Chem
from rdkit.Chem import AllChem, Draw
from rdkit.Chem import Descriptors
import base64
from io import BytesIO

class ChemistryEngine:
    """Core chemistry operations using RDKit"""
    
    @staticmethod
    def validate_smiles(smiles: str) -> bool:
        """Check if SMILES string is valid"""
        try:
            mol = Chem.MolFromSmiles(smiles)
            return mol is not None
        except:
            return False
    
    @staticmethod
    def canonicalize_smiles(smiles: str) -> str:
        """Convert SMILES to canonical form for comparison"""
        try:
            mol = Chem.MolFromSmiles(smiles)
            if mol is None:
                return None
            return Chem.MolToSmiles(mol)
        except:
            return None
    
    @staticmethod
    def compare_molecules(smiles1: str, smiles2: str, 
                         ignore_stereochemistry: bool = False) -> bool:
        """Compare two molecules for equality"""
        try:
            mol1 = Chem.MolFromSmiles(smiles1)
            mol2 = Chem.MolFromSmiles(smiles2)
            
            if mol1 is None or mol2 is None:
                return False
            
            if ignore_stereochemistry:
                # Remove stereochemistry information
                Chem.RemoveStereochemistry(mol1)
                Chem.RemoveStereochemistry(mol2)
            
            # Compare canonical SMILES
            can1 = Chem.MolToSmiles(mol1)
            can2 = Chem.MolToSmiles(mol2)
            
            return can1 == can2
        except:
            return False
    
    @staticmethod
    def generate_image(smiles: str, width: int = 300, height: int = 300) -> str:
        """Generate base64-encoded PNG image of molecule"""
        try:
            mol = Chem.MolFromSmiles(smiles)
            if mol is None:
                return None
            
            AllChem.Compute2DCoords(mol)
            img = Draw.MolToImage(mol, size=(width, height))
            
            buffered = BytesIO()
            img.save(buffered, format="PNG")
            img_str = base64.b64encode(buffered.getvalue()).decode()
            
            return f"data:image/png;base64,{img_str}"
        except:
            return None
    
    @staticmethod
    def generate_mechanism_images(reaction_type: str, substrate_smiles: str) -> dict:
        """Generate RDKit images for mechanism steps with proper chemical structures"""
        mechanism_data = {
            "reaction_type": reaction_type,
            "steps": []
        }
        
        if reaction_type == "sn2":
            # Reactants
            mechanism_data["steps"].append({
                "description": "Nucleophile attacks carbon from backside",
                "structures": [
                    {"smiles": "[OH-]", "label": "HO⁻", "type": "nucleophile"},
                    {"smiles": substrate_smiles, "label": "Substrate", "type": "substrate"}
                ],
                "arrows": ["nucleophilic_attack", "leaving_group_departs"]
            })
            # Product
            product_smiles = ChemistryEngine.apply_reaction_sn2(substrate_smiles)
            if product_smiles:
                mechanism_data["steps"].append({
                    "description": "Product with inverted stereochemistry",
                    "structures": [
                        {"smiles": product_smiles, "label": "Alcohol", "type": "product"},
                        {"smiles": "[Br-]", "label": "Br⁻", "type": "leaving_group"}
                    ]
                })
            
        elif reaction_type == "e2":
            # Reactants
            mechanism_data["steps"].append({
                "description": "Base abstracts β-hydrogen; C-Br bond breaks",
                "structures": [
                    {"smiles": "[OH-]", "label": "Base", "type": "base"},
                    {"smiles": substrate_smiles, "label": "Substrate", "type": "substrate"}
                ],
                "arrows": ["proton_abstraction", "pi_bond_formation", "leaving_group_departs"]
            })
            # Product
            product_smiles = ChemistryEngine.apply_reaction_e2(substrate_smiles)
            if product_smiles:
                mechanism_data["steps"].append({
                    "description": "Alkene formed via anti-periplanar elimination",
                    "structures": [
                        {"smiles": product_smiles, "label": "Alkene", "type": "product"}
                    ]
                })
            
        elif reaction_type == "bromination":
            # Step 1: Formation of bromonium ion
            mechanism_data["steps"].append({
                "description": "Bromonium ion formation",
                "structures": [
                    {"smiles": substrate_smiles, "label": "Alkene", "type": "substrate"},
                    {"smiles": "BrBr", "label": "Br₂", "type": "reagent"}
                ]
            })
            # Step 2: Product
            product_smiles = ChemistryEngine.apply_reaction_bromination(substrate_smiles)
            if product_smiles:
                mechanism_data["steps"].append({
                    "description": "Anti addition of bromine",
                    "structures": [
                        {"smiles": product_smiles, "label": "Dibromide", "type": "product"}
                    ]
                })
        
        # Generate images for all structures
        for step in mechanism_data["steps"]:
            for structure in step["structures"]:
                structure["image"] = ChemistryEngine.generate_image(structure["smiles"], 220, 220)
        
        return mechanism_data
    
    @staticmethod
    def get_molecular_properties(smiles: str) -> dict:
        """Get basic molecular properties"""
        try:
            mol = Chem.MolFromSmiles(smiles)
            if mol is None:
                return None
            
            return {
                "molecular_weight": Descriptors.MolWt(mol),
                "logP": Descriptors.MolLogP(mol),
                "num_rotatable_bonds": Descriptors.NumRotatableBonds(mol),
                "num_hbd": Descriptors.NumHDonors(mol),
                "num_hba": Descriptors.NumHAcceptors(mol),
            }
        except:
            return None
    
    @staticmethod
    def apply_reaction_sn2(alkyl_halide_smiles: str) -> str:
        """
        SN2 reaction: R-X + OH- → R-OH + X-
        Primary and secondary alkyl halides
        """
        try:
            rxn = AllChem.ReactionFromSmarts('[C:1][Cl,Br,I]>>[C:1][OH]')
            mol = Chem.MolFromSmiles(alkyl_halide_smiles)
            if mol is None:
                return None
            
            products = rxn.RunReactants((mol,))
            if products:
                product_mol = products[0][0]
                Chem.SanitizeMol(product_mol)
                return Chem.MolToSmiles(product_mol)
            return None
        except Exception as e:
            print(f"SN2 Reaction error: {e}")
            return None
    
    @staticmethod
    def apply_reaction_sn1(alkyl_halide_smiles: str) -> str:
        """
        SN1 reaction: R-X + H2O → R-OH + HX
        Tertiary alkyl halides, forms carbocation intermediate
        """
        try:
            rxn = AllChem.ReactionFromSmarts('[C:1][Cl,Br,I]>>[C:1][OH]')
            mol = Chem.MolFromSmiles(alkyl_halide_smiles)
            if mol is None:
                return None
            
            products = rxn.RunReactants((mol,))
            if products:
                product_mol = products[0][0]
                Chem.SanitizeMol(product_mol)
                return Chem.MolToSmiles(product_mol)
            return None
        except Exception as e:
            print(f"SN1 Reaction error: {e}")
            return None
    
    @staticmethod
    def apply_reaction_e2(alkyl_halide_smiles: str) -> str:
        """
        E2 elimination: R-CH2-CH2-X + base → R-CH=CH2 + HX + base
        Requires beta hydrogen
        """
        try:
            # E2 elimination: remove H from beta carbon and halogen
            # [C:1][C:2]([H:3])[Cl,Br,I] >> [C:1]=[C:2]
            rxn = AllChem.ReactionFromSmarts('[C:1][C:2][Cl,Br,I]>>[C:1]=[C:2]')
            mol = Chem.MolFromSmiles(alkyl_halide_smiles)
            if mol is None:
                return None
            
            products = rxn.RunReactants((mol,))
            if products:
                product_mol = products[0][0]
                Chem.SanitizeMol(product_mol)
                return Chem.MolToSmiles(product_mol)
            return None
        except Exception as e:
            print(f"E2 Reaction error: {e}")
            return None
    
    @staticmethod
    def apply_reaction_e1(alkyl_halide_smiles: str) -> str:
        """
        E1 elimination: R-CH2-CH(X)-R' + heat → R-CH=CH-R' + HX
        Goes through carbocation intermediate
        """
        try:
            rxn = AllChem.ReactionFromSmarts('[C:1][C:2][Cl,Br,I]>>[C:1]=[C:2]')
            mol = Chem.MolFromSmiles(alkyl_halide_smiles)
            if mol is None:
                return None
            
            products = rxn.RunReactants((mol,))
            if products:
                product_mol = products[0][0]
                Chem.SanitizeMol(product_mol)
                return Chem.MolToSmiles(product_mol)
            return None
        except Exception as e:
            print(f"E1 Reaction error: {e}")
            return None
    
    @staticmethod
    def apply_reaction_hbr_addition(alkene_smiles: str) -> str:
        """
        HBr addition to alkene: R-CH=CH2 + HBr → R-CHBr-CH3
        Markovnikov addition
        """
        try:
            # Add H to less substituted carbon, Br to more substituted
            rxn = AllChem.ReactionFromSmarts('[C:1]=[C:2]>>[C:1][C:2]Br')
            mol = Chem.MolFromSmiles(alkene_smiles)
            if mol is None:
                return None
            
            products = rxn.RunReactants((mol,))
            if products:
                product_mol = products[0][0]
                Chem.SanitizeMol(product_mol)
                return Chem.MolToSmiles(product_mol)
            return None
        except Exception as e:
            print(f"HBr Addition error: {e}")
            return None
    
    @staticmethod
    def apply_reaction_hydration(alkene_smiles: str) -> str:
        """
        Acid-catalyzed hydration: R-CH=CH2 + H2O/H+ → R-CH(OH)-CH3
        Markovnikov addition
        """
        try:
            rxn = AllChem.ReactionFromSmarts('[C:1]=[C:2]>>[C:1][C:2]O')
            mol = Chem.MolFromSmiles(alkene_smiles)
            if mol is None:
                return None
            
            products = rxn.RunReactants((mol,))
            if products:
                product_mol = products[0][0]
                Chem.SanitizeMol(product_mol)
                return Chem.MolToSmiles(product_mol)
            return None
        except Exception as e:
            print(f"Hydration error: {e}")
            return None
    
    @staticmethod
    def apply_reaction_bromination(alkene_smiles: str) -> str:
        """
        Bromination: R-CH=CH-R' + Br2 → R-CHBr-CHBr-R'
        Anti addition via bromonium ion
        """
        try:
            # Add Br to both carbons of double bond
            rxn = AllChem.ReactionFromSmarts('[C:1]=[C:2]>>[C:1](Br)[C:2]Br')
            mol = Chem.MolFromSmiles(alkene_smiles)
            if mol is None:
                return None
            
            products = rxn.RunReactants((mol,))
            if products:
                product_mol = products[0][0]
                Chem.SanitizeMol(product_mol)
                return Chem.MolToSmiles(product_mol)
            return None
        except Exception as e:
            print(f"Bromination error: {e}")
            return None
    
    @staticmethod
    def apply_reaction_epoxidation(alkene_smiles: str) -> str:
        """
        Epoxidation: R-CH=CH-R' + mCPBA → epoxide
        """
        try:
            # Convert C=C to three-membered ring with O
            rxn = AllChem.ReactionFromSmarts('[C:1]=[C:2]>>[C:1]1[C:2]O1')
            mol = Chem.MolFromSmiles(alkene_smiles)
            if mol is None:
                return None
            
            products = rxn.RunReactants((mol,))
            if products:
                product_mol = products[0][0]
                Chem.SanitizeMol(product_mol)
                return Chem.MolToSmiles(product_mol)
            return None
        except Exception as e:
            print(f"Epoxidation error: {e}")
            return None
    
    @staticmethod
    def apply_reaction_ester_formation(acid_chloride_smiles: str) -> str:
        """
        Ester formation: R-COCl + CH3OH → R-COOCH3
        """
        try:
            # Replace Cl with OCH3
            rxn = AllChem.ReactionFromSmarts('[C:1](=[O:2])[Cl]>>[C:1](=[O:2])OC')
            mol = Chem.MolFromSmiles(acid_chloride_smiles)
            if mol is None:
                return None
            
            products = rxn.RunReactants((mol,))
            if products:
                product_mol = products[0][0]
                Chem.SanitizeMol(product_mol)
                return Chem.MolToSmiles(product_mol)
            return None
        except Exception as e:
            print(f"Ester formation error: {e}")
            return None
    
    @staticmethod
    def apply_reaction_fischer_esterification(carboxylic_acid_smiles: str) -> str:
        """
        Fischer esterification: R-COOH + CH3OH/H+ → R-COOCH3
        """
        try:
            # Replace OH with OCH3
            rxn = AllChem.ReactionFromSmarts('[C:1](=[O:2])[OH]>>[C:1](=[O:2])OC')
            mol = Chem.MolFromSmiles(carboxylic_acid_smiles)
            if mol is None:
                return None
            
            products = rxn.RunReactants((mol,))
            if products:
                product_mol = products[0][0]
                Chem.SanitizeMol(product_mol)
                return Chem.MolToSmiles(product_mol)
            return None
        except Exception as e:
            print(f"Fischer esterification error: {e}")
            return None
    
    @staticmethod
    def apply_reaction_nitration_benzene(benzene_smiles: str) -> str:
        """
        Nitration of benzene: C6H6 + HNO3/H2SO4 → C6H5NO2
        """
        try:
            # Add NO2 group to benzene
            rxn = AllChem.ReactionFromSmarts('[c:1][c:2][c:3][c:4][c:5][c:6]>>[c:1][c:2][c:3]([N+](=O)[O-])[c:4][c:5][c:6]')
            mol = Chem.MolFromSmiles(benzene_smiles)
            if mol is None:
                return None
            
            products = rxn.RunReactants((mol,))
            if products:
                product_mol = products[0][0]
                Chem.SanitizeMol(product_mol)
                return Chem.MolToSmiles(product_mol)
            return None
        except Exception as e:
            print(f"Nitration error: {e}")
            return None
    
    @staticmethod
    def apply_reaction_diels_alder(diene_smiles: str) -> str:
        """
        Diels-Alder: 1,3-butadiene + ethene → cyclohexene
        """
        try:
            # [4+2] cycloaddition
            rxn = AllChem.ReactionFromSmarts('[C:1]=[C:2][C:3]=[C:4].[C:5]=[C:6]>>[C:1]1[C:2]=[C:3][C:4][C:6][C:5]1')
            mol = Chem.MolFromSmiles(diene_smiles)
            dienophile = Chem.MolFromSmiles('C=C')  # Simple dienophile
            if mol is None or dienophile is None:
                return None
            
            products = rxn.RunReactants((mol, dienophile))
            if products:
                product_mol = products[0][0]
                Chem.SanitizeMol(product_mol)
                return Chem.MolToSmiles(product_mol)
            return None
        except Exception as e:
            print(f"Diels-Alder error: {e}")
            return None
    
    @staticmethod
    def apply_reaction_oxidation(alcohol_smiles: str) -> str:
        """
        Oxidation of primary alcohol: R-CH2-OH + [O] → R-CHO
        Or secondary alcohol: R-CH(OH)-R' + [O] → R-CO-R'
        """
        try:
            mol = Chem.MolFromSmiles(alcohol_smiles)
            if mol is None:
                return None
            
            # Try primary alcohol to aldehyde first
            rxn_primary = AllChem.ReactionFromSmarts('[C:1][CH2:2][OH]>>[C:1][CH:2]=O')
            products = rxn_primary.RunReactants((mol,))
            if products:
                product_mol = products[0][0]
                Chem.SanitizeMol(product_mol)
                return Chem.MolToSmiles(product_mol)
            
            # If that didn't work, try secondary alcohol to ketone
            rxn_secondary = AllChem.ReactionFromSmarts('[C:1][CH:2]([OH])[C:3]>>[C:1][C:2](=[O])[C:3]')
            products = rxn_secondary.RunReactants((mol,))
            if products:
                product_mol = products[0][0]
                Chem.SanitizeMol(product_mol)
                return Chem.MolToSmiles(product_mol)
            
            return None
        except Exception as e:
            print(f"Oxidation error: {e}")
            return None

