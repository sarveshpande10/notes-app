import { useState, useEffect } from 'react'
import Header from './Header'
import Content from './Content'
import AddOrEditNote from './AddOrEditNote'
import Layout from './Layout'
import Search from './Search'
import './App.css'
import { Routes, Route, useNavigate } from "react-router-dom"

function App() {
  const navigate = useNavigate()

  const [list, setList] = useState([])

  const [isLoading, setIsLoading] = useState(true)

  const [search, setSearch] = useState('')

  const [newItem, setNewItem] = useState({
    title: '',
    description: ''
  })

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://notes-api-twqu.onrender.com/list')
        if (!response.ok) {
          throw new Error('Network response was not ok')
        }
        const data = await response.json()
        setList(data)
      } catch (error) {
        console.error('Error fetching data:', error.message)
      }
      finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [])


  const addNote = async (e) => {
    e.preventDefault()
    if (!newItem.title) {
      alert('Please fill in all fields!')
      return
    }
    const newNote = {
      title: newItem.title,
      description: newItem.description
    }

    try {
      const response = await fetch('https://notes-api-twqu.onrender.com/list', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newNote)
      })
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }

      const createdNote = await response.json()
      setList([...list, createdNote])
      navigate('/')
      setNewItem({ 
        title: '', 
        description: '' 
      })
    } catch (error) {
      console.error('Error posting data:', error.message)
    }
  }

   const handleDelete = async (id) => {
        try {
            const response = await fetch(`https://notes-api-twqu.onrender.com/list/${id}`, {
                method: 'DELETE'
            })
            if (!response.ok) {
                throw new Error('Network response was not ok')
            }
            const newList = list.filter((item) => item.id !== id)
            setList(newList)
        } catch (error) {
            console.error('Error deleting data:', error.message)
        }
    }

  const editNote = async (e) => {
    e.preventDefault()
    if (!newItem.title) {
      alert('Please fill in all fields!')
      return
    }
    const updatedList = list.map(
      (item) => item.id === newItem.id ? { 
        ...item, title: newItem.title, description: newItem.description 
      } : item)

    try {
      const response = await fetch(`https://notes-api-twqu.onrender.com/list/${newItem.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newItem)
      })
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      const updatedNote = await response.json()
      setList(updatedList)
      navigate('/')
      setNewItem({ 
        title: '', 
        description: '' 
      })
    } catch (error) {
      console.error('Error updating data:', error.message)
    }
  }

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={
          <>
            { isLoading ? <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</p> : (
              <Content
                list={list.filter((item) => item.title.toLowerCase().includes(search.toLowerCase()) 
                  || item.description.toLowerCase().includes(search.toLowerCase()))}
                setNewItem={setNewItem}
                search={search}
                setSearch={setSearch}
                handleDelete={handleDelete}
              />
            )}
          </>
        } />
        <Route path="add" element={
          <AddOrEditNote
            newItem={newItem}
            setNewItem={setNewItem}
            functionName={addNote}
          />
        } />
        <Route path=":id" element={
          <AddOrEditNote
            newItem={newItem}
            setNewItem={setNewItem}
            functionName={editNote}
          />
        } />
      </Route>
    </Routes>
  )
}
      

export default App
