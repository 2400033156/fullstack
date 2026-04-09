import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Internship, Application, Task, TaskSubmission } from '../types';

interface AppContextType {
  internships: Internship[];
  applications: Application[];
  tasks: Task[];
  selectedInternship: Internship | null;
  setSelectedInternship: (internship: Internship | null) => void;
  applyToInternship: (internshipId: string, coverLetter: string) => void;
  submitTask: (taskId: string, submission: TaskSubmission) => void;
  updateTaskStatus: (taskId: string, status: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [selectedInternship, setSelectedInternship] = useState<Internship | null>(null);

  // Mock data
  const mockInternships: Internship[] = [
    {
      id: '1',
      company_id: '1',
      title: 'Frontend Developer Intern',
      description: 'Work on React applications, build responsive UIs, and collaborate with design teams to create amazing user experiences. You will be working with modern technologies including React, TypeScript, and Tailwind CSS.',
      skills: ['React', 'TypeScript', 'Tailwind CSS', 'JavaScript'],
      stipend: 1500,
      duration_weeks: 12,
      start_date: '2025-02-01',
      end_date: '2025-04-25',
      application_deadline: '2025-01-25',
      status: 'active',
      company: {
        id: '1',
        user_id: '1',
        name: 'TechCorp Solutions',
        description: 'Leading technology company specializing in web development',
        website: 'https://techcorp.com',
        created_at: '2024-01-01',
      },
    },
    {
      id: '2',
      company_id: '2',
      title: 'Backend Developer Intern',
      description: 'Build scalable APIs, work with databases, and implement secure authentication systems using modern technologies. Experience with Node.js, Python, and cloud services preferred.',
      skills: ['Node.js', 'Python', 'PostgreSQL', 'Docker'],
      stipend: 1800,
      duration_weeks: 16,
      start_date: '2025-02-15',
      end_date: '2025-06-15',
      application_deadline: '2025-02-01',
      status: 'active',
      company: {
        id: '2',
        user_id: '2',
        name: 'DataFlow Inc',
        description: 'Data-driven solutions company',
        website: 'https://dataflow.com',
        created_at: '2024-01-01',
      },
    },
    {
      id: '3',
      company_id: '3',
      title: 'UI/UX Design Intern',
      description: 'Create beautiful user interfaces, conduct user research, and prototype innovative design solutions. Work with design systems and collaborate with development teams.',
      skills: ['Figma', 'Adobe Creative Suite', 'Prototyping', 'User Research'],
      stipend: 1200,
      duration_weeks: 10,
      start_date: '2025-03-01',
      end_date: '2025-05-10',
      application_deadline: '2025-02-15',
      status: 'active',
      company: {
        id: '3',
        user_id: '3',
        name: 'Creative Studios',
        description: 'Design and creativity agency',
        website: 'https://creativestudios.com',
        created_at: '2024-01-01',
      },
    },
  ];

  const mockApplications: Application[] = [
    {
      id: '1',
      internship_id: '1',
      student_id: '1',
      cover_letter: 'I am very interested in this position...',
      status: 'applied',
      applied_at: '2025-01-10T10:00:00Z',
      internship: mockInternships[0],
    },
    {
      id: '2',
      internship_id: '2',
      student_id: '1',
      cover_letter: 'I have experience with backend development...',
      status: 'shortlisted',
      applied_at: '2025-01-12T14:30:00Z',
      internship: mockInternships[1],
    },
  ];

  const mockTasks: Task[] = [
    {
      id: '1',
      internship_id: '1',
      mentor_id: '1',
      student_id: '1',
      title: 'Build React Component Library',
      description: 'Create reusable React components with TypeScript and Storybook documentation.',
      due_date: '2025-01-25',
      status: 'in_progress',
      weight: 20,
      created_at: '2025-01-15',
    },
    {
      id: '2',
      internship_id: '1',
      mentor_id: '1',
      student_id: '1',
      title: 'API Integration',
      description: 'Integrate REST APIs with proper error handling and loading states.',
      due_date: '2025-01-30',
      status: 'todo',
      weight: 15,
      created_at: '2025-01-15',
    },
  ];

  const applyToInternship = (internshipId: string, coverLetter: string) => {
    // Mock application logic
    console.log(`Applied to internship ${internshipId} with cover letter: ${coverLetter}`);
  };

  const submitTask = (taskId: string, submission: TaskSubmission) => {
    // Mock task submission logic
    console.log(`Submitted task ${taskId}:`, submission);
  };

  const updateTaskStatus = (taskId: string, status: string) => {
    // Mock task status update logic
    console.log(`Updated task ${taskId} status to ${status}`);
  };

  const value = {
    internships: mockInternships,
    applications: mockApplications,
    tasks: mockTasks,
    selectedInternship,
    setSelectedInternship,
    applyToInternship,
    submitTask,
    updateTaskStatus,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};