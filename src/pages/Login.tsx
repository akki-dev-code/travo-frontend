
import React from 'react';
import { Mail, Lock, PlaneTakeoff, Github, Chrome } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
  onRegister: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onRegister }) => {
  return (
    <div className="h-screen w-full flex bg-background-dark text-white overflow-hidden">
      {/* Visual Side */}
      <div className="hidden lg:flex w-[45%] relative bg-slate-900">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYqycrNP9f0PJ2nwuCTmnaxgSjkKG396oZhYvLSpXYchr-4XSQIBmm2KcFWGzwnyjQE4wNP8mcfWlilHjSGqvBOQJw9rfCwLNKiAdzFfeKeKMTSrtf9Vy1PxbTlhGZh1MLVcKmZHEtIc9LPlutwZk0ncOzH0h0qUW5AdgTwPvZTAw-xua2i1hDGJSWRPe4lXrA9BsIKLuNQTQNipAvh3s_2DRsfOegDRs4wQE_feaNoV3IGU-5ruXUezFdZDnailoWU4JdRqTuwmE8" 
          className="absolute inset-0 w-full h-full object-cover opacity-70"
          alt="Adventure"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/20 to-transparent" />
        <div className="absolute bottom-16 left-16 right-16">
           <div className="flex -space-x-3 mb-6">
              {[1, 2, 3].map(i => <img key={i} src={`https://picsum.photos/seed/${i+10}/100/100`} className="w-10 h-10 rounded-full border-2 border-slate-900" alt="Avatar" />)}
              <div className="w-10 h-10 rounded-full bg-primary/20 border-2 border-slate-900 flex items-center justify-center text-[10px] font-bold">40k+</div>
           </div>
           <h2 className="text-4xl font-extrabold mb-4 leading-tight">Find your next <br/><span className="text-primary">adventure buddy.</span></h2>
           <p className="text-slate-400 text-lg">Connect with like-minded explorers, share your itineraries, and make memories that last a lifetime.</p>
        </div>
      </div>

      {/* Form Side */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 relative">
        <div className="absolute top-12 left-12 flex items-center gap-2">
          <PlaneTakeoff className="text-primary" size={28} />
          <span className="text-2xl font-bold">Travo</span>
        </div>

        <div className="w-full max-w-md space-y-10">
          <div className="space-y-2">
            <h1 className="text-4xl font-extrabold tracking-tight">Welcome back</h1>
            <p className="text-slate-500">Please enter your details to sign in.</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors" size={20} />
                <input 
                  type="email" 
                  className="w-full bg-surface-dark border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-sm focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none" 
                  placeholder="name@example.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Password</label>
                <a href="#" className="text-xs font-bold text-primary hover:underline uppercase tracking-widest">Forgot?</a>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors" size={20} />
                <input 
                  type="password" 
                  className="w-full bg-surface-dark border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-sm focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none" 
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <div className="flex items-center gap-3 px-1">
              <input type="checkbox" id="remember" className="w-5 h-5 rounded-md border-slate-800 bg-surface-dark text-primary focus:ring-primary" />
              <label htmlFor="remember" className="text-sm text-slate-500 font-medium">Remember me for 30 days</label>
            </div>

            <button type="submit" className="w-full bg-primary hover:bg-primary-hover text-white py-4 rounded-2xl font-bold shadow-xl shadow-primary/30 transition-all transform active:scale-[0.98]">
              Log in
            </button>
          </form>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-800" /></div>
            <div className="relative flex justify-center text-xs uppercase tracking-widest"><span className="bg-background-dark px-4 text-slate-600 font-bold">Or continue with</span></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 py-3 px-4 bg-slate-800 hover:bg-slate-700 rounded-xl transition-all font-semibold text-sm">
              <Chrome size={18} className="text-primary" /> Google
            </button>
            <button className="flex items-center justify-center gap-3 py-3 px-4 bg-slate-800 hover:bg-slate-700 rounded-xl transition-all font-semibold text-sm">
              <Github size={18} /> Github
            </button>
          </div>

          <p className="text-center text-slate-500 text-sm">
            Don't have an account? <button onClick={onRegister} className="text-primary font-bold hover:underline">Sign up for free</button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
