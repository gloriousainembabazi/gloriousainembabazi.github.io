import React from 'react';

const Footer = ({ data }) => {
  return (
    <footer className="bg-black/30 border-t border-white/10 py-8">
      <div className="container mx-auto px-6 text-center">
        <p className="text-gray-400">
          © {new Date().getFullYear()} {data.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;