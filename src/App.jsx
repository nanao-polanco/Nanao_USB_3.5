import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from '@/components/Layout'
import Home from '@/pages/Home'
import MusicStore from '@/pages/MusicStore'
import MyPurchases from '@/pages/MyPurchases'
import AdminPanel from '@/pages/AdminPanel'

export default function App(){
  return (
    <Layout>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/MusicStore' element={<MusicStore/>} />
        <Route path='/MyPurchases' element={<MyPurchases/>} />
        <Route path='/AdminPanel' element={<AdminPanel/>} />
      </Routes>
    </Layout>
  )
}
