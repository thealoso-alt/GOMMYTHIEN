
import React from 'react';
import Header from './components/Header';
import Introduction from './components/Introduction';
import ProductGallery from './components/ProductGallery';
import CreativeStudio from './components/CreativeStudio';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import { AuthProvider } from './contexts/AuthContext';

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col font-sans">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
          <Introduction />
          <ProductGallery />
          <CreativeStudio />
        </main>
        <Chatbot />
        <Footer />
      </div>
    </AuthProvider>
  );
}

export default App;
