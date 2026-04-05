import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, ShieldCheck } from 'lucide-react';

export default function Auth() {
  const [uniqueId, setUniqueId] = useState('');
  const [role, setRole] = useState('community_leader');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Mock validation
    setTimeout(() => {
      localStorage.setItem('eco_user', JSON.stringify({ id: uniqueId, role }));
      navigate('/');
    }, 1200);
  };

  return (
    <div className="container flex-center" style={{ minHeight: '80vh' }}>
      <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '450px' }}>
        <div className="flex-center" style={{ marginBottom: '24px' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '16px', borderRadius: '50%', color: '#10b981' }}>
             <Leaf size={40} />
          </div>
        </div>
        <h1 className="page-title" style={{ textAlign: 'center', fontSize: '2rem' }}>Welcome Back</h1>
        <p className="subtitle" style={{ textAlign: 'center', marginBottom: '32px' }}>Enter your Unique ID to manage energy</p>
        
        <form onSubmit={handleLogin}>
          <div className="input-group delay-100 animate-fade-in">
            <label htmlFor="uniqueId">Unique Community ID</label>
            <input 
              type="text" 
              id="uniqueId"
              className="input-field" 
              placeholder="e.g. ECO-2024-X89" 
              value={uniqueId}
              onChange={(e) => setUniqueId(e.target.value)}
              required
            />
          </div>
          
          <div className="input-group delay-200 animate-fade-in">
            <label htmlFor="role">Select Role</label>
            <select 
              id="role"
              className="input-field" 
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="community_leader">Community Leader</option>
              <option value="energy_provider">Energy Provider</option>
            </select>
          </div>
          
          <button 
            type="submit" 
            className="btn btn-primary delay-300 animate-fade-in" 
            style={{ width: '100%', marginTop: '16px' }}
            disabled={isLoading}
          >
            {isLoading ? 'Validating ID...' : <><ShieldCheck size={20} /> Access Portal</>}
          </button>
        </form>
      </div>
    </div>
  );
}
