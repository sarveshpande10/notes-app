import {FaEdit} from 'react-icons/fa'
import {MdDelete} from 'react-icons/md'
import { FaPlus } from "react-icons/fa"
import Search from './Search'
import { Link, useParams } from 'react-router-dom'

const Content = ({ list, setNewItem, handleDelete, search, setSearch }) => {

    const date = new Date()
    const formattedDate = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    })

    const time = new Date()
    const formattedTime = time.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    })
    return (
        <main>
            <Search search={search} setSearch={setSearch} />

            <Link to="/add">
                <button type='button'><FaPlus /></button>
            </Link>

            {
                list.length === 0 ? (
                    <p style={{ textAlign: 'center', marginTop: '50px' }}>No notes to display.</p>
                ) :
                (
                    <ul>
                        {list.map((item) => (
                            <li key={item.id}>
                                <h2>{item.title} 
                                    <Link to={`/${item.id}`}>
                                        <FaEdit onClick={() => {
                                            setNewItem(item)
                                        }}/>
                                    </Link>
                                    <MdDelete onClick={() => handleDelete(item.id)} />
                                </h2>
                                <p>{item.description.length > 10 ? item.description.substring(0, 10) + '...' : item.description}</p>
                                <div className="datetime-wrapper">
                                    <p className="datetime">{formattedDate}</p>
                                    <p className="datetime">{formattedTime}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                )
            }
        </main>
    )
}

export default Content