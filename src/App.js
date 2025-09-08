import React, { useState, useRef, useEffect } from 'react';
import './App.css';

function App() {
  const [hoursInput, setHoursInput] = useState('07');
  const [minutesInput, setMinutesInput] = useState('00');
  const [workSessions, setWorkSessions] = useState([]);
  const [currentSession, setCurrentSession] = useState(null);
  const [totalHours, setTotalHours] = useState(0);
  const [lastEnteredTime, setLastEnteredTime] = useState('07:00');
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  
  // Refs for input fields
  const hoursInputRef = useRef(null);
  const minutesInputRef = useRef(null);
  const shouldSaveRef = useRef(false);

  // localStorage helper functions
  const saveToLocalStorage = (data) => {
    try {
      localStorage.setItem('workHoursCalculator', JSON.stringify(data));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  };

  const loadFromLocalStorage = () => {
    try {
      const saved = localStorage.getItem('workHoursCalculator');
      return saved ? JSON.parse(saved) : null;
    } catch (error) {
      console.error('Error loading from localStorage:', error);
      return null;
    }
  };

  const clearLocalStorage = () => {
    try {
      localStorage.removeItem('workHoursCalculator');
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  };


  // Load data from localStorage on app start
  useEffect(() => {
    const savedData = loadFromLocalStorage();
    if (savedData) {
      setWorkSessions(savedData.workSessions || []);
      setCurrentSession(savedData.currentSession || null);
      setTotalHours(savedData.totalHours || 0);
      setLastEnteredTime(savedData.lastEnteredTime || '07:00');
      
      // Set input fields from last entered time
      const [hours, minutes] = (savedData.lastEnteredTime || '07:00').split(':');
      setHoursInput(hours);
      setMinutesInput(minutes);
    }
    
    // Mark initial load as complete and enable saving
    setTimeout(() => {
      setIsInitialLoad(false);
      shouldSaveRef.current = true;
    }, 100);
  }, []);

  // Save data to localStorage whenever state changes (but not during initial load)
  useEffect(() => {
    if (shouldSaveRef.current) {
      const dataToSave = {
        workSessions,
        currentSession,
        totalHours,
        lastEnteredTime
      };
      saveToLocalStorage(dataToSave);
    }
  }, [workSessions, currentSession, totalHours, lastEnteredTime]);

  // Helper function to get current time as string
  const getCurrentTimeString = () => {
    return `${hoursInput.padStart(2, '0')}:${minutesInput.padStart(2, '0')}`;
  };

  // Helper function to validate and format hours input
  const handleHoursChange = (value) => {
    // Only allow digits and limit to 2 characters
    const cleanValue = value.replace(/\D/g, '').slice(0, 2);
    setHoursInput(cleanValue);
    
    // Auto-focus to minutes when 2 digits are entered
    if (cleanValue.length === 2) {
      minutesInputRef.current?.focus();
    }
  };

  // Helper function to validate and format minutes input
  const handleMinutesChange = (value) => {
    // Only allow digits and limit to 2 characters
    const cleanValue = value.replace(/\D/g, '').slice(0, 2);
    setMinutesInput(cleanValue);
  };

  // Helper function to select all text on focus
  const handleInputFocus = (event) => {
    event.target.select();
  };


  // Helper function to parse time string (HH:MM) to minutes
  const parseTimeToMinutes = (timeStr) => {
    const [hours, minutes] = timeStr.split(':').map(Number);
    return hours * 60 + minutes;
  };

  // Helper function to format minutes to HH:MM
  const formatMinutesToTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
  };

  // Helper function to calculate time difference in minutes
  const calculateTimeDifference = (startTime, endTime) => {
    const startMinutes = parseTimeToMinutes(startTime);
    const endMinutes = parseTimeToMinutes(endTime);
    
    // Handle case where end time is next day
    if (endMinutes < startMinutes) {
      return (24 * 60) - startMinutes + endMinutes;
    }
    
    return endMinutes - startMinutes;
  };

  // Calculate total hours
  const calculateTotalHours = (sessions, currentSession) => {
    let totalMinutes = 0;
    
    // Add completed sessions
    sessions.forEach(session => {
      totalMinutes += calculateTimeDifference(session.startTime, session.endTime);
    });
    
    // Add current session if it has both start and end time
    if (currentSession && currentSession.endTime) {
      totalMinutes += calculateTimeDifference(currentSession.startTime, currentSession.endTime);
    }
    
    return totalMinutes;
  };

  // Handle adding time
  const handleAddTime = () => {
    const timeString = getCurrentTimeString();
    
    // Validate hours (0-23) and minutes (0-59)
    const hours = parseInt(hoursInput);
    const minutes = parseInt(minutesInput);
    
    if (isNaN(hours) || isNaN(minutes) || hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
      alert('Please enter valid time: hours (00-23) and minutes (00-59)');
      return;
    }

    // Update last entered time
    setLastEnteredTime(timeString);

    if (!currentSession) {
      // Start new session
      const newCurrentSession = {
        startTime: timeString,
        endTime: null
      };
      setCurrentSession(newCurrentSession);
      // Calculate total (only completed sessions, no current session yet)
      setTotalHours(calculateTotalHours(workSessions, null));
      
      // Save immediately after setting current session
      setTimeout(() => {
        const dataToSave = {
          workSessions,
          currentSession: newCurrentSession,
          totalHours: calculateTotalHours(workSessions, null),
          lastEnteredTime: timeString
        };
        saveToLocalStorage(dataToSave);
      }, 100);
    } else {
      // Complete current session
      const completedSession = {
        ...currentSession,
        endTime: timeString
      };
      
      const newWorkSessions = [...workSessions, completedSession];
      setWorkSessions(newWorkSessions);
      setCurrentSession(null);
      // Calculate total with the new completed session
      setTotalHours(calculateTotalHours(newWorkSessions, null));
      
      // Save immediately after completing session
      setTimeout(() => {
        const dataToSave = {
          workSessions: newWorkSessions,
          currentSession: null,
          totalHours: calculateTotalHours(newWorkSessions, null),
          lastEnteredTime: timeString
        };
        saveToLocalStorage(dataToSave);
      }, 100);
    }
  };

  // Manual calculate total hours (now optional since it's automatic)
  const handleCalculate = () => {
    setTotalHours(calculateTotalHours(workSessions, currentSession));
  };

  // Clear all data
  const handleClear = () => {
    // Temporarily disable saving
    shouldSaveRef.current = false;
    
    setWorkSessions([]);
    setCurrentSession(null);
    setTotalHours(0);
    setLastEnteredTime('07:00');
    // Reset to default time
    setHoursInput('07');
    setMinutesInput('00');
    
    // Clear localStorage completely
    clearLocalStorage();
    
    // Re-enable saving after a delay
    setTimeout(() => {
      shouldSaveRef.current = true;
    }, 200);
  };

  return (
    <div className="app">
      <div className="container">
        <h1>Work Hours Calculator</h1>
        
        <div className="input-section">
          <div className="time-input-group">
            <label>Time:</label>
            <div className="time-inputs">
              <div className="time-field">
                <input
                  ref={hoursInputRef}
                  type="text"
                  value={hoursInput}
                  onChange={(e) => handleHoursChange(e.target.value)}
                  onFocus={handleInputFocus}
                  placeholder="07"
                  maxLength="2"
                  className="hours-input"
                />
                <span className="time-separator">:</span>
              </div>
              <div className="time-field">
                <input
                  ref={minutesInputRef}
                  type="text"
                  value={minutesInput}
                  onChange={(e) => handleMinutesChange(e.target.value)}
                  onFocus={handleInputFocus}
                  placeholder="00"
                  maxLength="2"
                  className="minutes-input"
                />
              </div>
            </div>
          </div>
          
          <button 
            className="add-button"
            onClick={handleAddTime}
            disabled={!hoursInput || !minutesInput}
          >
            {currentSession ? 'End Time' : 'Start Time'}
          </button>
        </div>

        <div className="current-session">
          {currentSession && (
            <div className="session-info">
              <p>Current session started at: <strong>{currentSession.startTime}</strong></p>
            </div>
          )}
        </div>

        <div className="sessions-list">
          <h3>Work Sessions</h3>
          {workSessions.length === 0 && !currentSession ? (
            <p className="no-sessions">No work sessions recorded yet.</p>
          ) : (
            <div className="sessions">
              {workSessions.map((session, index) => (
                <div key={index} className="session-item">
                  <span className="session-number">Session {index + 1}:</span>
                  <span className="session-times">
                    {session.startTime} - {session.endTime}
                  </span>
                  <span className="session-duration">
                    ({formatMinutesToTime(calculateTimeDifference(session.startTime, session.endTime))})
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="actions">
          <button 
            className="calculate-button"
            onClick={handleCalculate}
            disabled={workSessions.length === 0 && !currentSession}
          >
            Calculate Total Hours
          </button>
          
          <button 
            className="clear-button"
            onClick={handleClear}
            disabled={workSessions.length === 0 && !currentSession}
          >
            Clear All
          </button>
          
        </div>

        {totalHours > 0 && (
          <div className="total-hours">
            <h2>Total Work Hours: {formatMinutesToTime(totalHours)}</h2>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
