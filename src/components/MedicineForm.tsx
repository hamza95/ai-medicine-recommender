import React, { useState } from 'react';
import './MedicineForm.css';

interface MedicineFormProps {
  onSubmit: (symptoms: string, age: number, weight: number, allergies: string[]) => void;
}

const MedicineForm: React.FC<MedicineFormProps> = ({ onSubmit }) => {
  const [symptoms, setSymptoms] = useState('');
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');
  const [allergies, setAllergies] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    const allergiesArray = allergies.split(',').map(allergy => allergy.trim()).filter(allergy => allergy);
    
    onSubmit(
      symptoms,
      parseInt(age) || 0,
      parseFloat(weight) || 0,
      allergiesArray
    );
    
    setIsLoading(false);
  };

  return (
    <div className="medicine-form-container">
      <form className="medicine-form" onSubmit={handleSubmit}>
        <h2 className="form-title">Get Medicine Recommendations</h2>
        
        <div className="form-group">
          <label htmlFor="symptoms" className="form-label">Symptoms</label>
          <textarea
            id="symptoms"
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            placeholder="Describe your symptoms in detail..."
            className="form-textarea"
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="age" className="form-label">Age</label>
            <input
              type="number"
              id="age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="Enter your age"
              className="form-input"
              min="1"
              max="120"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="weight" className="form-label">Weight (kg)</label>
            <input
              type="number"
              id="weight"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="Enter your weight"
              className="form-input"
              min="1"
              max="300"
              step="0.1"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="allergies" className="form-label">Allergies (comma-separated)</label>
          <input
            type="text"
            id="allergies"
            value={allergies}
            onChange={(e) => setAllergies(e.target.value)}
            placeholder="e.g., penicillin, aspirin, peanuts"
            className="form-input"
          />
        </div>

        <button 
          type="submit" 
          className="submit-button"
          disabled={isLoading}
        >
          {isLoading ? 'Analyzing...' : 'Get Recommendations'}
        </button>
      </form>
    </div>
  );
};

export default MedicineForm;
