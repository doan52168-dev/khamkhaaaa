import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity } from 'react-native'
import { useDispatch } from 'react-redux'
import { addSanPhamAction } from '../actions/SanPhamAction'
import { useNavigation } from '@react-navigation/native'

const AddSanPham = () => {
    //  "id": 7,
    // "hoten_PH61780": "Hoàng Anh Thư",
    // "monthi_PH61780": "Kỹ năng mềm",
    // "hinhanh_PH61780": "https://cdn-media.sforum.vn/storage/app/media/anh-dep-16.jpg",
    // "ngaythi_PH61780": "2026-05-13",
    // "cathi_PH61780": 1
    const [hoten_PH61780, setName] = useState("")
    const [cathi_PH61780, setCaThi] = useState("")
    const [monthi_PH61780, setMonThi] = useState("")
    const [hinhanh_PH61780, setImage] = useState("")
    const [ngaythi_PH61780, setNgayThi] = useState("")
    const navigation = useNavigation()
    const dispatch = useDispatch()

    
  const handleAdd = async () => {
    try {
      
      const obj = {
        hoten_PH61780, cathi_PH61780, hinhanh_PH61780, monthi_PH61780, ngaythi_PH61780
      }
      await dispatch(addSanPhamAction(obj))
      navigation.goBack()
    } catch (error) {
      console.log("add: ", error)
    }
  }
    //   const [hoten_PH61780, setName] = useState("")
    // const [cathi_PH61780, setCaThi] = useState("")
    // const [monthi_PH61780, setMonThi] = useState("")
    // const [hinhanh_PH61780, setImage] = useState("")
    // const [ngaythi_PH61780, setNgayThi] = useState("")
  return (
    <View>
      <Text>Thêm sản phẩm</Text>
      <TextInput
        placeholder='Tên '
        value={hoten_PH61780}
        onChangeText={setName}
      ></TextInput>
      <TextInput
        placeholder='ca thi'
        value={cathi_PH61780}
        onChangeText={setCaThi}
      ></TextInput>
      <TextInput
        placeholder='Hình ảnh'
        value={hinhanh_PH61780}
        onChangeText={setImage}
      ></TextInput>
      <TextInput
        placeholder='môn thi'
        value={monthi_PH61780}
        onChangeText={setMonThi}
      ></TextInput>
      <TextInput
        placeholder='nggayf thi'
        value={ngaythi_PH61780}
        onChangeText={setNgayThi}
      ></TextInput>
      <TouchableOpacity onPress={handleAdd}>
        <Text>Thêm</Text>
      </TouchableOpacity>
    </View>
  )
}

export default AddSanPham
