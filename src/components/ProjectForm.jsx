import React, { useState } from 'react'
import styles from '../styles/ProjectForm.module.css'

const ProjectForm = ({ onAddProject }) => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!title.trim() || !description.trim()) return

    onAddProject({ title, description })

    setTitle('')
    setDescription('')
  }

  return (
    <div className={styles.formContainer}>
      <h2>Add Project</h2>
      <form onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter project title"
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter project description"
            rows="3"
          />
        </div>

        <button type="submit" className={styles.addButton}>Add</button>
      </form>
    </div>
  )
}

export default ProjectForm