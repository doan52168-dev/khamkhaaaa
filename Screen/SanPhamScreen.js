import React, { useState, useRef } from 'react';
import { FlatList, TouchableOpacity, View, Text, Image, Animated } from 'react-native'
import { useDispatch, useSelector } from 'react-redux'
import SanPhamItem from './SanPhamItem'
import { useFocusEffect } from '@react-navigation/native'
import { getListSP } from '../actions/SanPhamAction'

const SanPhamScreen = ({ navigation }) => {
  const lstSP = useSelector((state) => state.sanPham.listSanPham)
  const dispatch = useDispatch()

  const zoomAnim = useRef(new Animated.Value(1)).current;
  const handleZoom = () => {
    Animated.sequence([
      Animated.timing(zoomAnim, {
        toValue: 1.5, // Phóng to lên 1.5 lần
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(zoomAnim, {
        toValue: 1, // Thu nhỏ về lại 1
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  useFocusEffect(
    React.useCallback(() => {
      dispatch(getListSP())
    }, [dispatch])
  )

  return (
    <View style={{ flex: 1 }}>
      <TouchableOpacity onPress={handleZoom} activeOpacity={1}>
        <Animated.Image
          source={{ uri: 'https://intphcm.com/data/upload/banner-tet-la-gi.jpg' }}
          style={{
            width: '100%',
            height: 150,
            marginBottom: 15,
            transform: [{ scale: zoomAnim }] // Đây là dòng quan trọng để thực hiện zoom
          }}
          resizeMode="cover"
        />
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate("AddSanPham")}>
        <Text>Thêm sản phẩm</Text>
      </TouchableOpacity>
      <FlatList
        data={lstSP}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => <SanPhamItem sanPham={item}></SanPhamItem>}
      ></FlatList>

    </View>
  )
}

export default SanPhamScreen
