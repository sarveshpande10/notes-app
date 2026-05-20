import { MdDone } from 'react-icons/md'
import { IoArrowBack } from 'react-icons/io5'
import { Link } from 'react-router-dom'

const AddOrEditNote = ({ newItem, setNewItem, functionName }) => {

    return (
        <div className="add-edit-wrapper">
            <div className="button-header">
                <Link to="/">
                    <button type='button' className="back-button" onClick={() => {
                        setNewItem({ title: '', description: '' })
                    }}><IoArrowBack /></button>
                </Link>
                    <button type="submit" form="add-edit-form" className="done-button"><MdDone /></button>
            </div>
            <form id="add-edit-form" onSubmit={functionName}>
                <label htmlFor="title">Title:</label>
                <input 
                    type="text" id="title" 
                    placeholder='Title...' 
                    value={newItem.title} 
                    onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                />
                <label htmlFor="description">Description:</label>
                <textarea 
                    id="description" 
                    placeholder='Start typing...' 
                    value={newItem.description} 
                    onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                ></textarea>
            </form>
        </div>
    )
}

export default AddOrEditNote