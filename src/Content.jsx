import {FaEdit} from 'react-icons/fa'
import {MdDelete} from 'react-icons/md'
import { FaPlus } from "react-icons/fa"

const Content = ({ list, setList, setNewItem, setMode }) => {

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

    return (
        <main>
            <button type='button' onClick={() => {
                setNewItem({ title: '', description: '' })
                setMode('add')
            }}><FaPlus /></button>

            {
                list.length === 0 && (
                    <p style={{ textAlign: 'center', marginTop: '50px' }}>No notes to display.</p>
                )
            }

            {
                list.length > 0 && (
                    <ul>
                        {list.map((item) => (
                            <li key={item.id}>
                                <h2>{item.title} <FaEdit onClick={() => {
                                    setMode('edit')
                                    setNewItem(item)
                                }}/> <MdDelete onClick={() => handleDelete(item.id)} /></h2>
                                <p>{item.description.length > 10 ? item.description.substring(0, 10) + '...' : item.description}</p>
                            </li>
                        ))}
                    </ul>
                )
            }
        </main>
    )
}

export default Content