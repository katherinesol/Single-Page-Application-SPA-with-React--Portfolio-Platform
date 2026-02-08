import React from 'react'
import styles from '../styles/ProjectCard.module.css'

const ProjectCard = ({ project }) => {
  return (
    <div className={styles.card}>
      <div className={styles.imagePlaceholder}>
        {/* Placeholder for project image */}
        <span>✕</span>
      </div>
      <div className={styles.content}>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </div>
  )
}

export default ProjectCard