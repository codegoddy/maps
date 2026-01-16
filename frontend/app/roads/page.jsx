"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { Plus, RefreshCw, Loader2 } from 'lucide-react';
import Sidebar from '../../components/dashboard/Sidebar/Sidebar';
import Header from '../../components/dashboard/Header/Header';
import AddRoadModal from '../../components/roads/AddRoadModal';
import RoadsMap from '../../components/roads/RoadsMap';
import { roadNews } from '../../data/mockData';

export default function RoadsPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState('roads');
  const [roads, setRoads] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Fetch roads from backend
  const fetchRoads = async () => {
    try {
      const { getRoads } = await import('../../lib/roads');
      const data = await getRoads();
      setRoads(data);
    } catch (err) {
      console.warn('Failed to fetch from backend, using mock data:', err.message);
      // Fallback to mock data if backend is unavailable
      setRoads(roadNews);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchRoads();
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await fetchRoads();
  };

  const handleRoadCreated = (newRoad) => {
    setRoads((prev) => [newRoad, ...prev]);
  };

  const handleLogout = () => {
    router.push('/login');
  };

  const handleNavigation = (section) => {
    setActiveSection(section);
    if (section === 'overview') {
      router.push('/dashboard');
    } else {
      router.push(`/${section}`);
    }
  };

  // Filter roads by type
  const badRoads = roads.filter(road => road.type === 'Bad Road');
  const constructionRoads = roads.filter(road => road.type === 'Construction');
  const maintenanceRoads = roads.filter(road => road.type === 'Maintenance');

  const RoadCard = ({ road, hoverColor }) => (
    <div 
      key={road.id}
      className={`bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md hover:border-${hoverColor}-500/30 transition-all duration-300`}
    >
      <div className="flex items-start justify-between mb-3">
        <h4 className="text-text-main font-semibold text-lg">{road.title}</h4>
        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
          road.status === 'Critical' ? 'bg-red-500/20 text-red-400' :
          road.status === 'Warning' ? 'bg-amber-500/20 text-amber-400' :
          road.status === 'In Progress' ? 'bg-amber-500/20 text-amber-400' :
          road.status === 'Scheduled' ? 'bg-blue-500/20 text-blue-400' :
          road.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-400' :
          'bg-blue-500/20 text-blue-400'
        }`}>
          {road.status}
        </span>
      </div>
      <p className="text-text-muted text-sm mb-3">{road.description}</p>
      <div className="flex items-center justify-between text-sm">
        <span className="text-text-muted">{road.location}</span>
        <span className="text-text-muted">{road.date}</span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-bg-dark flex">
      {/* Sidebar */}
      <Sidebar 
        activeSection={activeSection} 
        setActiveSection={handleNavigation}
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <div className="flex-1 ml-[60px] md:ml-[260px] transition-all duration-300 overflow-x-hidden">
        {/* Animated Background */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px] animate-pulse delay-1000"></div>
        </div>

        {/* Header */}
        <Header 
          title="Roads Management"
          subtitle="Monitor and manage road conditions, construction, and maintenance."
          showNewReport={false}
          user={user}
        />

        {/* Page Content */}
        <div className="relative z-10 w-full max-w-full overflow-x-hidden p-4 md:p-6">
          {/* Page Header with Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <h2 className="text-3xl font-bold text-text-main">Roads Management</h2>
            <div className="flex items-center gap-3">
              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="px-4 py-2.5 bg-white/5 border border-glass-border rounded-xl text-text-muted text-sm font-medium transition-all duration-200 hover:bg-white/10 hover:text-text-main disabled:opacity-50 flex items-center gap-2"
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                Refresh
              </button>
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-4 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold transition-all duration-200 hover:bg-primary-dark hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/25 flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Road
              </button>
            </div>
          </div>
          
          {/* Map Section */}
          <RoadsMap roads={roads} />
          
          {/* Loading State */}
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 text-primary animate-spin" />
            </div>
          ) : (
            <>
              {/* Summary Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md">
                  <div className="text-text-muted text-sm font-medium mb-2">Bad Roads</div>
                  <div className="text-3xl font-bold text-red-400">{badRoads.length}</div>
                </div>
                <div className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md">
                  <div className="text-text-muted text-sm font-medium mb-2">Under Construction</div>
                  <div className="text-3xl font-bold text-amber-400">{constructionRoads.length}</div>
                </div>
                <div className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md">
                  <div className="text-text-muted text-sm font-medium mb-2">Maintenance Scheduled</div>
                  <div className="text-3xl font-bold text-blue-400">{maintenanceRoads.length}</div>
                </div>
              </div>

              {/* Empty State */}
              {roads.length === 0 ? (
                <div className="text-center py-16">
                  <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Plus className="w-8 h-8 text-text-muted" />
                  </div>
                  <h3 className="text-xl font-semibold text-text-main mb-2">No roads yet</h3>
                  <p className="text-text-muted mb-6">Get started by adding your first road entry.</p>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="px-6 py-3 bg-primary text-white rounded-xl text-sm font-semibold transition-all duration-200 hover:bg-primary-dark inline-flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add Road
                  </button>
                </div>
              ) : (
                <>
                  {/* Bad Roads Section */}
                  {badRoads.length > 0 && (
                    <div className="mb-8">
                      <h3 className="text-2xl font-bold text-text-main mb-4">Bad Roads</h3>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {badRoads.map((road) => (
                          <RoadCard key={road.id} road={road} hoverColor="red" />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Construction Section */}
                  {constructionRoads.length > 0 && (
                    <div className="mb-8">
                      <h3 className="text-2xl font-bold text-text-main mb-4">Under Construction</h3>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {constructionRoads.map((road) => (
                          <RoadCard key={road.id} road={road} hoverColor="amber" />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Maintenance Section */}
                  {maintenanceRoads.length > 0 && (
                    <div className="mb-8">
                      <h3 className="text-2xl font-bold text-text-main mb-4">Scheduled Maintenance</h3>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {maintenanceRoads.map((road) => (
                          <RoadCard key={road.id} road={road} hoverColor="blue" />
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </div>

      {/* Add Road Modal */}
      <AddRoadModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleRoadCreated}
      />
    </div>
  );
}
