import React, { useState } from 'react'
import ProjectForm from './components/ProjectForm'
import SearchBar from './components/SearchBar'
import ProjectList from './components/ProjectList'
import styles from './styles/App.module.css'

// Initial project data
const initialProjects = [
  { id: 1, title: 'Portfolio Website', description: 'A personal portfolio built with React and CSS' },
  { id: 2, title: 'E-commerce App', description: 'Online store with cart and checkout features' },
  { id: 3, title: 'Weather Dashboard', description: 'Real-time weather app using external API' }
]

const App = () => {
  // State for projects
  const [projects, setProjects] = useState(initialProjects)
  
  // State for search query
  const [searchQuery, setSearchQuery] = useState('')

  // Add new project
  const addProject = (newProject) => {
    const projectWithId = {
      ...newProject,
      id: Date.now()
    }
    setProjects([...projects, projectWithId])
  }

  // Filter projects based on search query
  const filteredProjects = projects.filter(project =>
    project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1>Personal Project Showcase App</h1>
      </header>

      <main className={styles.main}>
        {/* Add Project Form */}
        <ProjectForm onAddProject={addProject} />

        {/* Search Bar */}
        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

        {/* Project List */}
        <ProjectList projects={filteredProjects} />
      </main>
    </div>
  )
}

export default App