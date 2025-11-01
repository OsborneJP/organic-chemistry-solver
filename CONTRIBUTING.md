# Contributing to Organic Chemistry Problem Solver

Thank you for your interest in contributing! This project aims to provide an excellent learning tool for organic chemistry students.

## Ways to Contribute

### 1. Report Bugs
- Check if the bug has already been reported in [Issues](https://github.com/OsborneJP/organic-chemistry-solver/issues)
- If not, create a new issue with:
  - Clear title
  - Steps to reproduce
  - Expected vs actual behavior
  - Browser and OS information

### 2. Suggest Features
- Open an issue with the "enhancement" label
- Describe the educational value
- Explain the use case
- Consider implementation complexity

### 3. Improve Documentation
- Fix typos or unclear explanations
- Add examples
- Improve installation instructions
- Create tutorials

### 4. Add Reaction Types
We welcome new reaction mechanisms! Priority areas:
- Substituted aromatic EAS reactions
- Aldol condensations
- Grignard reactions
- More pericyclic reactions
- Organometallic chemistry

### 5. Enhance Visualizations
- Improve mechanism diagrams
- Add 3D structure viewers
- Create interactive tutorials
- Add spectroscopy integration

## Development Setup

1. **Fork the repository**
2. **Clone your fork**:
   ```bash
   git clone https://github.com/OsborneJP/organic-chemistry-solver.git
   cd organic-chemistry-solver
   ```

3. **Set up development environment**:
   ```bash
   # Create conda environment
   conda create -n orgchem python=3.10 rdkit -c conda-forge
   conda activate orgchem
   
   # Install dependencies
   cd backend
   pip install -r requirements.txt
   ```

4. **Create a feature branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

5. **Make your changes**

6. **Test your changes**:
   ```bash
   # Run backend
   cd backend
   uvicorn app:app --reload --host 127.0.0.1 --port 7000
   
   # Test in browser
   # Open frontend/index.html or serve via HTTP server
   ```

7. **Commit with clear messages**:
   ```bash
   git add .
   git commit -m "Add: Brief description of changes
   
   Detailed explanation of what changed and why.
   Addresses issue #XX if applicable."
   ```

8. **Push to your fork**:
   ```bash
   git push origin feature/your-feature-name
   ```

9. **Create a Pull Request**

## Code Style Guidelines

### Python (Backend)
- Follow PEP 8
- Use type hints where appropriate
- Add docstrings for functions
- Keep functions focused and testable
- Use meaningful variable names

Example:
```python
def validate_smiles(smiles: str) -> bool:
    """Validate a SMILES string using RDKit.
    
    Args:
        smiles: SMILES notation string to validate
        
    Returns:
        True if valid, False otherwise
    """
    try:
        mol = Chem.MolFromSmiles(smiles)
        return mol is not None
    except:
        return False
```

### JavaScript (Frontend)
- Use modern ES6+ syntax
- Add comments for complex logic
- Keep functions small and focused
- Use descriptive variable names
- Handle errors gracefully

Example:
```javascript
async function loadNewProblem() {
    try {
        const response = await fetch(`${API_BASE}/problem/new`);
        if (!response.ok) {
            throw new Error('Failed to load problem');
        }
        const problem = await response.json();
        displayProblem(problem);
    } catch (error) {
        console.error('Error loading problem:', error);
        alert('Error loading problem. Please try again.');
    }
}
```

## Adding New Reaction Types

To add a new reaction:

1. **Update `chemistry_engine.py`**:
   ```python
   @staticmethod
   def apply_reaction_YOUR_REACTION(substrate_smiles: str) -> str:
       """Brief description of reaction"""
       # Implement using RDKit reaction SMARTS
       pass
   ```

2. **Update `problems.py`**:
   ```python
   def generate_YOUR_REACTION_problem(self) -> dict:
       """Generate problem for your reaction"""
       # Add substrate list
       # Create problem dictionary
       pass
   ```

3. **Update `app.py`**:
   - Add to `problem_generators` dict
   - Add to `/api/problems/topics` endpoint

4. **Test thoroughly**:
   - Verify SMARTS pattern works
   - Test with various substrates
   - Check answer validation
   - Test mechanism display

## Chemical Accuracy

This is an educational tool - accuracy is critical:

- ✅ Verify stereochemistry
- ✅ Check regiochemistry
- ✅ Confirm reaction conditions
- ✅ Validate mechanisms
- ✅ Use standard organic chemistry nomenclature
- ✅ Test with multiple substrates

## Pull Request Process

1. **Title**: Clear, concise description
2. **Description**: 
   - What changed?
   - Why was it changed?
   - How was it tested?
   - Screenshots if UI changed
3. **Checklist**:
   - [ ] Code follows style guidelines
   - [ ] Self-review completed
   - [ ] Tested locally
   - [ ] Documentation updated
   - [ ] Chemical accuracy verified

## Questions?

- Open an issue with the "question" label
- Email: chemistry@manchester.edu
- Check existing documentation

## Code of Conduct

- Be respectful and constructive
- Focus on educational value
- Welcome newcomers
- Assume good faith
- Help maintain code quality

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for helping make organic chemistry education more interactive and accessible! 🧪

