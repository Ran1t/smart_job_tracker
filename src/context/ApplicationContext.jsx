import React, { createContext, useContext, useState, useEffect } from 'react';

const ApplicationContext = createContext();

export const ApplicationProvider = ({ children }) => {
  const [applications, setApplications] = useState(() => {
    const saved = localStorage.getItem('smart_tracker_apps');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('smart_tracker_apps', JSON.stringify(applications));
  }, [applications]);
 
  const addApplication = (app) => {
    const newApp = { 
      ...app, 
      id: Date.now().toString(), 
      bookmarked: false,
      salary: Number(app.salary) || 0,
      appliedDate: app.appliedDate || new Date().toISOString().split('T')[0]
    };
    setApplications([newApp, ...applications]);
  };

  const updateApplication = (id, updatedFields) => {
    setApplications(prev => prev.map(app => app.id === id ? { ...app, ...updatedFields } : app));
  };

  const deleteApplication = (id) => {
    setApplications(prev => prev.filter(app => app.id !== id));
  };

  const toggleBookmark = (id) => {
    setApplications(prev => prev.map(app => 
      app.id === id ? { ...app, bookmarked: !app.bookmarked } : app
    ));
  };

  return (
    <ApplicationContext.Provider value={{ applications, addApplication, updateApplication, deleteApplication, toggleBookmark }}>
      {children}
    </ApplicationContext.Provider>
  );
};

export const useApplications = () => useContext(ApplicationContext);