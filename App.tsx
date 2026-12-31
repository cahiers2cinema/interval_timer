import { StatusBar } from 'expo-status-bar';
import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Pressable, TextInput, ScrollView } from 'react-native';

 type IntervalStep = {
    id: string;
    name: string;
    mins: string;
    secs: string;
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
    setIntervals([...intervals, { id: Date.now().toString(), name: 'Rest', mins: '10', secs: '30'}])
    console.log(intervals)
  }

  const updateInterval = (id:string, field: 'name' | 'mins' | 'secs', value: string) => {
    setIntervals(intervals.map((item) => 
      item.id === id ? {...item, [field]: value} : item
  ))
  }

  const deleteInterval = (id:string) => {
    setIntervals(intervals.filter((item) => item.id != id))
  }

  function runButton() {
    setIsRunning(prev => !prev)
  }

  useEffect(() => {
    if (!isRunning) {
      return
    }
    const getIntervalSeconds = (step?: IntervalStep) => {
      if (!step) return 0;
      return (parseInt(step.mins, 10) || 0) * 60 + (parseInt(step.secs, 10) || 0);


    }

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          if (currentIndex + 1 < intervals.length) {
            const nextIdx = currentIndex + 1
            setCurrentIndex(nextIdx)
            return getIntervalSeconds(intervals[nextIdx])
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
      <Text style={styles.headers}>Maja's Interval Timer</Text>
      <Text>{seconds}</Text>
      <Pressable style={({ pressed }) => [styles.button,
        pressed && {opacity: 0.7}]} onPress={() => runButton()}><Text style={styles.textButton}>{isRunning ? "Stop" : "Start Workout!"}</Text></Pressable>
        <View style={{ height: 1, backgroundColor: 'black', width: '80%' }} />
        <Text style={styles.headers}>Build Intervals:</Text>
        <Pressable style={({ pressed }) => [styles.button,
        pressed && {opacity: 0.7}]} onPress={addInterval}><Text style={styles.textButton}>Add Interval</Text></Pressable>
      <StatusBar style="auto" />
    </View>
    {/* {intervalModalIsOpen && <View>
      <Text>helloMother fucker</Text>
      <TextInput 
        style={styles.textInput}
        value={intervalText}
        onChangeText={setIntervalText}
        placeholder="Seconds"
        keyboardType='numeric'/>

    </View>} */}
    {intervals.map((item) => {
      
      return (
      <View key={item.id} style={{ flexDirection: 'row', gap: 8, marginVertical: 4 }}>
        {/* <Text key={item.id}>{item.name}: {item.duration}s</Text> */}
        <TextInput
        value={item.name}
        onChangeText={(text) => updateInterval(item.id, 'name', text)}
        placeholder='Name'
        style={{ backgroundColor: 'white', padding: 6, borderRadius: 4, minWidth: 120}}
        ></TextInput>
        <TextInput
        value={item.mins}
        keyboardType='numeric'
        maxLength={3}
        onChangeText={(text) => {
          const newMins = parseInt(text, 10) || 0;
          updateInterval(item.id, 'mins', text.replace(/[^0-9]/g, ''))
        }
        }
        placeholder='0'
        style={{ backgroundColor: 'white', padding: 6, borderRadius: 4, width: 45, textAlign: 'center'}}
        />
        <Text>m</Text>
         <TextInput
        value={item.secs}
        keyboardType='numeric'
        maxLength={2}
        onChangeText={(text) => {
          const clean = text.replace(/[^0-9]/g, '')
          const capped = Number(clean) > 59 ? '59' : clean;
          updateInterval(item.id, 'secs', capped)
        }
        }
        placeholder='00'
        style={{ backgroundColor: 'white', padding: 6, borderRadius: 4, width: 45, textAlign: 'center'}}
        />
        <Text>s</Text>
        <Pressable style={({ pressed }) => [styles.button,
        pressed && {opacity: 0.7}]} onPress={() => deleteInterval(item.id)}><Text style={[styles.textButton, { fontWeight: 'bold' }]}>X</Text></Pressable>
      </View>
    )})}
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
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 4,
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
  },
  headers: {
    fontSize: 22, fontWeight: 'bold'
  }
});
