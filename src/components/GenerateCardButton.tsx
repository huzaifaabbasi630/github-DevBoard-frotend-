import React, { useState } from 'react';
import html2canvas from 'html2canvas';
import { GithubProfile } from '../types/github.types';
import ShareableCard from './ShareableCard';

interface GenerateCardButtonProps {
  profile: GithubProfile;
  totalStars: number;
  languages: Record<string, number>;
}

export default function GenerateCardButton({ profile, totalStars, languages }: GenerateCardButtonProps) {
  const [generating, setGenerating] = useState(false);

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      // Find the card element rendered off-screen
      const element = document.getElementById('shareable-profile-card');
      if (!element) {
        throw new Error('Card element not found in DOM');
      }

      // Capture canvas with CORS support and high pixel density (scale: 2)
      const canvas = await html2canvas(element, {
        useCORS: true,
        scale: 2,
        backgroundColor: '#0D1117',
        logging: false,
      });

      const dataUrl = canvas.toDataURL('image/png');
      
      // Trigger browser download
      const link = document.createElement('a');
      link.download = `github-${profile.login}-devboard.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error('Error generating card image:', error);
      alert('Could not generate card. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="flex justify-center mt-4">
      {/* Off-screen card container */}
      <div className="absolute left-[-9999px] top-[-9999px] pointer-events-none">
        <ShareableCard profile={profile} totalStars={totalStars} languages={languages} />
      </div>

      <button
        onClick={handleGenerate}
        disabled={generating}
        id="generate-card-btn"
        className="flex items-center gap-2 px-5 py-2.5 rounded-[8px] bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:from-gray-700 disabled:to-gray-700 text-white font-semibold text-sm shadow-md transition-all duration-300 hover:shadow-indigo-500/20 active:scale-95"
      >
        {generating ? (
          <>
            <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            <span>Generating Card...</span>
          </>
        ) : (
          <>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <span>Generate Card</span>
          </>
        )}
      </button>
    </div>
  );
}
