import { View, Text, Button, TextInput } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'

export default function Cal() {

    const router = useRouter()
    const [side, setSide] = useState(0)
    const [area, setArea] = useState(0)

    function CalArea() {

        var result = side * side
        setArea(result)
    }

  return (
    <SafeAreaView style={{justifyContent: 'center', alignItems: 'center', flex: 1, backgroundColor: '#84b2b8'}}>

        <View style={{ gap:15, display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: 'white', height: '45%', width: '70%'}}>
            <Text>คำนวณพื้นที่สี่เหลี่ยมจัตุรัส</Text>
            <Text>ขนาดของด้าน : {side}, พื้นที่ของสี่เหลี่ยม : {area}</Text>

      <TextInput 

      style={{borderWidth: 1, height: '5%', width: '50%' }}
        placeholder='กรอกขนาดของด้าน'
        value={side.toString()}
        onChangeText={(e) => setSide(Number(e))}
      
      />
        <Button title='Calculate'onPress={() => CalArea()} color={'#84b2b8'}/>
      <Button title='Back Home' onPress={() => router.navigate("/")} color={'#84b2b8'}/>
        </View>
      
    </SafeAreaView>
  )
}