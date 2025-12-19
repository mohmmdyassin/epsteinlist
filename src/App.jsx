import React, { useState, useMemo } from 'react';
import { Search, Users, Filter } from 'lucide-react';
import './index.css';

const EpsteinList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const people = [
    // Politicians & Public Officials
    { name: "Prince Andrew", category: "Politicians & Public Officials" },
    { name: "Bill Clinton", category: "Politicians & Public Officials" },
    { name: "Donald Trump", category: "Politicians & Public Officials" },
    { name: "Hillary Clinton", category: "Politicians & Public Officials" },
    { name: "Bill Richardson", category: "Politicians & Public Officials" },
    { name: "Al Gore", category: "Politicians & Public Officials" },
    { name: "George Mitchell", category: "Politicians & Public Officials" },
    { name: "Ehud Barak", category: "Politicians & Public Officials" },
    { name: "Larry Summers", category: "Politicians & Public Officials" },
    
    // Celebrities & Media Figures
    { name: "Stephen Hawking", category: "Celebrities & Media Figures" },
    { name: "David Copperfield", category: "Celebrities & Media Figures" },
    { name: "Naomi Campbell", category: "Celebrities & Media Figures" },
    { name: "Leonardo DiCaprio", category: "Celebrities & Media Figures" },
    { name: "Cameron Diaz", category: "Celebrities & Media Figures" },
    { name: "Cate Blanchett", category: "Celebrities & Media Figures" },
    { name: "Kevin Spacey", category: "Celebrities & Media Figures" },
    { name: "Bruce Willis", category: "Celebrities & Media Figures" },
    { name: "Courtney Love", category: "Celebrities & Media Figures" },
    { name: "Bob Weinstein", category: "Celebrities & Media Figures" },
    
    // Business & Academia
    { name: "Bill Gates", category: "Business & Academia" },
    { name: "Leslie Wexner", category: "Business & Academia" },
    { name: "Glenn Dubin", category: "Business & Academia" },
    { name: "Eva Dubin", category: "Business & Academia" },
    { name: "Tom Pritzker", category: "Business & Academia" },
    { name: "Marvin Minsky", category: "Business & Academia" },
    { name: "Steven Hoffenberg", category: "Business & Academia" },
    { name: "Ron Eppinger", category: "Business & Academia" },
    
    // Legal, Journalists & Associates
    { name: "Alan Dershowitz", category: "Legal, Journalists & Associates" },
    { name: "David Boies", category: "Legal, Journalists & Associates" },
    { name: "Vicky Ward", category: "Legal, Journalists & Associates" },
    { name: "Louis Freeh", category: "Legal, Journalists & Associates" },
    { name: "Paul Cassell", category: "Legal, Journalists & Associates" },
    { name: "Sharon Churcher", category: "Legal, Journalists & Associates" },
    { name: "Bradley Edwards", category: "Legal, Journalists & Associates" },
    { name: "Eric Gany", category: "Legal, Journalists & Associates" },
    { name: "John Connelly", category: "Legal, Journalists & Associates" },
    { name: "Douglas Band", category: "Legal, Journalists & Associates" },
    
    // Victims, Witnesses & Household Staff
    { name: "Virginia Giuffre", category: "Victims, Witnesses & Household Staff" },
    { name: "Annie Farmer", category: "Victims, Witnesses & Household Staff" },
    { name: "Maria Farmer", category: "Victims, Witnesses & Household Staff" },
    { name: "Sarah Ransome", category: "Victims, Witnesses & Household Staff" },
    { name: "Katie Johnson", category: "Victims, Witnesses & Household Staff" },
    { name: "Juan Alessi", category: "Victims, Witnesses & Household Staff" },
    { name: "Cecilia Alessi", category: "Victims, Witnesses & Household Staff" },
    { name: "Alfredo Rodriguez", category: "Victims, Witnesses & Household Staff" },
    
    // Core Figures
    { name: "Ghislaine Maxwell", category: "Core Figures" },
    { name: "Jean-Luc Brunel", category: "Core Figures" },
    { name: "Nalini Unagar", category: "Core Figures" }
  ];

  const categories = [
    "all",
    "Politicians & Public Officials",
    "Celebrities & Media Figures",
    "Business & Academia",
    "Legal, Journalists & Associates",
    "Victims, Witnesses & Household Staff",
    "Core Figures"
  ];

  const filteredPeople = useMemo(() => {
    return people.filter(person => {
      const matchesSearch = person.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || person.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const getCategoryClass = (category) => {
    const classes = {
      "Politicians & Public Officials": "badge-blue",
      "Celebrities & Media Figures": "badge-purple",
      "Business & Academia": "badge-green",
      "Legal, Journalists & Associates": "badge-yellow",
      "Victims, Witnesses & Household Staff": "badge-red",
      "Core Figures": "badge-dark"
    };
    return classes[category] || "badge-gray";
  };

  return (
    <div className="container">
      {/* Header */}
      <div className="header">
        <h1 className="title">EpsteinClientsList</h1>
        <p className="subtitle">Names appearing in the Epstein files</p>
      </div>

      {/* Search and Filter Section */}
      <div className="filter-section">
        {/* Search Bar */}
        <div className="search-wrapper">
          <Search className="search-icon" size={20} />
          <input
            type="text"
            placeholder="Search names..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        {/* Category Filter */}
        <div className="filter-label">
          <Filter size={20} className="filter-icon" />
          <span>Filter by category:</span>
        </div>
        
        <div className="category-buttons">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
            >
              {category === 'all' ? 'All Categories' : category}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="results-count">
        <Users size={20} className="users-icon" />
        <span>{filteredPeople.length} {filteredPeople.length === 1 ? 'person' : 'people'} found</span>
      </div>

      {/* Names Grid */}
      <div className="names-grid">
        {filteredPeople.map((person, index) => (
          <div key={index} className="person-card">
            <h3 className="person-name">{person.name}</h3>
            <span className={`category-badge ${getCategoryClass(person.category)}`}>
              {person.category}
            </span>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredPeople.length === 0 && (
        <div className="no-results">
          <p>No results found</p>
        </div>
      )}

      {/* Footer Disclaimer */}
      <div className="footer-disclaimer">
        <p>This list represents names mentioned in publicly available Epstein-related documents.</p>
        <p>Inclusion does not imply wrongdoing or criminal activity.</p>
      </div>
    </div>
  );
};

export default EpsteinList;