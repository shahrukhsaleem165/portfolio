import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/admin/login');
    } else {
      fetchMessages(token);
    }
  }, [navigate]);

  const fetchMessages = async (token) => {
    try {
      const res = await axios.get('http://localhost:5000/api/contact', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessages(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="w-full min-h-screen bg-body p-10 text-textLight">
      <h1 className="text-4xl font-bold text-white mb-10">Admin Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-gradient-to-r from-[#1e2024] to-[#23272b] p-6 rounded-lg shadow-shadowOne">
          <h3 className="text-xl font-bold text-primary">Total Messages</h3>
          <p className="text-4xl text-white mt-4">{messages.length}</p>
        </div>
        {/* Add more stats here */}
      </div>

      <h2 className="text-2xl font-bold text-white mb-6">Recent Messages</h2>
      <div className="flex flex-col gap-4">
        {messages.map((msg) => (
          <div key={msg._id} className="bg-gradient-to-r from-[#1e2024] to-[#23272b] p-6 rounded-lg shadow-shadowOne">
            <h4 className="text-lg font-bold text-white">{msg.name}</h4>
            <p className="text-sm text-gray-400">{msg.email}</p>
            <p className="mt-2">{msg.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
