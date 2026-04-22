import React from 'react'
import { useState } from 'react'
import { View, Text, TouchableOpacity, TextInput } from 'react-native'
import { editSanPhamAction } from '../actions/SanPhamAction'
import { useDispatch } from 'react-redux'
import { useNavigation } from '@react-navigation/native'
const EditSanPham = ({route}) => {
    const sanPham = route.params
    const [hoten_PH61780, setName] = useState(sanPham.hoten_PH61780)
    const [cathi_PH61780, setCaThi] = useState(sanPham.cathi_PH61780.toString())
    const [monthi_PH61780, setMonThi] = useState(sanPham.monthi_PH61780)
    const [hinhanh_PH61780, setImage] = useState(sanPham.hinhanh_PH61780)
    const [ngaythi_PH61780, setNgayThi] = useState(sanPham.ngaythi_PH61780)
    const navigation = useNavigation()
    const dispatch = useDispatch()

      const handleEdit = async () => {
        try {
          
           const obj = {
        hoten_PH61780, cathi_PH61780, hinhanh_PH61780, monthi_PH61780, ngaythi_PH61780
      }
          await dispatch(editSanPhamAction(sanPham.id, obj))
          navigation.goBack()
        } catch (error) {
          console.log("Edit: ", error)
        }
      }
    return (
       <View>
             <Text>Sửa sản phẩm</Text>
             <TextInput
                    placeholder='Tên '
                    value={hoten_PH61780}
                    onChangeText={setName}
                  ></TextInput>
                  <TextInput
                    placeholder='ca thi'
                    value={cathi_PH61780}
                    onChangeText={setCaThi}
                    keyboardType='numeric'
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
                  <TouchableOpacity onPress={handleEdit}>
                    <Text>sửa</Text>
                  </TouchableOpacity>
           </View>
    )
}

export default EditSanPham
