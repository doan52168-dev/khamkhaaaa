import { useNavigation } from '@react-navigation/native'
import React, { useState } from 'react'
import { View, Text, Image, TouchableOpacity, Alert, Modal, Button } from 'react-native'
import { deleteSanPhamAction } from '../actions/SanPhamAction'
import { useDispatch } from 'react-redux'
const SanPhamItem = ({ sanPham }) => {
    const navigation = useNavigation()
    const dispatch = useDispatch()
    const [modal, setModal] = useState(false)

    const [hoten_PH61780, setName] = useState("")
    const [cathi_PH61780, setCaThi] = useState("")
    const [monthi_PH61780, setMonThi] = useState("")
    const [hinhanh_PH61780, setImage] = useState("")
    const [ngaythi_PH61780, setNgayThi] = useState("")
  

    const btnSua = () => {
        navigation.navigate("editSanPham", sanPham)
    }
    const btnXoa = () => {
        Alert.alert(
            "xác nhận", "bạn có muốn xóa không?",
            [
                { text: "Hủy" },
                {
                    text: "xóa", onPress: async () => {
                        try {
                            await dispatch(deleteSanPhamAction(sanPham.id))
                        } catch (error) {
                            console.log("lỗi xóa: ", error)
                        }
                    }
                }
            ]
        )
    }
    return (
        <View>
            <Image style={{ height: 100, width: 100 }}
                source={{ uri: sanPham.hinhanh_PH61780 }}
            ></Image>
            <TouchableOpacity onPress={() => {
                setName(sanPham.hoten_PH61780);
                setMonThi(sanPham.monthi_PH61780);
                setNgayThi(sanPham.ngaythi_PH61780);
                setCaThi(sanPham.cathi_PH61780);
                setModal(true);
            }}>
                <View>
                    <Text>Tên: {sanPham.hoten_PH61780}</Text>
                    <Text>ca thi: {sanPham.cathi_PH61780}</Text>
                    <Text>môn thi: {sanPham.monthi_PH61780}</Text>
                    <Text>ngày thi: {sanPham.ngaythi_PH61780}</Text>
                </View>
            </TouchableOpacity>

            <Modal
                visible={modal}
            >
                <View>
                    <Image style={{ height: 100, width: 100 }}
                        source={{ uri: sanPham.hinhanh_PH61780 }}
                    ></Image>
                    <Text>Tên: {hoten_PH61780}</Text>
                    <Text>Môn thi: {monthi_PH61780}</Text>
                    <Text>Ngày thi: {ngaythi_PH61780}</Text>
                    <Text>Ca thi: {cathi_PH61780}</Text>

                    <Button title="Đóng Modal" onPress={() => setModal(false)} />
                </View>
            </Modal>

            <TouchableOpacity onPress={btnSua}>
                <Text>Sửa</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={btnXoa}>
                <Text>xóa</Text>
            </TouchableOpacity>

        </View>
    )
}

export default SanPhamItem
