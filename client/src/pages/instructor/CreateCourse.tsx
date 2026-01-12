import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import { 
  Upload, 
  Film, 
  CheckCircle, 
  BookOpen, 
  Hash, 
  CreditCard, 
  FileText, 
  Loader2,
  ChevronRight
} from 'lucide-react';

const CreateCourse = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  // Form State
  const [formData, setFormData] = useState({
  title: '',
  code: '',
  credits: 3,
  description: '',
  capacity: 30,
  schedule: { day: 'Monday', slot: '09:00 AM - 10:30 AM' } // Default values
});

  // Media State
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [cloudData, setCloudData] = useState({ url: '', publicId: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Constants - REPLACED WITH YOUR CLOUDINARY DETAILS
  const CLOUD_NAME = "dk1yykhkp"; 
  const UPLOAD_PRESET = "preset"; 

  const handleVideoUpload = async () => {
    if (!videoFile) return alert("Please select a video file first.");
    
    setIsUploading(true);
    const data = new FormData();
    data.append("file", videoFile);
    data.append("upload_preset", UPLOAD_PRESET);

    try {
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/video/upload`,
        { method: "POST", body: data }
      );
      const result = await response.json();
      
      if (result.secure_url) {
        setCloudData({
          url: result.secure_url,
          publicId: result.public_id
        });
      }
    } catch (error) {
      console.error("Cloudinary Error:", error);
      alert("Failed to upload video to Cloudinary.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cloudData.url) return alert("Please upload a video before submitting.");

    setIsSubmitting(true);
    try {
      const payload = {
        ...formData,
        videoUrl: cloudData.url,
        cloudinary_public_id: cloudData.publicId,
        collegeName: user.collegeName,
        department: user.department
      };

      // Backend will automatically trigger Hugging Face AI Analysis
      await API.post('/courses/create', payload);
      
      alert("Course submitted for Authority Review!");
      navigate('/instructor/dashboard');
    } catch (error) {
      console.error("Submission Error:", error);
      alert("Failed to create course.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-black text-gray-900 tracking-tight flex items-center gap-3">
            <BookOpen className="text-indigo-600" /> NEW_COURSE_ENTRY
          </h1>
          <p className="text-gray-500 font-medium mt-2">Upload media and trigger AI metadata generation.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Side: Media Upload */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest block mb-4">
                Course Video Content
              </label>
              
              {!cloudData.url ? (
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-gray-200 rounded-2xl p-6 text-center hover:border-indigo-300 transition-colors">
                    <Film className="mx-auto text-gray-300 mb-2" size={32} />
                    <input 
                      type="file" 
                      accept="video/*" 
                      className="hidden" 
                      id="video-input" 
                      onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
                    />
                    <label htmlFor="video-input" className="cursor-pointer text-sm font-bold text-indigo-600 hover:underline">
                      {videoFile ? videoFile.name : "Select MP4 File"}
                    </label>
                  </div>
                  <button 
                    type="button"
                    onClick={handleVideoUpload}
                    disabled={isUploading || !videoFile}
                    className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 disabled:bg-gray-300 transition-all"
                  >
                    {isUploading ? <Loader2 className="animate-spin" size={18} /> : <Upload size={18} />}
                    {isUploading ? "Uploading..." : "Upload to Cloudinary"}
                  </button>
                </div>
              ) : (
                <div className="bg-green-50 border border-green-100 p-4 rounded-2xl flex items-center gap-3">
                  <CheckCircle className="text-green-600" />
                  <div>
                    <p className="text-sm font-bold text-green-900">Video Secured</p>
                    <p className="text-[10px] text-green-700 truncate w-32">{cloudData.publicId}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-indigo-900 p-6 rounded-3xl text-white">
              <h4 className="font-bold mb-2 flex items-center gap-2">
                <CheckCircle size={16} /> AI Automation Active
              </h4>
              <p className="text-xs text-indigo-200 leading-relaxed">
                Upon submission, Mistral-7B will analyze your description to generate difficulty levels and key concepts for the Authority.
              </p>
            </div>
          </div>

          {/* Right Side: Details Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Course Title</label>
                  <input 
                    required
                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                    placeholder="e.g. Advanced Neural Networks"
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Course Code</label>
                  <div className="relative">
                    <Hash className="absolute left-4 top-4 text-gray-300" size={18} />
                    <input 
                      required
                      className="w-full p-4 pl-12 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                      placeholder="CS501"
                      onChange={(e) => setFormData({...formData, code: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Credits</label>
                  <div className="relative">
                    <CreditCard className="absolute left-4 top-4 text-gray-300" size={18} />
                    <input 
                      required
                      type="number"
                      className="w-full p-4 pl-12 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                      placeholder="3"
                      onChange={(e) => setFormData({...formData, credits: parseInt(e.target.value)})}
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Max Capacity</label>
                  <input 
                    required
                    type="number"
                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                    placeholder="60"
                    onChange={(e) => setFormData({...formData, capacity: parseInt(e.target.value)})}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Lecture Day</label>
                  <select 
                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl outline-none"
                    onChange={(e) => setFormData({...formData, schedule: {...formData.schedule, day: e.target.value}})}
                  >
                    {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(day => (
                      <option key={day} value={day}>{day}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Time Slot</label>
                  <select 
                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl outline-none"
                    onChange={(e) => setFormData({...formData, schedule: {...formData.schedule, slot: e.target.value}})}
                  >
                    <option value="09:00 AM - 10:30 AM">09:00 AM - 10:30 AM</option>
                    <option value="11:00 AM - 12:30 PM">11:00 AM - 12:30 PM</option>
                    <option value="02:00 PM - 03:30 PM">02:00 PM - 03:30 PM</option>
                    <option value="04:00 PM - 05:30 PM">04:00 PM - 05:30 PM</option>
                  </select>
                </div>
              </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Course Description (Used for AI Analysis)</label>
                <div className="relative">
                  <FileText className="absolute left-4 top-4 text-gray-300" size={18} />
                  <textarea 
                    required
                    rows={4}
                    className="w-full p-4 pl-12 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                    placeholder="Provide a detailed description of the course content and objectives..."
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={isSubmitting || !cloudData.url}
                className="w-full bg-gray-900 text-white py-4 rounded-2xl font-black text-lg flex items-center justify-center gap-2 hover:bg-black transition-all shadow-xl disabled:bg-gray-200"
              >
                {isSubmitting ? <Loader2 className="animate-spin" /> : null}
                {isSubmitting ? "PROCESSING_AI_REVIEW..." : "Submit for Institutional Review"}
                {!isSubmitting && <ChevronRight size={20} />}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateCourse;