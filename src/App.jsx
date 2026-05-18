import { useState, useEffect } from 'react'
import Header from './Header'
import Content from './Content'
import AddOrEditNote from './AddOrEditNote'
import Search from './Search'
import './App.css'

function App() {

  const [mode, setMode] = useState('list') // 'list', 'add', 'edit', 'search'

  const [list, setList] = useState([])

  const [isLoading, setIsLoading] = useState(true)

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

  const [search, setSearch] = useState('')

  const [newItem, setNewItem] = useState({
    title: '',
    description: ''
  })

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
      setMode('list')
      setNewItem({ 
        title: '', 
        description: '' 
      })
    } catch (error) {
      console.error('Error posting data:', error.message)
    }
  }

  const editNote = async (e) => {
    e.preventDefault()
    if (!newItem.title) {
      alert('Please fill in all fields!')
      return
    }
    const updatedList = list.map((item) => item.id === newItem.id ? { ...item, title: newItem.title, description: newItem.description } : item)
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
      setMode('list')
      setNewItem({ 
        title: '', 
        description: '' 
      })
    } catch (error) {
      console.error('Error updating data:', error.message)
    }
  }

  return (
    <>
      <Header />
      { isLoading ? <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</p> : (
      <>

      {mode === 'list' && <> <Search search={search} setSearch={setSearch} /> <Content
        list={list.filter((item) => item.title.toLowerCase().includes(search.toLowerCase()) || item.description.toLowerCase().includes(search.toLowerCase()))}
        setList={setList}
        setNewItem={setNewItem}
        setMode={setMode}
      /> </>}

      {mode === 'add' && <AddOrEditNote
        newItem={newItem}
        setNewItem={setNewItem}
        functionName={addNote}
        setMode={setMode}
      />}

      {mode === 'edit' && <AddOrEditNote
        newItem={newItem}
        setNewItem={setNewItem}
        functionName={editNote}
        setMode={setMode}
      />}
      </>)
      }
      
      
    </>
  )
}

export default App
