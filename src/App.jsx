import React, { useState } from "react";
import { Heart, Users, Brain, Smile, MessageCircle, Target, Award, Zap, ArrowLeft, MessageSquare, X } from "lucide-react";
import "./App.css";
import { supabase } from "./supabaseClient";

const StatCard = ({ icon: Icon, title, value }) => (
  <div className="card-glass p-6 text-center">
    <Icon className="w-10 h-10 text-primary-600 mx-auto mb-3" />
    <p className="text-gray-600 text-sm mb-2">{title}</p>
    <p className="text-3xl font-bold text-primary-700">{value}</p>
  </div>
);

const FeatureCard = ({ icon: Icon, title, description }) => (
  <div className="card-glass p-8 hover:scale-105 transform transition-all">
    <Icon className="w-12 h-12 text-accent-500 mb-4" />
    <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{description}</p>
  </div>
);

const TestimonialCard = ({ name, role, message, image }) => (
  <div className="card-glass p-8">
    <div className="flex items-start gap-4 mb-4">
      <div className="w-14 h-14 bg-gradient-to-br from-primary-400 to-accent-400 rounded-full flex items-center justify-center flex-shrink-0">
        <span className="text-2xl">{image}</span>
      </div>
      <div>
        <p className="font-bold text-gray-900">{name}</p>
        <p className="text-sm text-primary-600 font-semibold">{role}</p>
      </div>
    </div>
    <p className="text-gray-700 leading-relaxed italic">"{message}"</p>
    <div className="flex gap-1 mt-4">
      {[...Array(5)].map((_, i) => (
        <span key={i} className="text-accent-500">★</span>
      ))}
    </div>
  </div>
);

const TeamMember = ({ name, role, image, onClick }) => (
  <div onClick={onClick} className="card-glass p-6 text-center hover:scale-105 transform transition-all cursor-pointer">
    <div className="w-24 h-24 bg-gradient-to-br from-primary-400 to-accent-400 rounded-full mx-auto mb-4 flex items-center justify-center">
      <span className="text-4xl text-white font-bold">{image}</span>
    </div>
    <h4 className="text-lg font-bold text-gray-900">{name}</h4>
    <p className="text-primary-600 font-semibold">{role}</p>
  </div>
);

const AboutModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="card-glass max-w-3xl w-full p-8 my-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-3xl font-bold text-gray-900">About Next Door Nicety</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">✕</button>
        </div>
        
        <div className="space-y-6 text-gray-700">
          <div>
            <h4 className="text-xl font-bold text-gray-900 mb-3">Who We Are</h4>
            <p className="leading-relaxed">
              Next Door Nicety is a youth-driven mental health and social well-being organization committed to building a kinder, discrimination-free society. We believe that mental health is as important as physical health, and that everyone deserves access to empathetic support and genuine human connection.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-bold text-gray-900 mb-3">Our Story</h4>
            <p className="leading-relaxed">
              Founded in 2021 by Vanshika Jyoti Bajaj, Next Door Nicety emerged from a simple yet powerful belief: that peer support can transform lives. What started as a small initiative has grown into a vibrant community of 500+ members across 15+ colleges, with 1000+ lives impacted and 50+ support sessions conducted.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-bold text-gray-900 mb-3">What We Believe</h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <span className="text-accent-500 font-bold mt-1">•</span>
                <span><strong>Mental health matters:</strong> Emotional well-being is fundamental to a fulfilling life</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent-500 font-bold mt-1">•</span>
                <span><strong>Stigma must end:</strong> Open conversations break down barriers and build bridges</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent-500 font-bold mt-1">•</span>
                <span><strong>Empathy is powerful:</strong> Understanding and compassion heal wounds and inspire change</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent-500 font-bold mt-1">•</span>
                <span><strong>Youth leads change:</strong> Young people have the energy, perspective, and passion to transform society</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold text-gray-900 mb-3">Our Approach</h4>
            <p className="leading-relaxed">
              We combine peer support with mental health awareness to create safe spaces where conversations flow freely. Through workshops, campaigns, support circles, and community events, we foster emotional intelligence and resilience. Our youth-led model ensures that the voices of young people guide our work.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-bold text-gray-900 mb-3">Impact by Numbers</h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-primary-50 p-4 rounded-lg">
                <p className="text-3xl font-bold text-primary-600">500+</p>
                <p className="text-gray-700">Active Community Members</p>
              </div>
              <div className="bg-accent-50 p-4 rounded-lg">
                <p className="text-3xl font-bold text-accent-600">1000+</p>
                <p className="text-gray-700">Lives Impacted</p>
              </div>
              <div className="bg-primary-50 p-4 rounded-lg">
                <p className="text-3xl font-bold text-primary-600">50+</p>
                <p className="text-gray-700">Support Sessions</p>
              </div>
              <div className="bg-accent-50 p-4 rounded-lg">
                <p className="text-3xl font-bold text-accent-600">15+</p>
                <p className="text-gray-700">Colleges Reached</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold text-gray-900 mb-3">Why Join Us?</h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <Heart className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" />
                <span>Be part of a supportive, non-judgmental community</span>
              </li>
              <li className="flex items-start gap-3">
                <Brain className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" />
                <span>Access resources and knowledge about mental wellness</span>
              </li>
              <li className="flex items-start gap-3">
                <Users className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" />
                <span>Connect with like-minded individuals who care</span>
              </li>
              <li className="flex items-start gap-3">
                <Target className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" />
                <span>Make a real difference in people's lives</span>
              </li>
            </ul>
          </div>
        </div>

        <button onClick={onClose} className="btn-primary w-full mt-8">Close</button>
      </div>
    </div>
  );
};

const TeamMemberDetails = ({ isOpen, onClose, member }) => {
  if (!isOpen || !member) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="card-glass max-w-2xl w-full p-8 my-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-3xl font-bold text-gray-900">{member.name}</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">✕</button>
        </div>
        
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-shrink-0">
            <div className="w-40 h-40 bg-gradient-to-br from-primary-400 to-accent-400 rounded-full flex items-center justify-center">
              <span className="text-7xl">{member.image}</span>
            </div>
          </div>
          
          <div className="flex-1">
            <p className="text-2xl font-bold text-primary-600 mb-4">{member.role}</p>
            
            <div className="space-y-4">
              <div>
                <h4 className="font-bold text-gray-900 mb-2">About</h4>
                <p className="text-gray-700 leading-relaxed">{member.bio}</p>
              </div>
              
              <div>
                <h4 className="font-bold text-gray-900 mb-2">Key Contributions</h4>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  {member.contributions.map((contrib, idx) => (
                    <li key={idx}>{contrib}</li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="font-bold text-gray-900 mb-2">Skills & Expertise</h4>
                <div className="flex flex-wrap gap-2">
                  {member.skills.map((skill, idx) => (
                    <span key={idx} className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-semibold">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="font-bold text-gray-900 mb-2">Vision</h4>
                <p className="text-gray-700 italic">"{member.vision}"</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ContactForm = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { error } = await supabase
        .from("contact_submissions")
        .insert([formData]);

      if (error) throw error;

      alert(`Thank you ${formData.name}! We'll get back to you soon.`);
      setFormData({ name: "", email: "", phone: "", message: "" });
      onClose();
    } catch (err) {
      setError(err.message || "An error occurred. Please try again.");
      console.error("Error submitting form:", err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="card-glass max-w-md w-full p-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-gray-900">Get Involved</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">✕</button>
        </div>
        {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-600" placeholder="Your name" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-600" placeholder="your@email.com" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-600" placeholder="+91 XXXXX XXXXX" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
            <textarea name="message" value={formData.message} onChange={handleChange} required rows="4" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-600" placeholder="Tell us how you want to get involved..."></textarea>
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50">
            {loading ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
};

const VolunteerForm = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    college: "",
    year: "",
    experience: "",
    skills: "",
    motivation: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { error } = await supabase
        .from("volunteer_applications")
        .insert([formData]);

      if (error) throw error;

      alert(`Welcome ${formData.fullName}! Thank you for volunteering with Next Door Nicety. We'll review your application and get back to you soon!`);
      setFormData({ fullName: "", email: "", phone: "", college: "", year: "", experience: "", skills: "", motivation: "" });
      onClose();
    } catch (err) {
      setError(err.message || "An error occurred. Please try again.");
      console.error("Error submitting form:", err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="card-glass max-w-2xl w-full p-8 my-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-gray-900">Join as Volunteer</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">✕</button>
        </div>
        {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
              <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-600" placeholder="Your full name" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-600" placeholder="your@email.com" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Phone *</label>
              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-600" placeholder="+91 XXXXX XXXXX" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">College/Institution *</label>
              <input type="text" name="college" value={formData.college} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-600" placeholder="Your college name" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Year/Grade *</label>
              <select name="year" value={formData.year} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-600">
                <option value="">Select year</option>
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
                <option value="Post Graduate">Post Graduate</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Previous Experience *</label>
              <select name="experience" value={formData.experience} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-600">
                <option value="">Select experience level</option>
                <option value="No experience">No experience</option>
                <option value="1-6 months">1-6 months</option>
                <option value="6-12 months">6-12 months</option>
                <option value="1+ years">1+ years</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Skills/Expertise *</label>
            <input type="text" name="skills" value={formData.skills} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-600" placeholder="e.g., Public speaking, Counseling, Social media, Event management..." />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Why do you want to volunteer with us? *</label>
            <textarea name="motivation" value={formData.motivation} onChange={handleChange} required rows="4" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-600" placeholder="Tell us about your motivation and what you hope to contribute..."></textarea>
          </div>
          <button type="submit" disabled={loading} className="btn-secondary w-full disabled:opacity-50">
            {loading ? "Submitting..." : "Join as Volunteer"}
          </button>
        </form>
      </div>
    </div>
  );
};

const TestimonialForm = ({ isOpen, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({ name: "", position: "", message: "", rating: 5 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: name === "rating" ? parseInt(value) : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { error } = await supabase
        .from("testimonials")
        .insert([formData]);

      if (error) throw error;

      alert(`Thank you ${formData.name}! Your testimonial has been shared. We appreciate your support!`);
      setFormData({ name: "", position: "", message: "", rating: 5 });
      onClose();
      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err.message || "An error occurred. Please try again.");
      console.error("Error submitting testimonial:", err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="card-glass max-w-2xl w-full p-8 my-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-gray-900">Share Your Testimonial</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">✕</button>
        </div>
        {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Name *</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-600" placeholder="Your name" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Position/Role *</label>
            <input type="text" name="position" value={formData.position} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-600" placeholder="e.g., College Student, Volunteer, Community Member..." />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">How has Next Door Nicety changed your life? *</label>
            <textarea name="message" value={formData.message} onChange={handleChange} required rows="5" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-600" placeholder="Share your experience and story..."></textarea>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Star Rating *</label>
            <select name="rating" value={formData.rating} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-600">
              <option value="1">⭐ 1 Star</option>
              <option value="2">⭐⭐ 2 Stars</option>
              <option value="3">⭐⭐⭐ 3 Stars</option>
              <option value="4">⭐⭐⭐⭐ 4 Stars</option>
              <option value="5">⭐⭐⭐⭐⭐ 5 Stars</option>
            </select>
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50">
            {loading ? "Submitting..." : "Share Testimonial"}
          </button>
        </form>
      </div>
    </div>
  );
};

const MissionModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="card-glass max-w-3xl w-full p-8 my-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-3xl font-bold text-gray-900">Our Mission & Vision</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">✕</button>
        </div>
        
        <div className="space-y-8">
          <div className="bg-gradient-to-r from-primary-50 to-accent-50 p-6 rounded-xl">
            <div className="flex items-start gap-4">
              <Target className="w-10 h-10 text-primary-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-2xl font-bold text-gray-900 mb-3">Our Mission</h4>
                <p className="text-lg text-gray-700 leading-relaxed">
                  To create a supportive, discrimination-free society where every individual feels valued, heard, and mentally empowered through meaningful conversations and peer support. We are committed to breaking stigma, fostering empathy, and making mental health resources accessible to all.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-accent-50 to-primary-50 p-6 rounded-xl">
            <div className="flex items-start gap-4">
              <Smile className="w-10 h-10 text-accent-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-2xl font-bold text-gray-900 mb-3">Our Vision</h4>
                <p className="text-lg text-gray-700 leading-relaxed">
                  A world where mental health is prioritized equally with physical health, stigma is completely eliminated, and everyone has access to empathetic peer support, quality resources, and a community that genuinely cares. Where young voices lead the change.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-2xl font-bold text-gray-900 mb-6">Core Values</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border-l-4 border-primary-600 pl-4">
                <h5 className="font-bold text-gray-900 mb-2">🤝 Empathy</h5>
                <p className="text-gray-700">We understand and support others with genuine care and compassion</p>
              </div>
              <div className="border-l-4 border-accent-600 pl-4">
                <h5 className="font-bold text-gray-900 mb-2">🌍 Inclusion</h5>
                <p className="text-gray-700">We welcome everyone regardless of background, identity, or beliefs</p>
              </div>
              <div className="border-l-4 border-primary-600 pl-4">
                <h5 className="font-bold text-gray-900 mb-2">⚡ Action</h5>
                <p className="text-gray-700">We take concrete steps to create meaningful, lasting change</p>
              </div>
              <div className="border-l-4 border-accent-600 pl-4">
                <h5 className="font-bold text-gray-900 mb-2">💪 Authenticity</h5>
                <p className="text-gray-700">We are genuine, honest, and transparent in all our dealings</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-2xl font-bold text-gray-900 mb-4">Our Approach</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              We combine education, peer support, and community action to create holistic mental wellness. Our youth-driven model ensures that young people's voices shape our initiatives.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-accent-600 font-bold">→</span>
                <span className="text-gray-700"><strong>Awareness:</strong> Educate about mental health through workshops and campaigns</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent-600 font-bold">→</span>
                <span className="text-gray-700"><strong>Support:</strong> Provide safe spaces for peer conversations and support</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent-600 font-bold">→</span>
                <span className="text-gray-700"><strong>Action:</strong> Take community-led initiatives to create systemic change</span>
              </li>
            </ul>
          </div>
        </div>

        <button onClick={onClose} className="btn-primary w-full mt-8">Close</button>
      </div>
    </div>
  );
};

const EventCard = ({ icon: Icon, title, date, location, description, registrants }) => (
  <div className="card-glass p-6 hover:scale-105 transform transition-all">
    <div className="flex items-start justify-between mb-4">
      <Icon className="w-12 h-12 text-accent-500" />
      <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-xs font-bold">{registrants} Joined</span>
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-600 mb-4">{description}</p>
    <div className="space-y-2 text-sm text-gray-700">
      <p className="flex items-center gap-2">
        <span className="font-semibold">📅</span> {date}
      </p>
      <p className="flex items-center gap-2">
        <span className="font-semibold">📍</span> {location}
      </p>
    </div>
    <button className="btn-secondary w-full mt-4 py-2">Register Now</button>
  </div>
);

const EventsModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const events = [
    {
      icon: Brain,
      title: "Mental Health 101 Workshop",
      date: "February 15, 2026",
      location: "Delhi University",
      description: "A comprehensive introduction to mental health fundamentals including stress management, anxiety reduction, and emotional wellness strategies.",
      registrants: 85
    },
    {
      icon: MessageCircle,
      title: "Peer Support Circle: Student Edition",
      date: "March 2, 2026",
      location: "Online (Zoom)",
      description: "An open conversation space where students can share experiences, listen to peers, and build a supportive community around academic and personal challenges.",
      registrants: 120
    },
    {
      icon: Heart,
      title: "Breaking Stigma Through Stories",
      date: "March 20, 2026",
      location: "Mumbai Institute of Technology",
      description: "A powerful storytelling event where individuals share personal journeys of mental health challenges and recovery, inspiring and educating audiences.",
      registrants: 200
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="card-glass max-w-4xl w-full p-8 my-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-3xl font-bold text-gray-900">Upcoming Events</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">✕</button>
        </div>
        
        <p className="text-gray-700 mb-8 text-lg">
          Join us for impactful events focused on mental health awareness, peer support, and community building. Every event is designed to educate, inspire, and connect.
        </p>

        <div className="grid md:grid-cols-1 gap-6 mb-8">
          {events.map((event, idx) => (
            <EventCard key={idx} {...event} />
          ))}
        </div>

        <div className="bg-primary-50 border-2 border-primary-200 rounded-xl p-6 mb-6">
          <h4 className="font-bold text-gray-900 mb-2">🎯 Can't find what you're looking for?</h4>
          <p className="text-gray-700 mb-4">Get involved with Next Door Nicety and help organize events in your college or community.</p>
          <button className="btn-primary">Become an Event Organizer</button>
        </div>

        <button onClick={onClose} className="btn-secondary w-full">Close</button>
      </div>
    </div>
  );
};

const NavigationBar = ({ currentPage, setCurrentPage }) => (
  <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-gray-200 shadow-sm">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
      <button onClick={() => setCurrentPage("home")} className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent hover:opacity-80 transition">
        🌱 Next Door Nicety
      </button>
      <div className="hidden md:flex gap-6">
        <button onClick={() => setCurrentPage("about")} className="text-gray-700 hover:text-primary-600 font-medium transition">About</button>
        <button onClick={() => setCurrentPage("mission")} className="text-gray-700 hover:text-primary-600 font-medium transition">Mission</button>
        <button onClick={() => setCurrentPage("events")} className="text-gray-700 hover:text-primary-600 font-medium transition">Events</button>
        <button onClick={() => setCurrentPage("team")} className="text-gray-700 hover:text-primary-600 font-medium transition">Team</button>
        <button onClick={() => setCurrentPage("testimonials")} className="text-gray-700 hover:text-primary-600 font-medium transition">Testimonials</button>
        <button onClick={() => setCurrentPage("contact")} className="text-gray-700 hover:text-primary-600 font-medium transition">Contact</button>
      </div>
    </div>
  </nav>
);

const HomePage = ({ setCurrentPage, setVolunteerFormOpen, setContactFormOpen }) => {
  const [homeTestimonials, setHomeTestimonials] = React.useState([]);
  const [loadingTestimonials, setLoadingTestimonials] = React.useState(true);

  React.useEffect(() => {
    fetchHomeTestimonials();
  }, []);

  const fetchHomeTestimonials = async () => {
    try {
      setLoadingTestimonials(true);
      const { data, error } = await supabase
        .from("testimonials")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(3);

      if (error) throw error;
      setHomeTestimonials(data || []);
    } catch (err) {
      console.error("Error fetching testimonials:", err);
    } finally {
      setLoadingTestimonials(false);
    }
  };

  const defaultTestimonials = [
    {
      name: "Priya Sharma",
      position: "College Student",
      message: "Joining Next Door Nicety completely changed my perspective on mental health. The peer support circles made me realize I'm not alone in my struggles. This community is truly a safe space.",
      rating: 5
    },
    {
      name: "Aditya Verma",
      position: "Volunteer",
      message: "Being part of NDN has been one of the most rewarding experiences of my life. Helping others while growing personally is what it's all about. Highly recommend!",
      rating: 5
    },
    {
      name: "Ananya Kapoor",
      position: "Community Member",
      message: "The workshops organized by Next Door Nicety were eye-opening. I learned so much about emotional wellness and how to support my friends. Thank you for this amazing initiative!",
      rating: 5
    }
  ];

  const displayTestimonials = homeTestimonials.length > 0 ? homeTestimonials : defaultTestimonials;

  return (
  <>
    {/* Hero Section */}
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="section-title mb-6">Building a Kinder Society</h2>
          <p className="section-subtitle">A mental health & social well-being organization dedicated to creating a discrimination-free, empathetic community — one conversation at a time.</p>
          <div className="flex gap-4 flex-wrap">
            <button onClick={() => setVolunteerFormOpen(true)} className="btn-primary">Join Our Community</button>
            <button onClick={() => setCurrentPage("about")} className="btn-secondary">Learn More</button>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-12">
            <StatCard icon={Users} title="Community Members" value="500+" />
            <StatCard icon={Heart} title="Lives Impacted" value="1000+" />
            <StatCard icon={Brain} title="Sessions Held" value="50+" />
          </div>
        </div>
        <div className="relative">
          <div className="bg-gradient-to-br from-primary-400 to-accent-500 rounded-2xl p-1">
            <div className="bg-white rounded-2xl p-12 flex items-center justify-center h-96">
              <div className="text-center">
                <Heart className="w-20 h-20 text-accent-500 mx-auto mb-4 animate-pulse" />
                <p className="text-2xl font-bold text-gray-800">Mental Health Matters</p>
                <p className="text-gray-600 mt-2">Your well-being is our priority</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Stats Section */}
    <section className="bg-gradient-to-r from-primary-600 to-accent-600 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 text-white text-center">
          <div>
            <p className="text-4xl font-bold mb-2">5+</p>
            <p className="text-white/90">Years of Dedication</p>
          </div>
          <div>
            <p className="text-4xl font-bold mb-2">20+</p>
            <p className="text-white/90">Active Volunteers</p>
          </div>
          <div>
            <p className="text-4xl font-bold mb-2">15+</p>
            <p className="text-white/90">Colleges Reached</p>
          </div>
          <div>
            <p className="text-4xl font-bold mb-2">100%</p>
            <p className="text-white/90">Youth-Driven Initiative</p>
          </div>
        </div>
      </div>
    </section>

    {/* Explore Section */}
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <h2 className="section-title text-center mb-4">Explore Our Story</h2>
      <p className="section-subtitle text-center max-w-2xl mx-auto mb-12">
        Learn more about Next Door Nicety, our mission, team, and the incredible stories from our community.
      </p>
      
      <div className="grid md:grid-cols-4 gap-6">
        <button onClick={() => setCurrentPage("about")} className="card-glass p-8 hover:scale-105 transform transition-all cursor-pointer text-center group">
          <div className="text-5xl mb-4">📖</div>
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition">About Us</h3>
          <p className="text-gray-600 text-sm mb-4">Discover our journey, mission, and impact</p>
          <span className="text-primary-600 font-semibold">Learn More →</span>
        </button>

        <button onClick={() => setCurrentPage("mission")} className="card-glass p-8 hover:scale-105 transform transition-all cursor-pointer text-center group">
          <div className="text-5xl mb-4">🎯</div>
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition">Our Mission</h3>
          <p className="text-gray-600 text-sm mb-4">Our vision, values, and approach to change</p>
          <span className="text-primary-600 font-semibold">Explore →</span>
        </button>

        <button onClick={() => setCurrentPage("team")} className="card-glass p-8 hover:scale-105 transform transition-all cursor-pointer text-center group">
          <div className="text-5xl mb-4">👥</div>
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition">Next Door Nicety Family</h3>
          <p className="text-gray-600 text-sm mb-4">Meet the passionate people behind Next Door Nicety</p>
          <span className="text-primary-600 font-semibold">Meet Us →</span>
        </button>

        <button onClick={() => setCurrentPage("testimonials")} className="card-glass p-8 hover:scale-105 transform transition-all cursor-pointer text-center group">
          <div className="text-5xl mb-4">💬</div>
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition">Testimonials</h3>
          <p className="text-gray-600 text-sm mb-4">Stories that inspire and transform lives</p>
          <span className="text-primary-600 font-semibold">Read Stories →</span>
        </button>
      </div>
    </section>

    {/* About Section */}
    <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <h2 className="section-title text-center">Who We Are</h2>
      <p className="section-subtitle text-center max-w-2xl mx-auto">
        Next Door Nicety is a youth-driven mental health organization focused on empathy, inclusion, and emotional safety. We believe in the power of peer support and open conversations.
      </p>
      
      <div className="grid md:grid-cols-3 gap-8 mt-12">
        <FeatureCard 
          icon={Brain}
          title="Mental Health Advocacy"
          description="Raising awareness about mental health, breaking stigma, and promoting emotional wellness across communities."
        />
        <FeatureCard 
          icon={Users}
          title="Peer Support"
          description="Building safe spaces where individuals can share experiences, listen, and grow together with empathy and understanding."
        />
        <FeatureCard 
          icon={Target}
          title="Community Action"
          description="Organizing workshops, campaigns, and events that create lasting positive impact in our society."
        />
      </div>
    </section>

    {/* Mission & Values */}
    <section id="mission" className="bg-slate-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title text-center">Our Mission & Values</h2>
        <div className="card-glass p-12 max-w-2xl mx-auto mt-12">
          <div className="text-center">
            <Target className="w-16 h-16 text-primary-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              To create a supportive, discrimination-free society where every individual feels valued, heard, and mentally empowered through meaningful conversations and peer support.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* What We Do */}
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <h2 className="section-title text-center">What We Do</h2>
      <p className="section-subtitle text-center max-w-2xl mx-auto mb-12">
        Our comprehensive approach to mental health includes awareness, support, and action.
      </p>
      
      <div className="grid md:grid-cols-4 gap-6">
        {[
          { icon: Brain, title: "Mental Health Awareness", desc: "Educational campaigns about mental wellness" },
          { icon: MessageCircle, title: "Peer Support Circles", desc: "Safe spaces for sharing and listening" },
          { icon: Award, title: "Workshops & Training", desc: "Skill-building sessions for emotional intelligence" },
          { icon: Heart, title: "Well-being Events", desc: "Community gatherings promoting mental health" },
        ].map((item, idx) => (
          <FeatureCard key={idx} icon={item.icon} title={item.title} description={item.desc} />
        ))}
      </div>
    </section>
    {/* Testimonials Section */}
    <section className="bg-slate-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title text-center mb-4">What Our Community Says</h2>
        <p className="section-subtitle text-center max-w-2xl mx-auto mb-12">
          Real stories from real people who have been part of the Next Door Nicety journey.
        </p>
        
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {displayTestimonials.map((testimonial, idx) => (
            <div key={idx} className="card-glass p-8">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-primary-400 to-accent-400 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">👤</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-primary-600 font-semibold">{testimonial.position}</p>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed italic">"{testimonial.message}"</p>
              <div className="flex gap-1 mt-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-accent-500">★</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button onClick={() => setCurrentPage("testimonials")} className="text-primary-600 hover:text-primary-700 font-semibold text-lg inline-flex items-center gap-2">
            View All Testimonials →
          </button>
        </div>
      </div>
    </section>

    {/* Call to Action */}
    <section id="contact" className="bg-gradient-to-r from-primary-600 to-accent-600 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h2 className="text-4xl font-bold mb-4">Ready to Make a Difference?</h2>
        <p className="text-xl mb-8 text-white/90">
          Join us in building a kinder, more empathetic society. Every conversation counts.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <button onClick={() => setVolunteerFormOpen(true)} className="px-8 py-4 bg-white text-primary-600 rounded-lg font-bold hover:bg-gray-50 transition shadow-lg">
            Get Involved
          </button>
          <button onClick={() => setContactFormOpen(true)} className="px-8 py-4 border-2 border-white text-white rounded-lg font-bold hover:bg-white/10 transition">
            Contact Us
          </button>
        </div>
      </div>
    </section>

    {/* Footer */}
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold mb-4">Next Door Nicety</h3>
            <p className="text-gray-400">Building a kinder society, one conversation at a time.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><button onClick={() => setCurrentPage("about")} className="hover:text-white transition text-left">About</button></li>
              <li><button onClick={() => setCurrentPage("mission")} className="hover:text-white transition text-left">Our Mission</button></li>
              <li><button onClick={() => setCurrentPage("team")} className="hover:text-white transition text-left">Team</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400">
              <li><button onClick={() => setVolunteerFormOpen(true)} className="hover:text-white transition text-left">Get Involved</button></li>
              <li><button onClick={() => setContactFormOpen(true)} className="hover:text-white transition text-left">Contact</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Follow Us</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="https://www.instagram.com/nextdoornicety?igsh=NTc4MTIwNjQ2YQ==" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Instagram</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2026 Next Door Nicety. All rights reserved. Made with ❤️ for mental wellness.</p>
        </div>
      </div>
    </footer>
  </>
  );
};

const AboutPage = ({ setCurrentPage }) => (
  <div className="bg-gradient-to-br from-slate-50 via-white to-primary-50">
    <NavigationBar currentPage="about" setCurrentPage={setCurrentPage} />
    
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => setCurrentPage("home")} className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold">
          <ArrowLeft className="w-5 h-5" /> Back to Home
        </button>
      </div>

      <h1 className="section-title text-center mb-8">About Next Door Nicety</h1>
      
      <div className="space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Who We Are</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Next Door Nicety is a youth-driven mental health and social well-being organization committed to building a kinder, discrimination-free society. We believe that mental health is as important as physical health, and that everyone deserves access to empathetic support and genuine human connection.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Story</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Founded in 2021 by Vanshika Jyoti Bajaj, Next Door Nicety emerged from a simple yet powerful belief: that peer support can transform lives. What started as a small initiative has grown into a vibrant community of 500+ members across 15+ colleges, with 1000+ lives impacted and 50+ support sessions conducted.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What We Believe</h2>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-accent-500 font-bold mt-1">•</span>
              <span className="text-gray-700"><strong>Mental health matters:</strong> Emotional well-being is fundamental to a fulfilling life</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent-500 font-bold mt-1">•</span>
              <span className="text-gray-700"><strong>Stigma must end:</strong> Open conversations break down barriers and build bridges</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent-500 font-bold mt-1">•</span>
              <span className="text-gray-700"><strong>Empathy is powerful:</strong> Understanding and compassion heal wounds and inspire change</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent-500 font-bold mt-1">•</span>
              <span className="text-gray-700"><strong>Youth leads change:</strong> Young people have the energy, perspective, and passion to transform society</span>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Approach</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            We combine peer support with mental health awareness to create safe spaces where conversations flow freely. Through workshops, campaigns, support circles, and community events, we foster emotional intelligence and resilience. Our youth-led model ensures that the voices of young people guide our work.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Impact by Numbers</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-primary-50 p-6 rounded-xl">
              <p className="text-4xl font-bold text-primary-600 mb-2">500+</p>
              <p className="text-gray-700 font-semibold">Active Community Members</p>
            </div>
            <div className="bg-accent-50 p-6 rounded-xl">
              <p className="text-4xl font-bold text-accent-600 mb-2">1000+</p>
              <p className="text-gray-700 font-semibold">Lives Impacted</p>
            </div>
            <div className="bg-primary-50 p-6 rounded-xl">
              <p className="text-4xl font-bold text-primary-600 mb-2">50+</p>
              <p className="text-gray-700 font-semibold">Support Sessions</p>
            </div>
            <div className="bg-accent-50 p-6 rounded-xl">
              <p className="text-4xl font-bold text-accent-600 mb-2">15+</p>
              <p className="text-gray-700 font-semibold">Colleges Reached</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-primary-100 to-accent-100 p-8 rounded-xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Why Join Us?</h2>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <Heart className="w-6 h-6 text-accent-600 flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">Be part of a supportive, non-judgmental community</span>
            </li>
            <li className="flex items-start gap-3">
              <Brain className="w-6 h-6 text-accent-600 flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">Access resources and knowledge about mental wellness</span>
            </li>
            <li className="flex items-start gap-3">
              <Users className="w-6 h-6 text-accent-600 flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">Connect with like-minded individuals who care</span>
            </li>
            <li className="flex items-start gap-3">
              <Target className="w-6 h-6 text-accent-600 flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">Make a real difference in people's lives</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  </div>
);

const MissionPage = ({ setCurrentPage }) => (
  <div className="bg-gradient-to-br from-slate-50 via-white to-primary-50">
    <NavigationBar currentPage="mission" setCurrentPage={setCurrentPage} />
    
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => setCurrentPage("home")} className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold">
          <ArrowLeft className="w-5 h-5" /> Back to Home
        </button>
      </div>

      <h1 className="section-title text-center mb-12">Our Mission & Vision</h1>
      
      <div className="space-y-8">
        <div className="bg-gradient-to-r from-primary-50 to-accent-50 p-8 rounded-xl border-2 border-primary-200">
          <div className="flex items-start gap-4 mb-4">
            <Target className="w-10 h-10 text-primary-600 flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                To create a supportive, discrimination-free society where every individual feels valued, heard, and mentally empowered through meaningful conversations and peer support. We are committed to breaking stigma, fostering empathy, and making mental health resources accessible to all.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-accent-50 to-primary-50 p-8 rounded-xl border-2 border-accent-200">
          <div className="flex items-start gap-4 mb-4">
            <Smile className="w-10 h-10 text-accent-600 flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Vision</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                A world where mental health is prioritized equally with physical health, stigma is completely eliminated, and everyone has access to empathetic peer support, quality resources, and a community that genuinely cares. Where young voices lead the change.
              </p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Core Values</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card-glass p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">🤝 Empathy</h3>
              <p className="text-gray-700">We understand and support others with genuine care and compassion, creating spaces where everyone feels heard.</p>
            </div>
            <div className="card-glass p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">🌍 Inclusion</h3>
              <p className="text-gray-700">We welcome everyone regardless of background, identity, or beliefs, celebrating diversity in all its forms.</p>
            </div>
            <div className="card-glass p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">⚡ Action</h3>
              <p className="text-gray-700">We take concrete steps to create meaningful, lasting change in our communities and beyond.</p>
            </div>
            <div className="card-glass p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">💪 Authenticity</h3>
              <p className="text-gray-700">We are genuine, honest, and transparent in all our dealings and interactions.</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Approach</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            We combine education, peer support, and community action to create holistic mental wellness. Our youth-driven model ensures that young people's voices shape our initiatives.
          </p>
          <div className="space-y-4">
            <div className="card-glass p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">📚 Awareness</h3>
              <p className="text-gray-700">Educate about mental health through workshops and campaigns</p>
            </div>
            <div className="card-glass p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">🤗 Support</h3>
              <p className="text-gray-700">Provide safe spaces for peer conversations and mutual support</p>
            </div>
            <div className="card-glass p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">🚀 Action</h3>
              <p className="text-gray-700">Take community-led initiatives to create systemic change</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
);

const EventsPage = ({ setCurrentPage }) => (
  <div className="bg-gradient-to-br from-slate-50 via-white to-primary-50">
    <NavigationBar currentPage="events" setCurrentPage={setCurrentPage} />
    
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => setCurrentPage("home")} className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold">
          <ArrowLeft className="w-5 h-5" /> Back to Home
        </button>
      </div>

      <h1 className="section-title text-center mb-4">Upcoming Events</h1>
      <p className="text-center text-lg text-gray-700 max-w-2xl mx-auto mb-12">
        Join us for impactful events focused on mental health awareness, peer support, and community building. Every event is designed to educate, inspire, and connect.
      </p>

      <div className="grid md:grid-cols-1 gap-8 mb-12">
        <div className="card-glass p-8 hover:scale-105 transform transition-all">
          <div className="flex items-start justify-between mb-6">
            <Brain className="w-14 h-14 text-accent-500" />
            <span className="bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-bold">85 Joined</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">Mental Health 101 Workshop</h3>
          <p className="text-gray-700 mb-6 text-lg">A comprehensive introduction to mental health fundamentals including stress management, anxiety reduction, and emotional wellness strategies.</p>
          <div className="space-y-2 text-gray-700 mb-6">
            <p className="flex items-center gap-2 text-lg"><span className="font-semibold">📅</span> February 15, 2026</p>
            <p className="flex items-center gap-2 text-lg"><span className="font-semibold">📍</span> Delhi University</p>
          </div>
          <button className="btn-secondary w-full py-3">Register Now</button>
        </div>

        <div className="card-glass p-8 hover:scale-105 transform transition-all">
          <div className="flex items-start justify-between mb-6">
            <MessageCircle className="w-14 h-14 text-accent-500" />
            <span className="bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-bold">120 Joined</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">Peer Support Circle: Student Edition</h3>
          <p className="text-gray-700 mb-6 text-lg">An open conversation space where students can share experiences, listen to peers, and build a supportive community around academic and personal challenges.</p>
          <div className="space-y-2 text-gray-700 mb-6">
            <p className="flex items-center gap-2 text-lg"><span className="font-semibold">📅</span> March 2, 2026</p>
            <p className="flex items-center gap-2 text-lg"><span className="font-semibold">📍</span> Online (Zoom)</p>
          </div>
          <button className="btn-secondary w-full py-3">Register Now</button>
        </div>

        <div className="card-glass p-8 hover:scale-105 transform transition-all">
          <div className="flex items-start justify-between mb-6">
            <Heart className="w-14 h-14 text-accent-500" />
            <span className="bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-bold">200 Joined</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">Breaking Stigma Through Stories</h3>
          <p className="text-gray-700 mb-6 text-lg">A powerful storytelling event where individuals share personal journeys of mental health challenges and recovery, inspiring and educating audiences.</p>
          <div className="space-y-2 text-gray-700 mb-6">
            <p className="flex items-center gap-2 text-lg"><span className="font-semibold">📅</span> March 20, 2026</p>
            <p className="flex items-center gap-2 text-lg"><span className="font-semibold">📍</span> Mumbai Institute of Technology</p>
          </div>
          <button className="btn-secondary w-full py-3">Register Now</button>
        </div>
      </div>

      <div className="bg-gradient-to-r from-primary-100 to-accent-100 p-8 rounded-xl border-2 border-primary-300">
        <h2 className="text-2xl font-bold text-gray-900 mb-3">🎯 Can't find what you're looking for?</h2>
        <p className="text-gray-700 text-lg mb-6">Get involved with Next Door Nicety and help organize events in your college or community.</p>
        <button className="btn-primary">Become an Event Organizer</button>
      </div>
    </section>
  </div>
);

const TeamPage = ({ setCurrentPage, teamMembers, setSelectedMember }) => (
  <div className="bg-gradient-to-br from-slate-50 via-white to-primary-50">
    <NavigationBar currentPage="team" setCurrentPage={setCurrentPage} />
    
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => setCurrentPage("home")} className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold">
          <ArrowLeft className="w-5 h-5" /> Back to Home
        </button>
      </div>

      <h1 className="section-title text-center mb-12">Next Door Nicety Family</h1>
      <p className="text-center text-lg text-gray-700 max-w-2xl mx-auto mb-12">
        Driven by passionate individuals committed to creating positive change. Click on any member to learn more!
      </p>
      
      <div className="grid md:grid-cols-2 gap-8">
        {teamMembers.map((member) => (
          <TeamMember 
            key={member.name}
            name={member.name} 
            role={member.role} 
            image={member.image}
            onClick={() => setSelectedMember(member)}
          />
        ))}
      </div>
    </section>
  </div>
);

const ContactPage = ({ setCurrentPage, setContactFormOpen }) => (
  <div className="bg-gradient-to-br from-slate-50 via-white to-primary-50">
    <NavigationBar currentPage="contact" setCurrentPage={setCurrentPage} />
    
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => setCurrentPage("home")} className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold">
          <ArrowLeft className="w-5 h-5" /> Back to Home
        </button>
      </div>

      <h1 className="section-title text-center mb-12">Get In Touch</h1>
      
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="card-glass p-8">
          <div className="flex items-start gap-4 mb-4">
            <MessageCircle className="w-8 h-8 text-primary-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Send us a Message</h3>
              <p className="text-gray-700 mb-4">Have questions or want to connect? Fill out the form and we'll get back to you shortly.</p>
              <button onClick={() => setContactFormOpen(true)} className="text-primary-600 hover:text-primary-700 font-semibold">Connect with us →</button>
            </div>
          </div>
        </div>

        <div className="card-glass p-8">
          <div className="flex items-start gap-4 mb-4">
            <Heart className="w-8 h-8 text-accent-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Follow Us</h3>
              <p className="text-gray-700 mb-4">Connect with us on social media to stay updated with our latest initiatives.</p>
              <a href="https://www.instagram.com/nextdoornicety?igsh=NTc4MTIwNjQ2YQ==" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:text-primary-700 font-semibold">Visit Instagram →</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
);

const TestimonialsPage = ({ setCurrentPage, setTestimonialFormOpen }) => {
  const [testimonials, setTestimonials] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("testimonials")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setTestimonials(data || []);
    } catch (err) {
      console.error("Error fetching testimonials:", err);
    } finally {
      setLoading(false);
    }
  };

  const defaultTestimonials = [
    {
      name: "Priya Sharma",
      position: "College Student",
      message: "Joining Next Door Nicety completely changed my perspective on mental health. The peer support circles made me realize I'm not alone in my struggles. This community is truly a safe space.",
      rating: 5
    },
    {
      name: "Aditya Verma",
      position: "Volunteer",
      message: "Being part of NDN has been one of the most rewarding experiences of my life. Helping others while growing personally is what it's all about. Highly recommend!",
      rating: 5
    },
    {
      name: "Ananya Kapoor",
      position: "Community Member",
      message: "The workshops organized by Next Door Nicety were eye-opening. I learned so much about emotional wellness and how to support my friends. Thank you for this amazing initiative!",
      rating: 5
    },
    {
      name: "Rohan Patel",
      position: "College Student",
      message: "The stigma around mental health in our society is real, but Next Door Nicety is doing incredible work to break it down. The events and sessions are both informative and inspiring.",
      rating: 5
    },
    {
      name: "Neha Singh",
      position: "Volunteer",
      message: "This organization gave me a platform to make a real difference. The support from the leadership and community is unmatched. I'm proud to be part of the Next Door Nicety family!",
      rating: 5
    },
    {
      name: "Vikram Desai",
      position: "College Student",
      message: "The peer support circle sessions genuinely helped me through a tough time. Having people who understand and care made all the difference. Next Door Nicety is doing incredible work.",
      rating: 5
    }
  ];

  const displayTestimonials = testimonials.length > 0 ? testimonials : defaultTestimonials;

  return (
    <div className="bg-gradient-to-br from-slate-50 via-white to-primary-50">
      <NavigationBar currentPage="testimonials" setCurrentPage={setCurrentPage} />
      
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => setCurrentPage("home")} className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold">
            <ArrowLeft className="w-5 h-5" /> Back to Home
          </button>
        </div>

        <h1 className="section-title text-center mb-4">What Our Community Says</h1>
        <p className="text-center text-lg text-gray-700 max-w-2xl mx-auto mb-12">
          Real stories from real people who have been part of the Next Door Nicety journey. These testimonials inspire us to keep doing what we do best.
        </p>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading testimonials...</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {displayTestimonials.map((testimonial, idx) => (
              <div key={idx} className="card-glass p-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary-400 to-accent-400 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">👤</span>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-primary-600 font-semibold">{testimonial.position}</p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed italic">"{testimonial.message}"</p>
                <div className="flex gap-1 mt-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-accent-500">★</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-16 text-center bg-gradient-to-r from-primary-100 to-accent-100 p-8 rounded-xl border-2 border-primary-300">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Story Matters</h2>
          <p className="text-gray-700 text-lg mb-6">Want to share your experience with Next Door Nicety? We'd love to hear from you!</p>
          <button onClick={() => {
            setTestimonialFormOpen(true);
            setTimeout(() => fetchTestimonials(), 2000);
          }} className="btn-primary">Share Your Testimonial</button>
        </div>
      </section>
    </div>
  );
};

const ChatbotWidget = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! 👋 I'm Next Door Nicety Assistant. Ask me anything about Next Door Nicety, mental health, volunteering, or how we can help you!", sender: "bot" }
  ]);
  const [input, setInput] = useState("");

  const knowledgeBase = {
    // About Next Door Nicety
    about: {
      keywords: ["about", "who", "next door nicety", "organization"],
      response: "Next Door Nicety is a youth-driven mental health and social well-being organization founded in 2021. We're dedicated to building a kinder, discrimination-free society through peer support, mental health awareness, and community action. We've impacted 1000+ lives across 15+ colleges! 🌟"
    },
    mission: {
      keywords: ["mission", "vision", "goal", "purpose"],
      response: "Our mission is to create a supportive society where every individual feels valued, heard, and mentally empowered through meaningful conversations and peer support. We believe mental health is as important as physical health! 💪"
    },
    volunteer: {
      keywords: ["volunteer", "join", "volunteer with", "become volunteer", "help us", "get involved"],
      response: "We'd love to have you join us! You can volunteer by clicking 'Join as Volunteer' on our home page. We're looking for passionate people interested in mental health advocacy, peer support, event organization, and community building. No experience needed! 🙌"
    },
    benefits: {
      keywords: ["benefit", "why join", "advantage", "perks"],
      response: "Volunteering with Next Door Nicety gives you:\n• Meaningful impact on real lives\n• Personal growth and skill development\n• Supportive community of like-minded individuals\n• Experience in mental health advocacy\n• Network with passionate youth leaders\nIt's incredibly rewarding! ✨"
    },
    mentalhealth: {
      keywords: ["mental health", "depression", "anxiety", "stress", "wellness", "emotional"],
      response: "Mental health is crucial! It includes emotional, psychological, and social well-being. If you're struggling:\n• Reach out to someone you trust\n• Join our peer support circles\n• Attend our mental health workshops\n• Contact professional counselors\nRemember: You're not alone! 💚"
    },
    peerSupport: {
      keywords: ["peer support", "support circle", "support session", "counseling"],
      response: "Our peer support circles are safe spaces where people share experiences and support each other. These are:\n• Non-judgmental environments\n• Led by trained volunteers\n• Free to join\n• Inclusive and welcoming\nCheck our Events page to join the next session! 🤝"
    },
    events: {
      keywords: ["event", "workshop", "session", "meeting", "upcoming"],
      response: "We organize regular:\n• Mental health awareness workshops\n• Peer support circle sessions\n• Community campaigns\n• College outreach programs\nVisit our 'Events' page to see what's coming up! 📅"
    },
    contact: {
      keywords: ["contact", "reach", "email", "phone", "connect"],
      response: "You can reach us through:\n• Contact form on our website\n• Email through our contact page\n• Visit our social media\n• Join us in person at events\nWe're here to help! 📧"
    },
    team: {
      keywords: ["team", "founder", "leader", "staff", "who's"],
      response: "Next Door Nicety is led by passionate youth leaders including our founder Vanshika Jyoti Bajaj and President Tanishq Chauhan. Our team consists of dedicated volunteers and staff committed to mental health advocacy. Check our 'Team' page to meet everyone! 👥"
    },
    stigma: {
      keywords: ["stigma", "discrimination", "shame", "taboo"],
      response: "Breaking stigma around mental health is core to our mission! We believe:\n• Mental health conversations should be open\n• Seeking help is a sign of strength\n• Everyone deserves compassion\n• Awareness creates change\nJoin us in normalizing mental health talk! 🗣️"
    },
    testimonials: {
      keywords: ["testimonial", "story", "experience", "feedback", "review"],
      response: "We have amazing stories from our community members! Check our 'Testimonials' page to read inspiring stories of how Next Door Nicety has changed lives. You can also share your own story - we'd love to hear it! ✨"
    },
    activities: {
      keywords: ["activity", "do", "activities", "program"],
      response: "We run various programs:\n• Support circles for emotional wellness\n• Mental health awareness campaigns\n• College workshops and seminars\n• Community events and meetups\n• Social media awareness content\nSomething for everyone! 🎯"
    },
    impact: {
      keywords: ["impact", "reach", "help", "lives", "change"],
      response: "Our impact:\n📊 500+ active community members\n❤️ 1000+ lives impacted\n💬 50+ support sessions held\n🎓 15+ colleges reached\nAnd we're growing every day! 🚀"
    }
  };

  const generateBotResponse = (userInput) => {
    const lowerInput = userInput.toLowerCase();
    
    // Check against knowledge base
    for (const key in knowledgeBase) {
      const item = knowledgeBase[key];
      if (item.keywords.some(keyword => lowerInput.includes(keyword))) {
        return item.response;
      }
    }
    
    // Default helpful response
    return "That's a great question! I'm here to help with information about Next Door Nicety, mental health, volunteering, and community support. Feel free to ask about:\n• What we do\n• How to volunteer\n• Mental health resources\n• Events and activities\n• Or anything else! 😊";
  };

  const handleSendMessage = () => {
    if (input.trim() === "") return;

    const userMessage = { id: Date.now(), text: input, sender: "user" };
    setMessages([...messages, userMessage]);

    // Generate intelligent bot response
    setTimeout(() => {
      const botResponse = generateBotResponse(input);
      const botMsg = { id: Date.now() + 1, text: botResponse, sender: "bot" };
      setMessages(prev => [...prev, botMsg]);
    }, 500);

    setInput("");
  };

  return (
    <>
      {/* Chatbot Floating Button */}
      <button
        onClick={() => setIsChatOpen(!isChatOpen)}
        className="fixed bottom-8 right-8 bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-700 hover:to-accent-700 text-white rounded-full p-4 shadow-lg z-40 hover:scale-110 transition-transform"
        title="Chat with our AI Assistant"
      >
        {isChatOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageSquare className="w-6 h-6" />
        )}
      </button>

      {/* Chatbot Window */}
      {isChatOpen && (
        <div className="fixed bottom-24 right-8 w-96 bg-white rounded-xl shadow-2xl z-40 flex flex-col max-h-96">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary-600 to-accent-600 text-white p-4 rounded-t-xl">
            <h3 className="font-bold text-lg">Next Door Nicety Assistant</h3>
            <p className="text-sm text-white/90">Ask me anything! 🤖</p>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg text-sm whitespace-pre-wrap ${
                    msg.sender === "user"
                      ? "bg-primary-600 text-white rounded-br-none"
                      : "bg-gray-200 text-gray-900 rounded-bl-none"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="border-t p-3 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              placeholder="Ask anything..."
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-600 text-sm"
            />
            <button
              onClick={handleSendMessage}
              className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg transition"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
};

const WhatsAppButton = () => {
  const phoneNumber = "919711344559"; // Without + for WhatsApp API
  const message = "Hi NDN Team! I'd like to know more about your organization and how I can get involved.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-24 right-8 bg-gradient-to-r from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 text-white rounded-full p-4 shadow-lg z-40 hover:scale-110 transition-transform"
      title="Chat with us on WhatsApp"
    >
      <svg
        className="w-6 h-6"
        fill="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 2C6.48 2 2 6.48 2 12c0 1.54.36 3.01 1 4.36L2.5 22l5.89-1.42C11.06 21.75 11.5 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.41 0-2.73-.36-3.88-.99l-.28-.15-2.89.69.7-2.57-.18-.28C4.5 14.74 4 13.45 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8zm4.3-12.3c-.3-.3-.78-.3-1.08 0l-1.54 1.54c-.3.3-.3.78 0 1.08l1.05 1.05c.3.3.3.78 0 1.08l-2.59 2.59c-.3.3-.78.3-1.08 0l-1.05-1.05c-.3-.3-.78-.3-1.08 0l-1.54 1.54c-.3.3-.3.78 0 1.08l1.05 1.05c.3.3.3.78 0 1.08l-2.59 2.59c-.3.3-.78.3-1.08 0l-1.05-1.05c-.3-.3-.78-.3-1.08 0L4.64 18.36c-.65.65-.65 1.71 0 2.36l1.54 1.54c.65.65 1.71.65 2.36 0l1.05-1.05c.3-.3.78-.3 1.08 0l2.59 2.59c.65.65 1.71.65 2.36 0l1.05-1.05c.3-.3.78-.3 1.08 0l1.54 1.54c.65.65 1.71.65 2.36 0l1.05-1.05c.3-.3.78-.3 1.08 0z"/>
      </svg>
    </a>
  );
};

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [contactFormOpen, setContactFormOpen] = useState(false);
  const [volunteerFormOpen, setVolunteerFormOpen] = useState(false);
  const [testimonialFormOpen, setTestimonialFormOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);

  const teamMembers = [
    {
      name: "Vanshika Jyoti Bajaj",
      role: "Founder",
      image: "✨",
      bio: "A passionate mental health advocate and social entrepreneur who founded Next Door Nicety with a vision to revolutionize how we approach mental wellness. Vanshika brings years of experience in community building and youth empowerment.",
      contributions: [
        "Founded Next Door Nicety in 2021",
        "Developed core peer support framework",
        "Built partnerships with 15+ colleges",
        "Led mental health awareness campaigns"
      ],
      skills: ["Leadership", "Mental Health Advocacy", "Community Building", "Strategic Planning", "Public Speaking"],
      vision: "Creating a world where mental health is normalized and every individual has access to empathetic peer support."
    },
    {
      name: "Tanishq Chauhan",
      role: "President",
      image: "🚀",
      bio: "A dynamic leader with exceptional organizational skills, Tanishq drives the organization's growth and impact. With his strategic vision and dedication to the cause, he ensures that Next Door Nicety reaches more lives and creates meaningful change.",
      contributions: [
        "Scaled organization to 500+ community members",
        "Led 50+ peer support sessions",
        "Organized major mental health campaigns",
        "Mentored 20+ volunteers"
      ],
      skills: ["Strategic Management", "Team Leadership", "Event Organization", "Fundraising", "Communication"],
      vision: "Building a youth-led movement that transforms stigma into support and isolation into community."
    }
  ];

  return (
    <div className="bg-gradient-to-br from-slate-50 via-white to-primary-50 min-h-screen">
      {currentPage === "home" && (
        <>
          <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-gray-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
              <button onClick={() => setCurrentPage("home")} className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent hover:opacity-80 transition">
                🌱 Next Door Nicety
              </button>
              <div className="hidden md:flex gap-6">
                <button onClick={() => setCurrentPage("about")} className="text-gray-700 hover:text-primary-600 font-medium transition">About</button>
                <button onClick={() => setCurrentPage("mission")} className="text-gray-700 hover:text-primary-600 font-medium transition">Mission</button>
                <button onClick={() => setCurrentPage("events")} className="text-gray-700 hover:text-primary-600 font-medium transition">Events</button>
                <button onClick={() => setCurrentPage("team")} className="text-gray-700 hover:text-primary-600 font-medium transition">Team</button>
                <button onClick={() => setCurrentPage("contact")} className="text-gray-700 hover:text-primary-600 font-medium transition">Contact</button>
              </div>
            </div>
          </nav>
          <HomePage setCurrentPage={setCurrentPage} setVolunteerFormOpen={setVolunteerFormOpen} setContactFormOpen={setContactFormOpen} />
        </>
      )}
      {currentPage === "about" && <AboutPage setCurrentPage={setCurrentPage} />}
      {currentPage === "mission" && <MissionPage setCurrentPage={setCurrentPage} />}
      {currentPage === "events" && <EventsPage setCurrentPage={setCurrentPage} />}
      {currentPage === "team" && <TeamPage setCurrentPage={setCurrentPage} teamMembers={teamMembers} setSelectedMember={setSelectedMember} />}
      {currentPage === "contact" && <ContactPage setCurrentPage={setCurrentPage} setContactFormOpen={setContactFormOpen} />}
      {currentPage === "testimonials" && <TestimonialsPage setCurrentPage={setCurrentPage} setTestimonialFormOpen={setTestimonialFormOpen} />}

      <ContactForm isOpen={contactFormOpen} onClose={() => setContactFormOpen(false)} />
      <VolunteerForm isOpen={volunteerFormOpen} onClose={() => setVolunteerFormOpen(false)} />
      <TestimonialForm isOpen={testimonialFormOpen} onClose={() => setTestimonialFormOpen(false)} onSuccess={() => {}} />
      <TeamMemberDetails isOpen={selectedMember !== null} onClose={() => setSelectedMember(null)} member={selectedMember} />
      <ChatbotWidget />
      <WhatsAppButton />
    </div>
  );
}
