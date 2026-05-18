import { MdDone } from 'react-icons/md'
import { IoArrowBack } from 'react-icons/io5'

const AddOrEditNote = ({ newItem, setNewItem, functionName, setMode }) => {

    return (
        <div className="add-edit-wrapper">
            <div className="button-header">
                <button type='button' className="back-button" onClick={() => {
                    setMode('list')
                }}><IoArrowBack /></button>
                <button type="submit" form="add-edit-form" className="done-button"><MdDone /></button>
            </div>
            <form id="add-edit-form" onSubmit={functionName}>
                <label htmlFor="title">Title:</label>
                <input type="text" id="title" placeholder='Title...' value={newItem.title} onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}/>
                <label htmlFor="description">Description:</label>
                <textarea id="description" placeholder='Start typing...' value={newItem.description} onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}></textarea>
            </form>
        </div>
    )
}

export default AddOrEditNote