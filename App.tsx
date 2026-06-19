
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Student, Payment, Product, Post, Instructor, Subscription, AdminTask } from './types.ts';
import { Icons, Logo } from './constants.tsx';
import Dashboard from './views/Dashboard.tsx';
import StudentList from './views/StudentList.tsx';
import StudentForm from './views/StudentForm.tsx';
import StudentProfile from './views/StudentProfile.tsx';
import Store from './views/Store.tsx';
import Payments from './views/Payments.tsx';
import Community from './views/Community.tsx';
import Login from './views/Login.tsx';
import InstructorList from './views/InstructorList.tsx';
import InstructorForm from './views/InstructorForm.tsx';
import TaskList from './views/TaskList.tsx';
import AiAssistant from './views/AiAssistant.tsx';
import Help from './views/Help.tsx';

const INITIAL_SUBSCRIPTION: Subscription = {
  plan: 'Dojo Hub Premium',
  startDate: new Date().toISOString(),
  studentLimit: 500,
  price: 0
};

const App: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  const [tasks, setTasks] = useState<AdminTask[]>([]);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [academyLogo, setAcademyLogo] = useState<string | null>(null);
  const [subscription, setSubscription] = useState<Subscription>(INITIAL_SUBSCRIPTION);
  const [premiumStaffPrice, setPremiumStaffPrice] = useState(30.00);
  const [adminPixKey, setAdminPixKey] = useState('79999055301');
  const [adminPhone, setAdminPhone] = useState('5579999055301');
  const [dojoId, setDojoId] = useState<string>('');
  const [benId, setBenId] = useState<string>('');
  const [payments, setPayments] = useState<Payment[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('gestao_bjj_elite_v3');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setStudents(parsed.students || []);
        setInstructors(parsed.instructors || []);
        setTasks(parsed.tasks || []);
        setPayments(parsed.payments || []);
        setPosts(parsed.posts || []);
        setAcademyLogo(parsed.academyLogo || null);
        setSubscription(parsed.subscription || INITIAL_SUBSCRIPTION);
        setDojoId(parsed.dojoId || '');
        setBenId(parsed.benId || '');
        if (parsed.adminPhone) setAdminPhone(parsed.adminPhone);
        if (parsed.products) setProducts(parsed.products);
      } catch (e) {
        console.error("Erro ao restaurar dados", e);
      }
    }
  }, []);

  useEffect(() => {
    const dataToSave = { 
      students, instructors, tasks, payments, posts, academyLogo, 
      subscription, products, premiumStaffPrice, adminPixKey, adminPhone, dojoId, benId
    };
    localStorage.setItem('gestao_bjj_elite_v3', JSON.stringify(dataToSave));
  }, [students, instructors, tasks, payments, posts, academyLogo, subscription, products, premiumStaffPrice, adminPixKey, adminPhone, dojoId, benId]);

  const addStudent = (s: Student) => setStudents(prev => [...prev, s]);
  const updateStudent = (id: string, updated: Partial<Student>) => 
    setStudents(prev => prev.map(s => s.id === id ? { ...s, ...updated } : s));
  const deleteStudent = (id: string) => {
    setStudents(prev => prev.filter(s => s.id !== id));
    setPayments(prev => prev.filter(p => p.payerId !== id));
  };

  const addInstructor = (instructor: Instructor) => setInstructors(prev => [...prev, instructor]);
  const updateInstructor = (id: string, updated: Partial<Instructor>) => 
    setInstructors(prev => prev.map(i => i.id === id ? { ...i, ...updated } : i));
  const deleteInstructor = (id: string) => {
    setInstructors(prev => prev.filter(i => i.id !== id));
    setPayments(prev => prev.filter(p => p.payerId !== id));
  };

  const addPayment = (p: Payment) => setPayments(prev => [...prev, p]);
  const updatePayment = (id: string, updated: Partial<Payment>) => 
    setPayments(prev => prev.map(p => p.id === id ? { ...p, ...updated } : p));
  const deletePayment = (id: string) => setPayments(prev => prev.filter(p => p.id !== id));

  const addProduct = (p: Product) => setProducts(prev => [...prev, p]);
  const updateProduct = (id: string, updated: Partial<Product>) => 
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updated } : p));
  const deleteProduct = (id: string) => setProducts(prev => prev.filter(p => p.id !== id));

  const addPost = (p: Post) => setPosts(prev => [p, ...prev]);
  const addTask = (task: AdminTask) => setTasks(prev => [...prev, task]);
  const updateTask = (id: string, updated: Partial<AdminTask>) => 
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updated } : t));
  const deleteTask = (id: string) => setTasks(prev => prev.filter(t => t.id !== id));

  const handleLogout = () => {
    setCurrentUser(null);
  };

  if (!currentUser) return <Login onLogin={setCurrentUser} instructors={instructors} students={students} academyLogo={academyLogo} />;

  return (
    <Router>
      <div className="flex flex-col md:flex-row min-h-screen bg-[#020617] relative">
        <button 
          onClick={handleLogout}
          className="fixed top-6 right-6 md:top-10 md:right-10 z-[150] group flex items-center gap-3"
        >
          <div className="flex flex-col items-end opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            <span className="text-[10px] font-black text-white uppercase tracking-[0.2em] italic bg-slate-900/80 px-3 py-1 rounded-lg border border-white/10 backdrop-blur-md">Sair do Dojo</span>
          </div>
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-slate-900 border border-white/10 flex items-center justify-center text-red-500 shadow-[0_0_20px_rgba(0,0,0,0.5)] group-hover:border-red-500/50 group-hover:shadow-[0_0_25px_rgba(239,68,68,0.2)] transition-all active:scale-90 overflow-hidden relative">
             <div className="absolute inset-0 bg-red-500/0 group-hover:bg-red-500/5 transition-colors"></div>
             <Icons.Logout />
          </div>
        </button>

        {currentUser.role !== 'Aluno' && (
          <Link 
            to="/assistant" 
            className="fixed bottom-8 right-8 z-[100] w-14 h-14 md:w-16 md:h-16 bg-amber-500 rounded-2xl flex items-center justify-center text-slate-950 shadow-[0_0_30px_rgba(245,158,11,0.4)] hover:scale-110 active:scale-95 transition-all group"
          >
            <div className="absolute -top-12 right-0 bg-slate-900 border border-amber-500/20 px-4 py-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
               <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest">Sensei Ben</span>
            </div>
            <Icons.Brain />
          </Link>
        )}

        <aside className="w-72 bg-[#020617] text-slate-400 min-h-screen hidden md:flex flex-col border-r border-amber-500/10 z-20 sticky top-0 h-screen">
          <div className="p-10 flex flex-col items-center">
            <Link to="/" className="flex flex-col items-center gap-5 mb-12">
              <Logo className="w-24 h-24" customSrc={academyLogo} />
              <h1 className="text-2xl font-black text-white uppercase italic bjj-header-font text-center leading-none">
                DOJO <span className="text-amber-500">HUB</span>
              </h1>
            </Link>
            <div className={`w-full p-4 rounded-2xl border flex items-center gap-3 mb-8 transition-all ${dojoId ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-slate-900 border-white/5'}`}>
               <div className={`w-2 h-2 rounded-full ${dojoId ? 'bg-emerald-500 animate-pulse' : 'bg-slate-700'}`}></div>
               <div className="flex flex-col">
                  <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Cloud Sync</span>
                  <span className={`text-[9px] font-black uppercase italic ${dojoId ? 'text-emerald-500' : 'text-slate-700'}`}>
                    {dojoId ? 'Brasil On-line' : 'Offline'}
                  </span>
               </div>
            </div>
          </div>

          <nav className="flex-1 px-8 space-y-2 overflow-y-auto no-scrollbar pb-10">
            {[
              { path: '/', label: 'Painel Central', icon: Icons.Dashboard, show: currentUser.role !== 'Aluno' },
              { path: '/assistant', label: 'Consultor IA', icon: Icons.Brain, show: currentUser.role !== 'Aluno' },
              { path: '/community', label: 'Mural do Dojo', icon: Icons.Community, show: true },
              { path: '/instructors', label: 'Time Técnico', icon: Icons.Users, show: currentUser.role === 'Administrador' },
              { path: '/tasks', label: 'Operações', icon: Icons.Brain, show: currentUser.role === 'Administrador' },
              { path: '/students', label: 'Guerreiros', icon: Icons.Users, show: currentUser.role !== 'Aluno' },
              { path: '/store', label: 'Arsenal', icon: Icons.Store, show: true },
              { path: '/finance', label: 'Tesouraria', icon: Icons.Finance, show: currentUser.role === 'Administrador' },
              { path: '/help', label: 'Infraestrutura', icon: Icons.Settings, show: currentUser.role === 'Administrador' },
            ].filter(i => i.show).map((item) => (
              <Link key={item.path} to={item.path} className="flex items-center gap-4 px-5 py-3.5 rounded-2xl transition-all font-bold text-[11px] uppercase tracking-wider text-slate-500 hover:text-amber-500 hover:bg-amber-500/5 group">
                <item.icon />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
          <div className="p-8 border-t border-white/5">
             <p className="text-[7px] text-slate-700 font-black uppercase tracking-[0.3em] text-center">Powered by Gemini Engine • Brasil</p>
          </div>
        </aside>

        <main className="flex-1 overflow-x-hidden bg-[#020617]">
          <div className="p-6 md:p-14 max-w-7xl mx-auto w-full pt-24 md:pt-14 pb-32">
            <div className="mb-6 flex items-center justify-between bg-amber-500/5 border border-amber-500/10 p-4 rounded-2xl md:hidden">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full animate-pulse ${dojoId ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
                  <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest">{dojoId ? 'Brasil On-line' : 'Dojo Local'}</span>
                </div>
            </div>
            
            <Routes>
              <Route path="/" element={<Dashboard 
                students={students} instructors={instructors} payments={payments} tasks={tasks}
                user={currentUser} academyLogo={academyLogo} onLogoChange={setAcademyLogo}
                subscription={subscription} premiumStaffPrice={premiumStaffPrice} onUpgrade={() => {}} 
                onLogout={handleLogout} benId={benId} adminPixKey={adminPixKey} onUpdateAdminPix={setAdminPixKey}
                adminPhone={adminPhone} onUpdateAdminPhone={setAdminPhone}
                onUpdatePremiumPrice={setPremiumStaffPrice}
              />} />
              <Route path="/assistant" element={<AiAssistant students={students} payments={payments} tasks={tasks} user={currentUser} benId={benId} />} />
              <Route path="/tasks" element={<TaskList tasks={tasks} onAdd={addTask} onUpdate={updateTask} onDelete={deleteTask} />} />
              <Route path="/instructors" element={<InstructorList instructors={instructors} onUpdate={updateInstructor} onDelete={deleteInstructor} premiumStaffPrice={premiumStaffPrice} onUpdatePrice={setPremiumStaffPrice} user={currentUser} />} />
              <Route path="/instructors/new" element={<InstructorForm onSubmit={addInstructor} />} />
              <Route path="/instructors/edit/:id" element={<InstructorForm instructors={instructors} onSubmit={updateInstructor} onDelete={deleteInstructor} />} />
              <Route path="/students" element={<StudentList students={students} onDelete={deleteStudent} onUpdate={updateStudent} user={currentUser} subscription={subscription} />} />
              <Route path="/students/new" element={<StudentForm onSubmit={addStudent} students={students} subscription={subscription} />} />
              <Route path="/students/edit/:id" element={<StudentForm students={students} onSubmit={updateStudent} subscription={subscription} />} />
              <Route path="/students/profile/:id" element={<StudentProfile students={students} onUpdate={updateStudent} onDelete={deleteStudent} user={currentUser} />} />
              <Route path="/store" element={<Store products={products} instructors={instructors} user={currentUser} onAddProduct={addProduct} onUpdateProduct={updateProduct} onDeleteProduct={deleteProduct} adminPixKey={adminPixKey} adminPhone={adminPhone} />} />
              <Route path="/finance" element={<Payments payments={payments} students={students} instructors={instructors} user={currentUser} adminPixKey={adminPixKey} onUpdateAdminPix={setAdminPixKey} premiumStaffPrice={premiumStaffPrice} onUpdatePremiumPrice={setPremiumStaffPrice} onAddPayment={addPayment} onUpdatePayment={updatePayment} onDeletePayment={deletePayment} onUpdateStudent={updateStudent} />} />
              <Route path="/community" element={<Community posts={posts} user={currentUser} onPost={addPost} />} />
              <Route path="/help" element={<Help dojoId={dojoId} onUpdateDojoId={setDojoId} benId={benId} onUpdateBenId={setBenId} />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
};

export default App;
