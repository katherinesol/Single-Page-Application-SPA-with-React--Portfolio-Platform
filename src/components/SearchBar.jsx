import React from 'react'
import styles from '../styles/SearchBar.module.css'

const SearchBar = ({ searchQuery, setSearchQuery }) => {
  return (
    <div className={styles.searchContainer}>
      <input
        type="text"
        placeholder="Search Projects"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className={styles.searchInput}
      />
    </div>
  )
}

export default SearchBar