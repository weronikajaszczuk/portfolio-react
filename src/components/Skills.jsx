import { useState } from 'react';

function Skills({ title, skills }) {
  const [selectedCategory, setSelectedCategory] = useState('Wszystkie');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['Wszystkie', ...new Set(skills.map((skill) => skill.category))];

  const filteredSkills = skills.filter((skill) => {
    const matchesCategory =
      selectedCategory === 'Wszystkie' || skill.category === selectedCategory;
    const matchesSearch =
      skill.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="skille">
      <h2>{title}</h2>

      <div className="skills-controls">
        <div className="filter-buttons">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-btn ${selectedCategory === category ? 'active-filter' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <input
          type="text"
          className="search-input"
          placeholder="Szukaj umiejętności..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Szukaj umiejętności"
        />
      </div>

      <div className="cards">
        {filteredSkills.length > 0 ? (
          filteredSkills.map((skill) => (
            <div className="card" key={skill.id}>
              <span className="skill-badge">{skill.category}</span>
              <h3>{skill.title}</h3>
              <p>{skill.description}</p>
            </div>
          ))
        ) : (
          <p className="empty-message">
            Brak umiejętności pasujących do podanych kryteriów.
          </p>
        )}
      </div>
    </section>
  );
}

export default Skills;