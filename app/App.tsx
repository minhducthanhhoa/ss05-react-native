import ColorPicker from '@/components/Baitap/Bai10/ColorPicker'
import BusinessCard from '@/components/Baitap/Bai1_Bai2/BusinessCard'
import Profiles from '@/components/Baitap/Bai1_Bai2/Profiles'
import Counter from '@/components/Baitap/Bai3/Counter'
import LikeButton from '@/components/Baitap/Bai4/LikeButton'
import LoginForm from '@/components/Baitap/Bai5/LoginForm'
import TodoItem from '@/components/Baitap/Bai6_Bai7/TodoItem'
import TodoList from '@/components/Baitap/Bai6_Bai7/TodoList'
import Calculator from '@/components/Baitap/Bai8/Calculator'
import TrafficLight from '@/components/Baitap/Bai9/TrafficLight'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function App() {
  return (
    <SafeAreaView>
        {/* <Counter></Counter> */}
        {/* <LikeButton></LikeButton> */}
        {/* <LoginForm></LoginForm> */}
        {/* <Calculator></Calculator> */}
        {/* <TrafficLight></TrafficLight> */}
        {/* <TodoItem></TodoItem> */}
        {/* <TodoList></TodoList> */}
        {/* <ColorPicker></ColorPicker> */}
        {/* <BusinessCard></BusinessCard> */}
        <Profiles></Profiles>
    </SafeAreaView>
  )
}
