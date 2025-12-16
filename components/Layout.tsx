import React from 'react';
import { APP_NAME } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-studio-900 text-gray-100 font-sans selection:bg-studio-accent selection:text-studio-900">
      <header className="border-b border-studio-800 bg-studio-900/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-studio-accent to-yellow-600 flex items-center justify-center">
              <span className="font-serif font-bold text-studio-900 text-lg">M</span>
            </div>
            <h1 className="font-serif text-2xl tracking-wider text-white">
              {APP_NAME} <span className="text-studio-accent text-sm font-sans tracking-normal font-light">AI</span>
            </h1>
          </div>
          <div className="text-xs text-gray-500 hidden sm:block">
            Powered by Gemini 2.5 Flash Image
          </div>
        </div>
      </header>
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
      <footer className="border-t border-studio-800 py-6 text-center text-gray-600 text-sm">
        &copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved.
      </footer>
    </div>
  );
};

export default Layout;