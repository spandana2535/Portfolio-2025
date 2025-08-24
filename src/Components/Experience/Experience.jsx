import React from 'react';
import './experience.css';
import tcs from '../../resources/tcs.png';
import intapp from '../../resources/intapp.png';
const Experience = () => {
  return (
    <section id="experience">
      <h5>my Work </h5>
      <h2>Experience</h2>
      <div className=" container experience-content">
        <div className='experience-points'>
          <h3>Software Engineer </h3>
          <p>Oct 2023 - Present</p>
          <h4>
            <a href="https://www.intapp.com/" target="_blank" rel="noopener noreferrer">
              Intelligence Applied, Inc (INTAPP) | Charlotte, NC
            </a>
          </h4>
          <br />

          <p>
            At my current role, I have been deeply involved in developing and enhancing RESTful APIs within a Spring Boot multi-module microservices application, focusing on scalability, security, and high performance.
            I implemented server-side role-based access control (RBAC) to safeguard data and ensure compliance, while onboarding new clients with tailored workflows and feature configurations.
            My responsibilities also include managing code, CI/CD pipelines, and deployments across sandbox and production environments using Azure DevOps, Jenkins, and Argo CD.
            I designed and optimized dashboards and reporting tools with Redis caching and pipelines, managed multi-tenant architecture with proper data isolation, and engineered email notifications through Azure Email Session services.
            Additionally, I optimized PostgreSQL queries, handled schema changes via Liquibase, automated compliance tasks using Kafka-orchestrated cron jobs, and configured Azure Blob Storage for secure storage of critical resources.
            I also developed and executed large-scale data load scripts, contributed to authentication/authorization mechanisms using secure tokens, and proactively resolved complex issues to maintain system stability.
            Throughout, I actively participate in Agile/Scrum ceremonies, collaborating cross-functionally to deliver high-quality solutions on schedule.
          </p>
          <br></br>
          <h3>Systems Engineer </h3>
          <p>Aug 2019 - Dec 2021</p>
          <h4>
            <a href="https://www.tcs.com/" target="_blank">
              Tata Consultancy Services (TCSs) | Bangalore, India
            </a>
          </h4>
          <p>
            Developed resilient Spring Boot batch applications using Spring Batch, efficiently processing and importing large datasets into MySQL databases. Designed and implemented complex databases, writing advanced SQL queries and stored procedures to solve challenging technical problems. Engineered REST API controllers for seamless HTTP request handling and created intuitive user interfaces using Spring MVC, HTML5, CSS, JavaScript, React JS, and Redux, connecting web pages to backend databases for full CRUD operations. Monitored and optimized database performance using tools like pgAdmin4, and utilized Git for collaborative development within an Agile environment. Provided product support for a role-based access application, troubleshooting issues and guiding users in assigning and managing access to ensure smooth and secure application usage.
          </p>
          <br></br>
        </div>
      </div>
    </section>
  )
}

export default Experience

