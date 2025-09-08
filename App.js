import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  SafeAreaView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';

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

  // AsyncStorage helper functions
  const saveToAsyncStorage = async (data) => {
    try {
      await AsyncStorage.setItem('workHoursCalculator', JSON.stringify(data));
    } catch (error) {
      console.error('Error saving to AsyncStorage:', error);
    }
  };

  const loadFromAsyncStorage = async () => {
    try {
      const saved = await AsyncStorage.getItem('workHoursCalculator');
      return saved ? JSON.parse(saved) : null;
    } catch (error) {
      console.error('Error loading from AsyncStorage:', error);
      return null;
    }
  };

  const clearAsyncStorage = async () => {
    try {
      await AsyncStorage.removeItem('workHoursCalculator');
    } catch (error) {
      console.error('Error clearing AsyncStorage:', error);
    }
  };

  // Load data from AsyncStorage on app start
  useEffect(() => {
    const loadData = async () => {
      const savedData = await loadFromAsyncStorage();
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
    };
    
    loadData();
  }, []);

  // Save data to AsyncStorage whenever state changes (but not during initial load)
  useEffect(() => {
    if (shouldSaveRef.current) {
      const dataToSave = {
        workSessions,
        currentSession,
        totalHours,
        lastEnteredTime
      };
      saveToAsyncStorage(dataToSave);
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
    // In React Native, we need to use a different approach for text selection
    // This will be handled by the TextInput's selectTextOnFocus prop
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
      Alert.alert('Invalid Time', 'Please enter valid time: hours (00-23) and minutes (00-59)');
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
        saveToAsyncStorage(dataToSave);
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
        saveToAsyncStorage(dataToSave);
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
    
    // Clear AsyncStorage completely
    clearAsyncStorage();
    
    // Re-enable saving after a delay
    setTimeout(() => {
      shouldSaveRef.current = true;
    }, 200);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.app}>
          <Text style={styles.title}>Work Hours Calculator</Text>
          
          <View style={styles.inputSection}>
            <View style={styles.timeInputGroup}>
              <Text style={styles.label}>Time:</Text>
              <View style={styles.timeInputs}>
                <View style={styles.timeField}>
                  <TextInput
                    ref={hoursInputRef}
                    style={styles.input}
                    value={hoursInput}
                    onChangeText={handleHoursChange}
                    onFocus={handleInputFocus}
                    placeholder="07"
                    maxLength={2}
                    keyboardType="numeric"
                    selectTextOnFocus={true}
                  />
                  <Text style={styles.timeSeparator}>:</Text>
                </View>
                <View style={styles.timeField}>
                  <TextInput
                    ref={minutesInputRef}
                    style={styles.input}
                    value={minutesInput}
                    onChangeText={handleMinutesChange}
                    onFocus={handleInputFocus}
                    placeholder="00"
                    maxLength={2}
                    keyboardType="numeric"
                    selectTextOnFocus={true}
                  />
                </View>
              </View>
            </View>
            
            <TouchableOpacity 
              style={[styles.addButton, (!hoursInput || !minutesInput) && styles.disabledButton]}
              onPress={handleAddTime}
              disabled={!hoursInput || !minutesInput}
            >
              <Text style={styles.buttonText}>
                {currentSession ? 'End Time' : 'Start Time'}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.currentSession}>
            {currentSession && (
              <View style={styles.sessionInfo}>
                <Text style={styles.sessionInfoText}>
                  Current session started at: <Text style={styles.boldText}>{currentSession.startTime}</Text>
                </Text>
              </View>
            )}
          </View>

          <View style={styles.sessionsList}>
            <Text style={styles.sectionTitle}>Work Sessions</Text>
            {workSessions.length === 0 && !currentSession ? (
              <Text style={styles.noSessions}>No work sessions recorded yet.</Text>
            ) : (
              <ScrollView 
                style={styles.sessionsScrollView}
                showsVerticalScrollIndicator={true}
                nestedScrollEnabled={true}
              >
                <View style={styles.sessions}>
                  {workSessions.map((session, index) => (
                    <View key={index} style={styles.sessionItem}>
                      <Text style={styles.sessionNumber}>Session {index + 1}:</Text>
                      <Text style={styles.sessionTimes}>
                        {session.startTime} - {session.endTime}
                      </Text>
                      <Text style={styles.sessionDuration}>
                        ({formatMinutesToTime(calculateTimeDifference(session.startTime, session.endTime))})
                      </Text>
                    </View>
                  ))}
                </View>
              </ScrollView>
            )}
          </View>

          <View style={styles.actions}>
            <TouchableOpacity 
              style={[styles.calculateButton, (workSessions.length === 0 && !currentSession) && styles.disabledButton]}
              onPress={handleCalculate}
              disabled={workSessions.length === 0 && !currentSession}
            >
              <Text style={styles.buttonText}>Calculate Total Hours</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.clearButton, (workSessions.length === 0 && !currentSession) && styles.disabledButton]}
              onPress={handleClear}
              disabled={workSessions.length === 0 && !currentSession}
            >
              <Text style={styles.buttonText}>Clear All</Text>
            </TouchableOpacity>
          </View>

          {totalHours > 0 && (
            <View style={styles.totalHours}>
              <Text style={styles.totalHoursText}>
                Total Work Hours: {formatMinutesToTime(totalHours)}
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
  },
  app: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 30,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  title: {
    textAlign: 'center',
    color: '#2c3e50',
    marginBottom: 30,
    fontSize: 24,
    fontWeight: '600',
  },
  inputSection: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 25,
    flexWrap: 'wrap',
    gap: 15,
  },
  timeInputGroup: {
    flex: 1,
    minWidth: 200,
  },
  label: {
    marginBottom: 5,
    fontWeight: '500',
    color: '#555',
    fontSize: 16,
  },
  timeInputs: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  timeField: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  input: {
    width: 60,
    padding: 12,
    borderWidth: 2,
    borderColor: '#ddd',
    borderRadius: 6,
    fontSize: 16,
    textAlign: 'center',
  },
  timeSeparator: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#555',
  },
  addButton: {
    backgroundColor: '#3498db',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 6,
  },
  disabledButton: {
    backgroundColor: '#bdc3c7',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
  currentSession: {
    marginBottom: 25,
  },
  sessionInfo: {
    backgroundColor: '#e8f4fd',
    borderWidth: 1,
    borderColor: '#3498db',
    borderRadius: 6,
    padding: 15,
    alignItems: 'center',
  },
  sessionInfoText: {
    color: '#2980b9',
    fontSize: 16,
  },
  boldText: {
    fontWeight: 'bold',
  },
  sessionsList: {
    marginBottom: 25,
    flex: 1,
  },
  sectionTitle: {
    color: '#34495e',
    marginBottom: 15,
    fontSize: 18,
    fontWeight: '600',
  },
  noSessions: {
    textAlign: 'center',
    color: '#7f8c8d',
    fontStyle: 'italic',
    padding: 20,
    backgroundColor: '#f8f9fa',
    borderRadius: 6,
    fontSize: 16,
  },
  sessionsScrollView: {
    maxHeight: 300,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    backgroundColor: '#fafafa',
  },
  sessions: {
    padding: 10,
    gap: 10,
  },
  sessionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 6,
    borderLeftWidth: 4,
    borderLeftColor: '#3498db',
    flexWrap: 'wrap',
    gap: 10,
  },
  sessionNumber: {
    fontWeight: '500',
    color: '#2c3e50',
    fontSize: 16,
  },
  sessionTimes: {
    color: '#34495e',
    fontFamily: 'monospace',
    fontSize: 16,
  },
  sessionDuration: {
    color: '#27ae60',
    fontWeight: '500',
    fontFamily: 'monospace',
    fontSize: 16,
  },
  actions: {
    flexDirection: 'row',
    gap: 15,
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  calculateButton: {
    backgroundColor: '#27ae60',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 6,
  },
  clearButton: {
    backgroundColor: '#e74c3c',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 6,
  },
  totalHours: {
    backgroundColor: '#d5f4e6',
    borderWidth: 2,
    borderColor: '#27ae60',
    borderRadius: 8,
    padding: 20,
    alignItems: 'center',
  },
  totalHoursText: {
    color: '#27ae60',
    fontSize: 20,
    fontWeight: '600',
  },
});

export default App;
