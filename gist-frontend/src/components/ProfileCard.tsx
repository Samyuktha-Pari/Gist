import React, { useState } from 'react';
import jsPDF from 'jspdf';

interface ProfileSource {
  platform: string;
  url: string;
  profile: any;
}

interface ProfileDetails {
  repositories?: string[];
  followers?: string;
  following?: string;
  posts?: string[];
  tags?: string[];
  scrapingMethod?: string;
  scrapedAt?: string;
  all_usernames?: string[];
  all_emails?: string[];
  merged_from?: string[];
  merge_confidence?: number;
  merged_at?: string;
  [key: string]: any;
}

interface Profile {
  id: string;
  name: string;
  bio: string;
  location: string;
  platform?: string;
  platforms?: string[];
  url?: string;
  avatar: string;
  sources?: ProfileSource[];
  details: ProfileDetails;
  is_merged?: boolean;
  merge_confidence?: number;
}

interface ProfileCardProps {
  profile: Profile;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ profile }) => {
  const [isExporting, setIsExporting] = useState(false);

  /**
   * Generate and download PDF for the profile
   */
  const exportToPDF = async () => {
    try {
      setIsExporting(true);

      // Create new PDF document
      const pdf = new jsPDF();
      const pageWidth = pdf.internal.pageSize.getWidth();
      const margin = 20;
      const contentWidth = pageWidth - 2 * margin;
      let yPosition = margin;

      // Helper function to add text with word wrapping
      const addWrappedText = (text: string, x: number, y: number, maxWidth: number, fontSize = 12) => {
        pdf.setFontSize(fontSize);
        const lines = pdf.splitTextToSize(text, maxWidth);
        pdf.text(lines, x, y);
        return y + (lines.length * fontSize * 0.35); // Return new Y position
      };

      // Add title
      pdf.setFontSize(20);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Profile Report', margin, yPosition);
      yPosition += 15;

      // Add generation timestamp
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      pdf.text(`Generated: ${new Date().toLocaleString()}`, margin, yPosition);
      yPosition += 20;

      // Profile Header Section
      pdf.setFontSize(16);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Profile Information', margin, yPosition);
      yPosition += 10;

      // Draw header line
      pdf.setDrawColor(0, 0, 0);
      pdf.line(margin, yPosition, pageWidth - margin, yPosition);
      yPosition += 15;

      // Basic Information
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Name:', margin, yPosition);
      pdf.setFont('helvetica', 'normal');
      pdf.text(profile.name || 'Not available', margin + 25, yPosition);
      yPosition += 10;

      // Location
      if (profile.location) {
        pdf.setFont('helvetica', 'bold');
        pdf.text('Location:', margin, yPosition);
        pdf.setFont('helvetica', 'normal');
        pdf.text(profile.location, margin + 35, yPosition);
        yPosition += 10;
      }

      // Bio
      if (profile.bio) {
        pdf.setFont('helvetica', 'bold');
        pdf.text('Bio:', margin, yPosition);
        yPosition += 8;
        pdf.setFont('helvetica', 'normal');
        yPosition = addWrappedText(profile.bio, margin, yPosition, contentWidth, 11);
        yPosition += 5;
      }

      // Platforms
      const platforms = profile.platforms || (profile.platform ? [profile.platform] : []);
      if (platforms.length > 0) {
        pdf.setFont('helvetica', 'bold');
        pdf.text('Platforms:', margin, yPosition);
        pdf.setFont('helvetica', 'normal');
        pdf.text(platforms.join(', '), margin + 40, yPosition);
        yPosition += 10;
      }

      // Merge Information
      if (profile.is_merged) {
        yPosition += 5;
        pdf.setFont('helvetica', 'bold');
        pdf.text('Merged Profile:', margin, yPosition);
        pdf.setFont('helvetica', 'normal');
        pdf.text(`Yes (confidence: ${(profile.merge_confidence! * 100).toFixed(0)}%)`, margin + 60, yPosition);
        yPosition += 10;
      }

      yPosition += 10;

      // Sources Section
      if (profile.sources && profile.sources.length > 0) {
        // Check if we need a new page
        if (yPosition > 250) {
          pdf.addPage();
          yPosition = margin;
        }

        pdf.setFontSize(14);
        pdf.setFont('helvetica', 'bold');
        pdf.text('Profile Sources', margin, yPosition);
        yPosition += 10;

        pdf.line(margin, yPosition, pageWidth - margin, yPosition);
        yPosition += 15;

        profile.sources.forEach((source, index) => {
          // Check if we need a new page for each source
          if (yPosition > 220) {
            pdf.addPage();
            yPosition = margin;
          }

          pdf.setFontSize(12);
          pdf.setFont('helvetica', 'bold');
          pdf.text(`${index + 1}. ${source.platform}`, margin, yPosition);
          yPosition += 8;

          pdf.setFont('helvetica', 'normal');
          pdf.text('URL:', margin + 5, yPosition);
          
          // Handle long URLs
          const urlText = source.url || 'Not available';
          if (urlText.length > 60) {
            yPosition = addWrappedText(urlText, margin + 20, yPosition, contentWidth - 20, 10);
          } else {
            pdf.setFontSize(10);
            pdf.text(urlText, margin + 20, yPosition);
            yPosition += 6;
          }
          
          yPosition += 10;
        });
      }

      // Additional Details Section
      if (profile.details && Object.keys(profile.details).length > 0) {
        yPosition += 5;
        
        // Check if we need a new page
        if (yPosition > 200) {
          pdf.addPage();
          yPosition = margin;
        }

        pdf.setFontSize(14);
        pdf.setFont('helvetica', 'bold');
        pdf.text('Additional Details', margin, yPosition);
        yPosition += 10;

        pdf.line(margin, yPosition, pageWidth - margin, yPosition);
        yPosition += 15;

        // Followers/Following
        if (profile.details.followers || profile.details.following) {
          pdf.setFontSize(12);
          pdf.setFont('helvetica', 'bold');
          pdf.text('Social Stats:', margin, yPosition);
          yPosition += 8;

          if (profile.details.followers) {
            pdf.setFont('helvetica', 'normal');
            pdf.text(`Followers: ${profile.details.followers}`, margin + 5, yPosition);
            yPosition += 6;
          }

          if (profile.details.following) {
            pdf.setFont('helvetica', 'normal');
            pdf.text(`Following: ${profile.details.following}`, margin + 5, yPosition);
            yPosition += 6;
          }
          
          yPosition += 5;
        }

        // Repositories
        if (profile.details.repositories && profile.details.repositories.length > 0) {
          if (yPosition > 200) {
            pdf.addPage();
            yPosition = margin;
          }

          pdf.setFontSize(12);
          pdf.setFont('helvetica', 'bold');
          pdf.text('Repositories/Projects:', margin, yPosition);
          yPosition += 8;

          pdf.setFont('helvetica', 'normal');
          const repoList = profile.details.repositories.slice(0, 10).join(', '); // Limit to first 10
          yPosition = addWrappedText(repoList, margin + 5, yPosition, contentWidth - 5, 10);
          
          if (profile.details.repositories.length > 10) {
            pdf.text(`... and ${profile.details.repositories.length - 10} more`, margin + 5, yPosition);
            yPosition += 6;
          }
          
          yPosition += 5;
        }

        // Posts/Articles
        if (profile.details.posts && profile.details.posts.length > 0) {
          if (yPosition > 200) {
            pdf.addPage();
            yPosition = margin;
          }

          pdf.setFontSize(12);
          pdf.setFont('helvetica', 'bold');
          pdf.text('Recent Posts/Articles:', margin, yPosition);
          yPosition += 8;

          pdf.setFont('helvetica', 'normal');
          profile.details.posts.slice(0, 5).forEach((post, index) => {
            if (yPosition > 270) {
              pdf.addPage();
              yPosition = margin;
            }
            yPosition = addWrappedText(`${index + 1}. ${post}`, margin + 5, yPosition, contentWidth - 5, 10);
            yPosition += 2;
          });
          
          yPosition += 5;
        }

        // Tags
        if (profile.details.tags && profile.details.tags.length > 0) {
          pdf.setFontSize(12);
          pdf.setFont('helvetica', 'bold');
          pdf.text('Tags/Skills:', margin, yPosition);
          yPosition += 8;

          pdf.setFont('helvetica', 'normal');
          const tagList = profile.details.tags.join(', ');
          yPosition = addWrappedText(tagList, margin + 5, yPosition, contentWidth - 5, 10);
          yPosition += 10;
        }

        // Usernames
        if (profile.details.all_usernames && profile.details.all_usernames.length > 0) {
          pdf.setFontSize(12);
          pdf.setFont('helvetica', 'bold');
          pdf.text('Associated Usernames:', margin, yPosition);
          yPosition += 8;

          pdf.setFont('helvetica', 'normal');
          const usernameList = profile.details.all_usernames.join(', ');
          yPosition = addWrappedText(usernameList, margin + 5, yPosition, contentWidth - 5, 10);
          yPosition += 10;
        }
      }

      // Footer
      // Footer
const pageCount = pdf.internal.getNumberOfPages(); // ✅ correct usage
for (let i = 1; i <= pageCount; i++) {
  pdf.setPage(i);
  pdf.setFontSize(8);
  pdf.setFont('helvetica', 'normal');
  pdf.text(
    `Generated by Gist Profile Aggregator - Page ${i} of ${pageCount}`,
    pageWidth / 2,
    pdf.internal.pageSize.getHeight() - 10,
    { align: 'center' }
  );
}


      // Generate filename
      const sanitizedName = profile.name.replace(/[^a-zA-Z0-9]/g, '_');
      const timestamp = new Date().toISOString().split('T')[0];
      const filename = `profile_${sanitizedName}_${timestamp}.pdf`;

      // Save the PDF
      pdf.save(filename);

      console.log(`PDF exported successfully: ${filename}`);

    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  /**
   * Format confidence score as percentage
   */
  const formatConfidence = (confidence: number): string => {
    return `${(confidence * 100).toFixed(0)}%`;
  };

  /**
   * Get platform badge color
   */
  const getPlatformColor = (platform: string): string => {
    const colors: { [key: string]: string } = {
      'GitHub': 'bg-gray-800 text-white',
      'LinkedIn': 'bg-blue-600 text-white',
      'Dev.to': 'bg-black text-white',
      'Twitter': 'bg-blue-400 text-white',
      'Default': 'bg-gray-500 text-white'
    };
    return colors[platform] || colors['Default'];
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      {/* Profile Header */}
      <div className="flex items-start space-x-4 mb-4">
        <img
          src={profile.avatar}
          alt={`${profile.name} avatar`}
          className="w-16 h-16 rounded-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://via.placeholder.com/64?text=Profile';
          }}
        />
        
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-gray-900">
              {profile.name}
            </h3>
            
            {/* Export PDF Button */}
            <button
              onClick={exportToPDF}
              disabled={isExporting}
              className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              title="Export profile as PDF"
            >
              {isExporting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Exporting...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Export PDF
                </>
              )}
            </button>
          </div>
          
          {/* Location */}
          {profile.location && (
            <p className="text-sm text-gray-500 mt-1">
              📍 {profile.location}
            </p>
          )}
          
          {/* Merge Info */}
          {profile.is_merged && profile.merge_confidence && (
            <div className="mt-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                Merged Profile ({formatConfidence(profile.merge_confidence)} confidence)
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Bio */}
      {profile.bio && (
        <p className="text-gray-700 mb-4 leading-relaxed">
          {profile.bio}
        </p>
      )}

      {/* Platform Badges */}
      <div className="flex flex-wrap gap-2 mb-4">
        {(profile.platforms || (profile.platform ? [profile.platform] : [])).map((platform) => (
          <span
            key={platform}
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPlatformColor(platform)}`}
          >
            {platform}
          </span>
        ))}
      </div>

      {/* Sources */}
      {profile.sources && profile.sources.length > 0 && (
        <div className="border-t pt-4">
          <h4 className="text-sm font-medium text-gray-900 mb-3">Profile Sources:</h4>
          <div className="space-y-2">
            {profile.sources.map((source, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <span className="text-gray-600">{source.platform}</span>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-600 hover:text-indigo-500 truncate ml-2 max-w-xs"
                  title={source.url}
                >
                  {source.url}
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Additional Details */}
      <div className="mt-4 pt-4 border-t">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          {/* Followers/Following */}
          {(profile.details.followers || profile.details.following) && (
            <div>
              <h5 className="font-medium text-gray-900 mb-1">Social Stats</h5>
              <div className="text-gray-600 space-y-1">
                {profile.details.followers && (
                  <div>Followers: {profile.details.followers}</div>
                )}
                {profile.details.following && (
                  <div>Following: {profile.details.following}</div>
                )}
              </div>
            </div>
          )}

          {/* Repositories */}
          {profile.details.repositories && profile.details.repositories.length > 0 && (
            <div>
              <h5 className="font-medium text-gray-900 mb-1">
                Repositories ({profile.details.repositories.length})
              </h5>
              <div className="text-gray-600">
                {profile.details.repositories.slice(0, 3).join(', ')}
                {profile.details.repositories.length > 3 && '...'}
              </div>
            </div>
          )}

          {/* Posts */}
          {profile.details.posts && profile.details.posts.length > 0 && (
            <div className="sm:col-span-2">
              <h5 className="font-medium text-gray-900 mb-1">
                Recent Posts ({profile.details.posts.length})
              </h5>
              <div className="text-gray-600">
                {profile.details.posts.slice(0, 2).map((post, index) => (
                  <div key={index} className="truncate">{post}</div>
                ))}
                {profile.details.posts.length > 2 && (
                  <div className="text-xs text-gray-500">
                    +{profile.details.posts.length - 2} more posts
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Tags */}
          {profile.details.tags && profile.details.tags.length > 0 && (
            <div className="sm:col-span-2">
              <h5 className="font-medium text-gray-900 mb-1">Tags</h5>
              <div className="flex flex-wrap gap-1">
                {profile.details.tags.slice(0, 5).map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-gray-100 text-gray-800"
                  >
                    {tag}
                  </span>
                ))}
                {profile.details.tags.length > 5 && (
                  <span className="text-xs text-gray-500 px-2 py-0.5">
                    +{profile.details.tags.length - 5} more
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Technical Details */}
        <div className="mt-3 pt-3 border-t text-xs text-gray-500">
          <div className="flex justify-between items-center">
            <span>
              Scraped: {profile.details.scrapedAt ? 
                new Date(profile.details.scrapedAt).toLocaleDateString() : 
                'Recently'
              }
            </span>
            {profile.details.scrapingMethod && (
              <span className="bg-gray-100 px-2 py-1 rounded">
                {profile.details.scrapingMethod}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;