import React from 'react'
import ProjectCard from './ProjectCard'
import styles from '../styles/ProjectList.module.css'

const ProjectList = ({ projects }) => {
  // Show message if no projects found
  if (projects.length === 0) {
    return (
      <div className={styles.listContainer}>
        <p className={styles.noProjects}>No projects found.</p>
      </div>
    )
  }

  return (
    <div className={styles.listContainer}>
      {projects.map(project => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  )
}

export default ProjectList