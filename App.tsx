import { StatusBar } from 'expo-status-bar';
import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Pressable, TextInput, ScrollView } from 'react-native';

 type IntervalStep = {
    id: string;
    name: string;
    duration: number;
  }

export default function App() {
  const [seconds, setSeconds] = useState(10)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [secondsLeft, setSecondsLeft] = useState(15)
  const [intervalText, setIntervalText] = useState("")
  const [isRunning, setIsRunning] = useState(false)
  const [intervals, setIntervals] = useState<IntervalStep[]>([])
  const [intervalModalIsOpen, setIntervalModalIsOpen] = useState(false)

  const [newName, setNewName] = useState("")
  const [newSeconds, setNewSeconds] = useState('20')


  const addInterval = () => {
    const duration = parseInt(newSeconds, 10) || 15
    const name = newName.trim() || `Interval ${intervals.length + 1}`
    setIntervals([...intervals, { id: Date.now().toString(), name: 'Rest', duration: 30}])
  }

  function runButton() {
    setIsRunning(prev => !prev)
  }

  useEffect(() => {
    if (!isRunning) {
      return
    }

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          if (currentIndex + 1 < intervals.length) {
            const nextIdx = currentIndex + 1
            setCurrentIndex(nextIdx)
            return intervals[nextIdx].duration
          }
        else {
          setIsRunning(false)
            return 0
        }
  
        }
        return  prev - 1;
      })
    }, 1000)
    return () => clearInterval(timer)

  }, [isRunning, currentIndex, intervals])
  return (
    <View style={styles.container}>
      <Text>Intervals: {intervals[currentIndex]?.name || "Done!"}</Text>
      <Text style={styles.number}>{secondsLeft}s</Text>
    <View>
      <Text>Maja's Interval Timer</Text>
      <Text>{seconds}</Text>
      <Pressable style={({ pressed }) => [styles.button,
        pressed && {opacity: 0.7}]} onPress={() => runButton()}><Text style={styles.textButton}>{isRunning ? "Stop" : "Start Workout!"}</Text></Pressable>
        <Pressable style={({ pressed }) => [styles.button,
        pressed && {opacity: 0.7}]} onPress={() => setIntervalModalIsOpen(prev => !prev)}><Text style={styles.textButton}>Add Interval Mo-Fo</Text></Pressable>
      <StatusBar style="auto" />
    </View>
    {intervalModalIsOpen && <View>
      <Text>helloMother fucker</Text>
      <TextInput 
        style={styles.textInput}
        value={intervalText}
        onChangeText={setIntervalText}
        placeholder="Seconds"
        keyboardType='numeric'/>

    </View>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'silver',
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    backgroundColor: 'black',
    fontSize: 500,
    textShadowColor: 'whitesmoke',
    padding: 20,
    borderRadius: 25,
    boxShadow: '2px 2px 7px white',
    margin: 12,

  },
  textButton: {
    color: 'whitesmoke'
  },
  number: {
    color: 'blue',
  },
  textInput: {
    borderWidth: 1,
    width: 100,
    height: 20,
    backgroundColor: 'whitesmoke',
  }
});
