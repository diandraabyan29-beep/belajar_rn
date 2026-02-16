import React, { useState } from "react";
import { View, Text, Button, Pressable, TouchableOpacity, TouchableHighlight, TouchableNativeFeedback} from "react-native";

export default function App() {
  const [count, setCount] = useState(0);

  const handlePress = () => {
    setCount(count + 1);
  }
  return (
    <View style={{ backgroundColor: 'white', flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>{count}</Text>
      <Button title="Login" onPress={handlePress} />
      <Pressable style={{
        backgroundColor: 'red',
        width: '50%',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
        borderRadius: 5,
        marginTop: 10,
      }}
        onPress={handlePress}
      >
        <Text style={{ color: 'white', fontSize: 20 }}>Login</Text>
      </Pressable>
      <TouchableOpacity style={{
        backgroundColor: 'red',
        width: '50%',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
        borderRadius: 5,
        marginTop: 10,
      }} onPress={() => console.log('TouchableOpcity pressed')}
        onLongPress={() => console.log('TouchableOpcity long pressed')}
        activeOpacity={0.7}
      >
        <Text style={{ color: 'white', fontSize: 20 }}>Login</Text>
      </TouchableOpacity>
      <TouchableHighlight style={{
        backgroundColor: 'red',
        width: '50%',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
        borderRadius: 5,
        marginTop: 10,
      }}
        onPress={() => console.log('TouchableHighlight pressed')}
        onLongPress={() => console.log('TouchableHighlight long pressed')}
       underlayColor={'blue'}
      >
        <Text style={{ color: 'white', fontSize: 20 }}>Login</Text>
      </TouchableHighlight>
     <TouchableNativeFeedback onPress={() => console.log('Tombol ditekan!')}
      background={TouchableNativeFeedback.Ripple('blue', true)}
    >
      <View style={{ width: 200, height: 60, backgroundColor: 'lightgray', justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ fontSize: 18 }}>Tekan Saya</Text>
      </View>
    </TouchableNativeFeedback>
    </View>
  )
}