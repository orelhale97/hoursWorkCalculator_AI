# Work Hours Calculator

A simple React application for calculating daily work hours with start/end time tracking.

## Features

- **Time Input**: Enter time in HH:MM format
- **Start/End Cycle**: First click records start time, second click records end time
- **Multiple Sessions**: Track multiple work sessions throughout the day
- **Automatic Calculation**: Calculate total work hours across all sessions
- **Clean Interface**: Simple and intuitive user interface

## How to Use

1. **Start a Session**: Enter a time (e.g., "09:00") and click "Start Time"
2. **End a Session**: Enter the end time (e.g., "17:00") and click "End Time"
3. **Add More Sessions**: Repeat the process for additional work periods
4. **Calculate Total**: Click "Calculate Total Hours" to see your total work time
5. **Clear All**: Use "Clear All" to reset and start over

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view the app in your browser

## Technical Details

- **React 18**: Modern React with hooks
- **Component State**: All data stored in component state (no external storage)
- **Time Handling**: Automatic calculation of time differences
- **Responsive Design**: Works on desktop and mobile devices

## Project Structure

```
src/
├── App.js          # Main application component
├── App.css         # Application styles
├── index.js        # React entry point
└── index.css       # Global styles
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

