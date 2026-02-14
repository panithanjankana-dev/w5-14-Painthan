import { View, TextInput, Button, StyleSheet, Text,  FlatList, TouchableOpacity} from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage"

type Book = {
    id : string,
    name : string,
    price : string
}

export default function Add() {


const [allBook, setAllBook] = useState<Book[]>([])

    useEffect(() => {

        loadBook()
    }, [allBook])

    async function loadBook() {
        const data = await AsyncStorage.getItem("book")
        if(data !== null){
            setAllBook(JSON.parse(data))
        }
    }

    async function removeBook(id:string) {
      const newBook = allBook.filter((_,i) => _.id != id)
      await AsyncStorage.setItem("book", JSON.stringify(newBook))
      setAllBook(newBook)
    }

     return (
<View style={{ flex: 1, padding: 10, backgroundColor: '#F5F6F7' }}>
  <FlatList
    data={allBook}
    keyExtractor={(item) => item.id.toString()}
    numColumns={1}
    renderItem={({ item }) => (
      <View style={{
        flex: 1,
        margin: 8,
        padding: 16,
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        alignItems: 'flex-start',
        minHeight: 150,
      }}>
        {/* ID: ใช้ตัวเล็ก สีจาง เพื่อไม่ให้เด่นเกินไป */}
        <Text style={{ fontSize: 11, color: '#A0A0A0', letterSpacing: 0.5 }}>
          ID: {item.id}
        </Text>

        {/* ชื่อเรื่อง: ใช้ Font ใหญ่และหนา (สีเทาเข้มเกือบดำจะอ่านง่ายกว่าสีดำสนิท) */}
        <Text 
          style={{ 
            fontSize: 18, 
            fontWeight: '700', 
            color: '#2D3436', 
            marginTop: 6,
            lineHeight: 24 // เพิ่มช่องไฟให้อ่านง่าย
          }}
          numberOfLines={1}
        >
          เรื่อง: {item.name}
        </Text>

        {/* ราคา: ใช้สีเขียวเข้ม (Forest Green) สบายตาแต่เห็นชัด */}
        <Text style={{ 
          fontSize: 16, 
          fontWeight: '600', 
          color: '#2D6A4F', 
          marginTop: 10 
        }}>
          {item.price} บาท
        </Text>

        {/* ปุ่มลบ: จัดไว้มุมล่างเพื่อให้กดง่ายและแยกส่วนชัดเจน */}
        <View style={{ flex: 1, justifyContent: 'flex-end', width: '100%' }}>
          <TouchableOpacity 
            onPress={() => removeBook(item.id)}
            style={{ 
              marginTop: 15,
              paddingTop: 8,
              borderTopWidth: 0.5,
              borderTopColor: '#F0F0F0'
            }}
          >
            <Text style={{ color: "red", fontWeight: 'bold', textAlign: 'center' }}>
            ลบรายการ
          </Text>
          </TouchableOpacity>
        </View>
      </View>
    )}
  />
</View>



     )


     
}
