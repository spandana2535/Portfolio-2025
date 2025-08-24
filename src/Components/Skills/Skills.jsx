import React from 'react';
import './skills.css';
import 'react-perfect-scrollbar/dist/css/styles.css';

const Skills = () => {
  return (
    <section id="skills">
      <h5>My Skills</h5>
      <h2>What I Expertise In</h2>
      <div className="container skills-container">

        <article className='skill'>
          <h3>Programming</h3>
          <ol>
            <li>Java/J2EE</li>
            <li>JDBC</li>
            <li>SQL</li>
            <li>Data Structures and Algorithms</li>
          </ol>
        </article>

        <article className='skill'>
          <h3>Databases</h3>
          <ol>
            <li>PostgreSQL</li>
            <li>MySQL</li>
            <li>MongoDB (Indexing, Query Optimization, Liquibase migrations)</li>
          </ol>
        </article>

        <article className='skill'>
          <h3>Cloud & DevOps</h3>
          <ol>
            <li>AWS (EC2, S3, DynamoDB, IAM, Lambda, CloudFormation – Certified)</li>
            <li>Azure DevOps</li>
          </ol>
        </article>

        <article className='skill'>
          <h3>Frameworks & Libraries</h3>
          <ol>
            <li>Spring Boot</li>
            <li>Spring MVC</li>
            <li>Spring Batch</li>
            <li>Hibernate</li>
            <li>NodeJS</li>
            <li>ReactJS</li>
            <li>Redux</li>
            <li>ExpressJS</li>
          </ol>
        </article>

        <article className='skill'>
          <h3>Caching & Messaging</h3>
          <ol>
            <li>Redis (caching, pipelines)</li>
            <li>Kafka (job orchestration)</li>
          </ol>
        </article>

        <article className='skill'>
          <h3>CI/CD & Tools</h3>
          <ol>
            <li>Jenkins</li>
            <li>Argo CD</li>
            <li>Git</li>
            <li>IntelliJ IDEA</li>
            <li>Eclipse</li>
            <li>VS Code</li>
            <li>Linux/Unix</li>
            <li>Postman</li>
            <li>pgAdmin</li>
          </ol>
        </article>

        <article className='skill'>
          <h3>Web Technologies</h3>
          <ol>
            <li>HTML5</li>
            <li>CSS3</li>
            <li>JavaScript</li>
            <li>REST APIs</li>
          </ol>
        </article>

        <article className='skill'>
          <h3>Methodologies</h3>
          <ol>
            <li>Agile/Scrum</li>
            <li>Microservices</li>
            <li>Multi-tenancy</li>
            <li>Role-Based Access Control (RBAC)</li>
            <li>Debugging & Performance Tuning</li>
          </ol>
        </article>

      </div>
    </section>
  );
};

export default Skills;
