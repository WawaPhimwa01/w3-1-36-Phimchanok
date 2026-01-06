import { View, Text, Button, TextInput } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context' 


export default function App() {

    const router = useRouter()
  return (
    <SafeAreaView style={{ justifyContent: 'center', alignItems: 'center', flex: 1, backgroundColor : '#d19dbb'}}>
      <View style={{display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: 'white', height: '45%', width: '70%', gap: 15}}>
        <Text>คำนวณพื้นที่สี่เหลี่ยมจัตุรัส</Text>
      <Button title='Square Calcucator' onPress={() => router.navigate("/Cal")} color={'#d19dbb'}/>

        <Text>คำนวนออนซ์เป็นกรัม</Text>
        <Button title='Onz to G, Calculator' onPress={() => router.navigate("/Cal_t")} color={'#d19dbb'}/>
      </View>
      
    </SafeAreaView>

  )
}