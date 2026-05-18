const Search = ({ search, setSearch }) => {

    return (
        <>
            <div>
                <input
                    type="search"
                    placeholder="Search notes..."
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                    }}
                />
            </div>
        </>
    )
}

export default Search