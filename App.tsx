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
  const [workoutMinutes, setWorkoutMinutes] = useState(20)
  const [workoutSeconds, setWorkoutSeconds] = useState(0)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [secondsLeft, setSecondsLeft] = useState(0)
  const [minutesLeft, setMinutesLeft] = useState(0)
  const [totalTime, setTotalTime] = useState(0)
  const [intervalText, setIntervalText] = useState("")
  const [isRunning, setIsRunning] = useState(false)
  const [intervals, setIntervals] = useState<IntervalStep[]>([])
  const [intervalModalIsOpen, setIntervalModalIsOpen] = useState(false)

  const [newName, setNewName] = useState("")
  const [newSeconds, setNewSeconds] = useState('20')


  const addInterval = () => {
    const duration = parseInt(newSeconds, 10) || 15
    const name = newName.trim() || `Interval ${intervals.length + 1}`
    setIntervals([...intervals, { id: Date.now().toString(), name: 'Jog', mins: '01', secs: '00'}])
    console.log(intervals)
  }

  const updateInterval = (id:string, field: 'name' | 'mins' | 'secs', value: string) => {
    setIntervals(intervals.map((item) => 
      item.id === id ? {...item, [field]: value} : item
  ))
  }
  
  const updateTotalTime = (secs:number, mins:number) => {
      setTotalTime(secs + mins * 60)
  }

  const deleteInterval = (id:string) => {
    setIntervals(intervals.filter((item) => item.id != id))
  }

  function runButton() {
    if (workoutSeconds <= 0) return
    setIsRunning(prev => !prev)
   
  }

  const resetInputs = () => {
  console.log("clicked resetInputs")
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
      console.log(intervals)
      // While 
      // for (let i = 0; i < intervals(length))
      console.log(secondsLeft)
      setWorkoutSeconds((prev) => {
 
      if (prev > 1) {
        console.log("workoutseconds are " + workoutSeconds)
        return prev - 1
      }
      else {
        console.log("workoutseconds are " + workoutSeconds)
        setIsRunning(false)
        return 0;
      }
    })
    }, 1000)
    return () => clearInterval(timer)

  }, [isRunning, currentIndex, intervals, workoutMinutes, workoutSeconds])

  return (
    <View style={styles.container}>
    <View>
      <Text style={styles.headers}>Maja's Interval Timer</Text>
        {/* <Text key={item.id}>{item.name}: {item.duration}s</Text> */}
        {!isRunning ? <View style={{ flexDirection: 'row', gap: 8, marginVertical: 4 }}><TextInput
        value={String(workoutMinutes)}
        keyboardType='numeric'
        maxLength={3}
        onChangeText={(text) => setWorkoutMinutes(Number(text))}
        placeholder='0'
        style={styles.textInput}
        />
        <Text>:</Text>
         <TextInput
        value={String(workoutSeconds)}
        keyboardType='numeric'
        maxLength={2}
        onChangeText={(text) => setWorkoutSeconds(Number(text))}
        placeholder='00'
        style={styles.textInput}
        />
        <Pressable style={({ pressed }) => [styles.button,
        pressed && {opacity: 0.7}]} onPress={() => resetInputs()}><Text style={[styles.textButton, { fontWeight: 'bold' }]}>Clear</Text></Pressable>
      </View> : <View style={{ flexDirection: 'row', gap: 8}}>
        <Text style={styles.textInput}>{workoutMinutes}</Text>
        <Text>:</Text>
        <Text style={styles.textInput}>{workoutSeconds}</Text>
        </View>}
      <View>
      <Text>Current Interval: {intervals[currentIndex]?.name || "Done!"}</Text>
      </View>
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
        style={ styles.textInputLabel}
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
        style={styles.textInput}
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
        style={styles.textInput}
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
    // margin: 12,

  },
  textButton: {
    color: 'whitesmoke'
  },
  number: {
    color: 'blue',
  },
  textInputLabel: {
    borderWidth: 1,
    width: 200,
    height: 35,
    backgroundColor: 'whitesmoke',
    boxShadow: '2px 2px 7px black',
    padding: 6,
    borderRadius: 4,
    textAlign: 'center'
  },
  textInput: {
    borderWidth: 1,
    width: 55,
    height: 30,
    backgroundColor: 'whitesmoke',
    boxShadow: '2px 2px 7px black',
    padding: 6,
    borderRadius: 4,
    textAlign: 'center'
  },
  headers: {
    fontSize: 22, fontWeight: 'bold'
  }
});
