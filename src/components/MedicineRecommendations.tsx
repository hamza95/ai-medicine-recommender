import React from 'react';
import './MedicineRecommendations.css';

interface Medicine {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  sideEffects: string[];
  contraindications: string[];
  description: string;
}

interface MedicineRecommendationsProps {
  recommendations: Medicine[];
  isLoading: boolean;
}

const MedicineRecommendations: React.FC<MedicineRecommendationsProps> = ({ 
  recommendations, 
  isLoading 
}) => {
  if (isLoading) {
    return (
      <div className="recommendations-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p className="loading-text">Analyzing symptoms and generating recommendations...</p>
        </div>
      </div>
    );
  }

  if (recommendations.length === 0) {
    return null;
  }

  return (
    <div className="recommendations-container">
      <h2 className="recommendations-title">Recommended Medicines</h2>
      <div className="recommendations-grid">
        {recommendations.map((medicine, index) => (
          <div key={index} className="medicine-card">
            <h3 className="medicine-name">{medicine.name}</h3>
            <p className="medicine-description">{medicine.description}</p>
            
            <div className="medicine-details">
              <div className="detail-item">
                <span className="detail-label">Dosage:</span>
                <span className="detail-value">{medicine.dosage}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Frequency:</span>
                <span className="detail-value">{medicine.frequency}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Duration:</span>
                <span className="detail-value">{medicine.duration}</span>
              </div>
            </div>

            {medicine.sideEffects.length > 0 && (
              <div className="medicine-section">
                <h4 className="section-title">Side Effects</h4>
                <ul className="side-effects-list">
                  {medicine.sideEffects.map((effect, idx) => (
                    <li key={idx} className="side-effect-item">{effect}</li>
                  ))}
                </ul>
              </div>
            )}

            {medicine.contraindications.length > 0 && (
              <div className="medicine-section">
                <h4 className="section-title">Contraindications</h4>
                <ul className="contraindications-list">
                  {medicine.contraindications.map((contraindication, idx) => (
                    <li key={idx} className="contraindication-item">{contraindication}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MedicineRecommendations;
