import { View, Text, Button, TextInput } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'



export default function Cal_t() {

    const router = useRouter()
    const [Onz, setOnz] = useState(0)
    const [gram, setGram] = useState(0)

    function CalGram () {

        var result = Onz * 28.3495
        setGram(result)
    }

  return (
    <SafeAreaView style={{justifyContent: 'center', alignItems: 'center', flex: 1, backgroundColor: '#2c365c'}}>
        <View style={{ gap:15, display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: 'white', height: '45%', width: '70%'}}>
            <Text>คำนวนออนซ์เป็นกรัม</Text>
            <Text> จำนวนออนซ์ : {Onz} หน่วยเป็นกรัม : {gram} </Text>

            <TextInput
                style = {{borderWidth : 1, height: '5%', width: '50%' }}
                placeholder='กรอกจำนวนออนซ์ที่ต้องการคำนวน'
                value={Onz.toString()}
                onChangeText={(e) => setOnz(Number(e))}
            />

            <Button title='Calculate' onPress={() => CalGram()} color={'#2c365c'}/>
            <Button title='Back Home' onPress={() => router.navigate("/")} color={'#2c365c'}/>

        </View>

        
      
    </SafeAreaView>
  )
}