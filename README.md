# Medicine Recommender

A modern React application that provides AI-powered medicine recommendations based on user symptoms and medical information.

## Features

- **Symptom Analysis**: Input detailed symptoms for personalized recommendations
- **Medical Profile**: Include age, weight, and allergies for better accuracy
- **Smart Recommendations**: AI-powered medicine suggestions with dosage and safety information
- **Modern UI**: Beautiful, responsive design with custom fonts
- **Safety First**: Includes side effects and contraindications for each recommendation

## Technology Stack

- **React 18** with TypeScript
- **CSS3** with modern design patterns
- **Google Fonts**: DM Sans (body text) and Wasted Vindey (titles)
- **Responsive Design** for all devices

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd medicine-recommender
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── components/
│   ├── Header.tsx              # App header with title
│   ├── Header.css
│   ├── MedicineForm.tsx        # Input form for symptoms
│   ├── MedicineForm.css
│   ├── MedicineRecommendations.tsx  # Display recommendations
│   ├── MedicineRecommendations.css
│   ├── Footer.tsx              # App footer with disclaimer
│   └── Footer.css
├── App.tsx                     # Main app component
├── App.css                     # Global styles
├── index.tsx                   # App entry point
└── index.css                   # Global CSS reset
```

## Component Architecture

The application follows a modular component architecture:

- **Header**: Displays the app title and subtitle
- **MedicineForm**: Collects user symptoms and medical information
- **MedicineRecommendations**: Displays AI-generated medicine recommendations
- **Footer**: Contains important disclaimers and copyright information

## Design System

### Fonts
- **Titles**: Wasted Vindey (Google Fonts)
- **Body Text**: DM Sans (Google Fonts)

### Color Scheme
- Primary: Purple gradient (#667eea to #764ba2)
- Background: Light gradient (#f5f7fa to #c3cfe2)
- Text: Dark gray (#333)
- Accents: Various shades of gray

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## Important Disclaimer

⚠️ **This application provides general recommendations only. Always consult with a healthcare professional before taking any medication.**

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
