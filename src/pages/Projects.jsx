import { useState } from 'react';
import { MapPin, Sun, Wind, Droplets, Flame, Plus } from 'lucide-react';

const MOCK_PROJECTS = [
  { id: 1, name: 'Valley Solar Farm', type: 'solar', location: 'North District', active: true, output: '1.2 MW' },
  { id: 2, name: 'Oceanview Turbines', type: 'wind', location: 'Coastal Ridge', active: true, output: '3.5 MW' },
  { id: 3, name: 'River Dam Extension', type: 'hydro', location: 'East Valley', active: false, output: '5.0 MW' },
  { id: 4, name: 'Downtown Geothermal', type: 'geo', location: 'City Center', active: true, output: '800 kW' },
  { id: 5, name: 'Community Solar Roofs', type: 'solar', location: 'Residential Area', active: true, output: '450 kW' },
];

const getTypeIcon = (type) => {
  switch(type) {
    case 'solar': return <Sun size={18} />;
    case 'wind': return <Wind size={18} />;
    case 'hydro': return <Droplets size={18} />;
    case 'geo': return <Flame size={18} />;
    default: return <Sun size={18} />;
  }
};

const getTypeBadge = (type) => {
  return `badge badge-${type}`;
};

export default function Projects() {
  const [filterType, setFilterType] = useState('all');
  const [filterLocation, setFilterLocation] = useState('all');

  const filteredProjects = MOCK_PROJECTS.filter(project => {
    if (filterType !== 'all' && project.type !== filterType) return false;
    if (filterLocation !== 'all' && !project.location.toLowerCase().includes(filterLocation.toLowerCase())) return false;
    return true;
  });

  const uniqueLocations = [...new Set(MOCK_PROJECTS.map(p => p.location))];

  return (
    <div className="container animate-fade-in">
      <div className="flex-between" style={{ marginBottom: '24px' }}>
        <div>
          <h1 className="page-title" style={{ marginBottom: '8px' }}>Renewable Projects</h1>
          <p className="subtitle" style={{ marginBottom: 0 }}>Discover and contribute to community energy initiatives</p>
        </div>
        <button className="btn btn-primary delay-100 animate-fade-in" style={{height: 'max-content'}}>
          <Plus size={18} /> New Project
        </button>
      </div>

      <div className="glass-panel delay-100 flex" style={{ gap: '16px', marginBottom: '24px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
        <div style={{ flex: '1', minWidth: '200px' }}>
          <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Energy Type</label>
          <select 
            className="input-field" 
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="all">All Types</option>
            <option value="solar">Solar Energy</option>
            <option value="wind">Wind Energy</option>
            <option value="hydro">Hydro Energy</option>
            <option value="geo">Geothermal</option>
          </select>
        </div>
        
        <div style={{ flex: '1', minWidth: '200px' }}>
          <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Location</label>
          <select 
            className="input-field" 
            value={filterLocation}
            onChange={(e) => setFilterLocation(e.target.value)}
          >
            <option value="all">All Locations</option>
            {uniqueLocations.map(loc => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-3">
        {filteredProjects.length === 0 ? (
          <div className="glass-panel flex-center" style={{ gridColumn: '1 / -1', padding: '40px' }}>
            <p className="subtitle" style={{margin: 0}}>No projects found matching your criteria.</p>
          </div>
        ) : (
          filteredProjects.map((project, index) => (
            <div key={project.id} className={`glass-panel delay-${(index % 4 + 1) * 100} animate-fade-in`} style={{ display: 'flex', flexDirection: 'column' }}>
              <div className="flex-between" style={{ marginBottom: '16px' }}>
                <span className={getTypeBadge(project.type)}>
                  {getTypeIcon(project.type)} 
                  <span style={{ marginLeft: '4px' }}>{project.type.charAt(0).toUpperCase() + project.type.slice(1)}</span>
                </span>
                <span className={`badge ${project.active ? 'badge-green' : 'badge-yellow'}`}>
                  {project.active ? 'Active' : 'Planned'}
                </span>
              </div>
              
              <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>{project.name}</h3>
              
              <div className="flex" style={{ gap: '6px', color: 'var(--text-muted)', marginBottom: '16px', fontSize: '0.9rem', alignItems: 'center' }}>
                <MapPin size={16} /> {project.location}
              </div>
              
              <div style={{ marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid var(--card-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Output</div>
                  <div style={{ fontWeight: '600' }}>{project.output}</div>
                </div>
                <button className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.85rem' }}>
                  Contribute
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
