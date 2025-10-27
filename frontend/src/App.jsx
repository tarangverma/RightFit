import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import Papa from 'papaparse';
import { ChevronRight, Download, Search, School, TrendingUp, Award, Briefcase } from 'lucide-react';

// University logo mapping (using placeholder images)
const universityLogos = {
  'Harvard': 'https://upload.wikimedia.org/wikipedia/en/2/29/Harvard_shield_wreath.svg',
  'Stanford': 'https://identity.stanford.edu/wp-content/uploads/sites/3/2020/07/block-s-right.png',
  'MIT': 'https://upload.wikimedia.org/wikipedia/commons/0/0c/MIT_logo.svg',
  'Wharton': 'https://upload.wikimedia.org/wikipedia/commons/9/92/Wharton_Logo.svg',
  'default': 'https://images.unsplash.com/20/cambridge.JPG?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1147'
};

const getUniversityLogo = (universityName) => {
  for (let key in universityLogos) {
    if (universityName.includes(key)) {
      return universityLogos[key];
    }
  }
  return universityLogos.default;
};

// Breadcrumb Component
const Breadcrumb = ({ step }) => {
  const steps = ['Input Details', 'View Results', 'Export Data'];
  return (
    <nav className="flex items-center space-x-2 mb-8 text-sm">
      {steps.map((s, i) => (
        <div key={i} className="flex items-center">
          <span className={`${i <= step ? 'text-blue-600 dark:text-blue-400 font-semibold' : 'text-gray-400'}`}>
            {s}
          </span>
          {i < steps.length - 1 && <ChevronRight className="w-4 h-4 mx-2 text-gray-400" />}
        </div>
      ))}
    </nav>
  );
};

// Enhanced InputField with icons
const InputField = ({ label, type, value, onChange, error, min, max, step, icon: Icon }) => (
  <div className="mb-4">
    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{label}</label>
    <div className="relative">
      {Icon && <Icon className="absolute left-3 top-3 w-5 h-5 text-gray-400" />}
      <input
        type={type}
        value={value}
        onChange={onChange}
        className={`mt-1 p-3 ${Icon ? 'pl-10' : ''} w-full border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${
          error ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
        } dark:bg-gray-700 dark:text-white`}
        min={min}
        max={max}
        step={step}
      />
    </div>
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);

// Enhanced Button
const Button = ({ children, onClick, disabled, variant = 'primary', icon: Icon }) => {
  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white',
    secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600'
  };
  
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${variants[variant]} px-6 py-3 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg flex items-center gap-2`}
    >
      {Icon && <Icon className="w-5 h-5" />}
      {children}
    </button>
  );
};

// Enhanced UniversityCard with images
const UniversityCard = ({ uni, rank }) => (
  <div className="border border-gray-200 dark:border-gray-700 p-6 mb-4 rounded-xl shadow-lg hover:shadow-xl transition-all bg-white dark:bg-gray-800">
    <div className="flex items-start gap-4">
      <div className="flex-shrink-0">
        <img 
          src={getUniversityLogo(uni.university)} 
          alt={uni.university}
          className="w-20 h-20 object-contain rounded-lg bg-gray-50 dark:bg-gray-700 p-2"
          onError={(e) => { e.target.src = universityLogos.default; }}
        />
      </div>
      <div className="flex-1">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs font-bold px-2 py-1 rounded">
                #{rank}
              </span>
              <h3 className="font-bold text-lg text-gray-900 dark:text-white">{uni.university}</h3>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{uni.admission_chance}%</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Admission Chance</div>
          </div>
        </div>
        
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
            <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Acceptance Rate</div>
            <div className="font-semibold text-gray-900 dark:text-white">{uni.program_stats.acceptance_rate}%</div>
          </div>
          <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
            <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Avg GMAT</div>
            <div className="font-semibold text-gray-900 dark:text-white">{uni.program_stats.avg_gmat}</div>
          </div>
          <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
            <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Avg GPA</div>
            <div className="font-semibold text-gray-900 dark:text-white">{uni.program_stats.avg_gpa}</div>
          </div>
          <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
            <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Avg Experience</div>
            <div className="font-semibold text-gray-900 dark:text-white">{uni.program_stats.avg_work_exp} years</div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// LoadingSpinner
const LoadingSpinner = () => (
  <div className="flex justify-center items-center py-12">
    <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-blue-600"></div>
  </div>
);

function App() {
  const [testType, setTestType] = useState('GMAT');
  const [gmat, setGmat] = useState('');
  const [greVerbal, setGreVerbal] = useState('');
  const [greQuant, setGreQuant] = useState('');
  const [gpa, setGpa] = useState('');
  const [workExp, setWorkExp] = useState('');
  const [programType, setProgramType] = useState('MBA');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [breadcrumbStep, setBreadcrumbStep] = useState(0);

  const validate = () => {
    const newErrors = {};
    if (testType === 'GMAT') {
      if (gmat < 0 || gmat > 800) newErrors.gmat = 'GMAT must be between 0-800';
    } else {
      if (greVerbal < 130 || greVerbal > 170) newErrors.greVerbal = 'Verbal must be between 130-170';
      if (greQuant < 130 || greQuant > 170) newErrors.greQuant = 'Quant must be between 130-170';
    }
    if (gpa < 0 || gpa > 4) newErrors.gpa = 'GPA must be between 0-4';
    if (workExp < 0) newErrors.workExp = 'Experience must be >= 0';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    setBreadcrumbStep(1);
    try {
      const payload = {
        gmat_score: testType === 'GMAT' ? parseFloat(gmat) : 0,
        gre_verbal: testType === 'GRE' ? parseFloat(greVerbal) : 0,
        gre_quant: testType === 'GRE' ? parseFloat(greQuant) : 0,
        gpa: parseFloat(gpa),
        work_experience: parseFloat(workExp),
        program_type: programType,
      };
      
      const response = await fetch('http://localhost:4000/api/match', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch matches');
      }
      
      const data = await response.json();
      setResults(data);
    } catch (err) {
      alert('Error: ' + err.message);
      setBreadcrumbStep(0);
    }
    setLoading(false);
  };

  const exportCSV = () => {
    setBreadcrumbStep(2);
    const csvData = results.map(r => ({
      University: r.university,
      Chance: r.admission_chance,
      Acceptance: r.program_stats.acceptance_rate,
      AvgGMAT: r.program_stats.avg_gmat,
      AvgGPA: r.program_stats.avg_gpa,
      AvgExp: r.program_stats.avg_work_exp,
    }));
    const csv = Papa.unparse(csvData);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'university_matches.csv';
    a.click();
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-indigo-100'}`}>
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <School className="w-10 h-10 text-blue-600" />
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Right Fit Matcher</h1>
            </div>
            <Button onClick={() => setDarkMode(!darkMode)} variant="secondary">
              {darkMode ? '☀️' : '🌙'} {darkMode ? 'Light' : 'Dark'} Mode
            </Button>
          </div>
          <p className="text-gray-600 dark:text-gray-300">Find your perfect university match based on your profile</p>
        </div>

        <Breadcrumb step={breadcrumbStep} />

        {/* Input Form */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-6">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-blue-600" />
            Your Profile
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Test Type</label>
              <select 
                value={testType} 
                onChange={e => setTestType(e.target.value)} 
                className="p-3 border border-gray-300 dark:border-gray-600 w-full rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              >
                <option>GMAT</option>
                <option>GRE</option>
              </select>
            </div>
            
            {testType === 'GMAT' ? (
              <InputField 
                label="GMAT Score" 
                type="number" 
                value={gmat} 
                onChange={e => setGmat(e.target.value)} 
                error={errors.gmat} 
                min={0} 
                max={800}
                icon={Award}
              />
            ) : (
              <>
                <InputField 
                  label="GRE Verbal" 
                  type="number" 
                  value={greVerbal} 
                  onChange={e => setGreVerbal(e.target.value)} 
                  error={errors.greVerbal} 
                  min={130} 
                  max={170}
                  icon={Award}
                />
                <InputField 
                  label="GRE Quantitative" 
                  type="number" 
                  value={greQuant} 
                  onChange={e => setGreQuant(e.target.value)} 
                  error={errors.greQuant} 
                  min={130} 
                  max={170}
                  icon={Award}
                />
              </>
            )}
            
            <InputField 
              label="GPA (0-4.0)" 
              type="number" 
              value={gpa} 
              onChange={e => setGpa(e.target.value)} 
              error={errors.gpa} 
              min={0} 
              max={4} 
              step={0.01}
              icon={TrendingUp}
            />
            <InputField 
              label="Work Experience (years)" 
              type="number" 
              value={workExp} 
              onChange={e => setWorkExp(e.target.value)} 
              error={errors.workExp} 
              min={0}
              icon={Briefcase}
            />
            <InputField 
              label="Program Type" 
              type="text" 
              value={programType} 
              onChange={e => setProgramType(e.target.value)}
              icon={School}
            />
          </div>
          
          <div className="mt-6">
            <Button onClick={handleSubmit} disabled={loading} icon={Search}>
              {loading ? 'Searching...' : 'Find Matches'}
            </Button>
          </div>
        </div>

        {loading && <LoadingSpinner />}

        {/* Results Section */}
        {results.length > 0 && (
          <>
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Your Matches ({results.length} Universities)
                </h2>
                <Button onClick={exportCSV} variant="secondary" icon={Download}>
                  Export CSV
                </Button>
              </div>
              
              <div className="grid md:grid-cols-1 gap-4">
                {results.map((uni, i) => <UniversityCard key={i} uni={uni} rank={i + 1} />)}
              </div>
            </div>

            {/* Chart Section */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
              <h3 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">Top 5 Admission Chances</h3>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={results.slice(0, 5)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis 
                    dataKey="university" 
                    angle={-45} 
                    textAnchor="end" 
                    height={100}
                    tick={{ fill: darkMode ? '#9CA3AF' : '#374151' }}
                  />
                  <YAxis tick={{ fill: darkMode ? '#9CA3AF' : '#374151' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: darkMode ? '#1F2937' : '#FFFFFF',
                      border: '1px solid #E5E7EB',
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                  <Bar dataKey="admission_chance" fill="#3B82F6" name="Admission Chance %" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;