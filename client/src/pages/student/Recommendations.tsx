import { useEffect, useState } from 'react';
import API from '../../api/axios';
import { Sparkles, ArrowRight, BookMarked, GraduationCap } from 'lucide-react';

interface RecommendedCourse {
  _id: string;
  title: string;
  code: string;
  credits: number;
  reason: string; // Explains why this is recommended (e.g., "Fulfills Core Requirement")
}

const Recommendations = () => {
  const [recommendations, setRecommendations] = useState<RecommendedCourse[]>([]);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        // In a real system, the backend would compare student history with program requirements
        const { data } = await API.get('/courses'); 
        
        // Mocking logic: taking the first 3 published courses and adding a "reason"
        const mockRecs = data.slice(0, 3).map((c: any) => ({
          ...c,
          reason: "Matches your academic track & major requirements"
        }));
        setRecommendations(mockRecs);
      } catch (err) {
        console.error("Failed to fetch recommendations");
      }
    };
    fetchRecommendations();
  }, []);

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
          <Sparkles className="text-yellow-500" /> Personalized Recommendations
        </h1>
        <p className="text-gray-600">Based on your degree progress and major requirements.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {recommendations.length > 0 ? recommendations.map((course) => (
          <div key={course._id} className="bg-white p-6 rounded-2xl shadow-sm border border-blue-100 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded">
                  {course.code}
                </span>
                <BookMarked className="text-gray-300" size={20} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{course.title}</h3>
              <p className="text-sm text-gray-500 mb-4">{course.reason}</p>
            </div>
            
            <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-700">{course.credits} Credits</span>
              <button 
                onClick={() => window.location.href = '/student/catalog'}
                className="text-blue-600 hover:text-blue-800 font-bold text-sm flex items-center gap-1"
              >
                View in Catalog <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )) : (
          <div className="col-span-3 p-12 text-center bg-white rounded-2xl border-2 border-dashed border-gray-200">
            <GraduationCap className="mx-auto text-gray-300 mb-4" size={48} />
            <p className="text-gray-500">Complete your profile to unlock major-specific recommendations.</p>
          </div>
        )}
      </div>

      <div className="mt-12 bg-indigo-900 rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
        <div>
          <h2 className="text-xl font-bold mb-2">Ready to graduate?</h2>
          <p className="text-indigo-200 text-sm">You have completed 75% of your core requirements. Check your degree audit for details.</p>
        </div>
        <button className="bg-white text-indigo-900 px-6 py-2 rounded-lg font-bold whitespace-nowrap">
          View Degree Progress
        </button>
      </div>
    </div>
  );
};

export default Recommendations;