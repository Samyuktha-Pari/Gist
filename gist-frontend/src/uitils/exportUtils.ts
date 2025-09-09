/**
 * Utility functions for exporting profile data
 */

export interface ExportOptions {
  includeMetadata?: boolean;
  format?: 'json' | 'csv';
  filename?: string;
  indentation?: number;
}

/**
 * Export a single profile as JSON
 * @param profile - The profile data to export
 * @param options - Export options
 */
export const exportProfileAsJSON = (profile: any, options: ExportOptions = {}) => {
  const {
    includeMetadata = true,
    filename,
    indentation = 2
  } = options;

  try {
    // Create export data
    const exportData = includeMetadata ? {
      ...profile,
      exportedAt: new Date().toISOString(),
      exportVersion: '1.0',
      exportSource: 'Gist Application'
    } : profile;

    // Convert to JSON string
    const jsonString = JSON.stringify(exportData, null, indentation);
    
    // Generate filename
    const safeName = profile.name
      ? profile.name.replace(/[^a-zA-Z0-9]/g, '_')
      : 'profile';
    const timestamp = new Date().toISOString().slice(0, 19).replace(/[:.]/g, '-');
    const finalFilename = filename || `gist_profile_${safeName}_${timestamp}.json`;
    
    // Create and trigger download
    downloadFile(jsonString, finalFilename, 'application/json');
    
    return {
      success: true,
      filename: finalFilename,
      size: jsonString.length
    };
    
  } catch (error) {
    console.error('Error exporting profile as JSON:', error);
    throw new Error('Failed to export profile as JSON');
  }
};

/**
 * Export multiple profiles as JSON
 * @param profiles - Array of profiles to export
 * @param options - Export options
 */
export const exportProfilesAsJSON = (profiles: any[], options: ExportOptions = {}) => {
  const {
    includeMetadata = true,
    filename,
    indentation = 2
  } = options;

  try {
    const exportData = {
      profiles,
      totalCount: profiles.length,
      ...(includeMetadata && {
        exportedAt: new Date().toISOString(),
        exportVersion: '1.0',
        exportSource: 'Gist Application'
      })
    };

    const jsonString = JSON.stringify(exportData, null, indentation);
    
    const timestamp = new Date().toISOString().slice(0, 19).replace(/[:.]/g, '-');
    const finalFilename = filename || `gist_profiles_${profiles.length}_${timestamp}.json`;
    
    downloadFile(jsonString, finalFilename, 'application/json');
    
    return {
      success: true,
      filename: finalFilename,
      count: profiles.length,
      size: jsonString.length
    };
    
  } catch (error) {
    console.error('Error exporting profiles as JSON:', error);
    throw new Error('Failed to export profiles as JSON');
  }
};

/**
 * Convert profiles to CSV format
 * @param profiles - Array of profiles to convert
 */
export const convertProfilesToCSV = (profiles: any[]): string => {
  if (!profiles || profiles.length === 0) {
    return '';
  }

  // Define CSV headers
  const headers = [
    'Name',
    'Current Position',
    'Company',
    'Location',
    'LinkedIn',
    'GitHub',
    'Twitter',
    'Website',
    'Skills',
    'Confidence',
    'Sources Count',
    'Last Updated'
  ];

  // Convert profiles to CSV rows
  const rows = profiles.map(profile => [
    profile.name || '',
    profile.currentPosition || '',
    profile.company || '',
    profile.location || '',
    profile.socialProfiles?.linkedin || '',
    profile.socialProfiles?.github || '',
    profile.socialProfiles?.twitter || '',
    profile.socialProfiles?.website || '',
    profile.skills ? profile.skills.join('; ') : '',
    profile.confidence ? Math.round(profile.confidence * 100) + '%' : '',
    profile.sources ? profile.sources.length.toString() : '0',
    profile.lastUpdated || ''
  ]);

  // Escape and format CSV
  const escapeCsvField = (field: string): string => {
    if (field.includes(',') || field.includes('"') || field.includes('\n')) {
      return `"${field.replace(/"/g, '""')}"`;
    }
    return field;
  };

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(escapeCsvField).join(','))
  ].join('\n');

  return csvContent;
};

/**
 * Export profiles as CSV
 * @param profiles - Array of profiles to export
 * @param options - Export options
 */
export const exportProfilesAsCSV = (profiles: any[], options: ExportOptions = {}) => {
  const { filename } = options;

  try {
    const csvContent = convertProfilesToCSV(profiles);
    
    const timestamp = new Date().toISOString().slice(0, 19).replace(/[:.]/g, '-');
    const finalFilename = filename || `gist_profiles_${profiles.length}_${timestamp}.csv`;
    
    downloadFile(csvContent, finalFilename, 'text/csv');
    
    return {
      success: true,
      filename: finalFilename,
      count: profiles.length,
      size: csvContent.length
    };
    
  } catch (error) {
    console.error('Error exporting profiles as CSV:', error);
    throw new Error('Failed to export profiles as CSV');
  }
};

/**
 * Copy profile data to clipboard
 * @param profile - Profile data to copy
 * @param format - Format to copy (json or text)
 */
export const copyProfileToClipboard = async (profile: any, format: 'json' | 'text' = 'json') => {
  try {
    let content: string;
    
    if (format === 'json') {
      const exportData = {
        ...profile,
        exportedAt: new Date().toISOString(),
        exportVersion: '1.0',
        exportSource: 'Gist Application'
      };
      content = JSON.stringify(exportData, null, 2);
    } else {
      // Text format - human readable
      content = formatProfileAsText(profile);
    }

    await navigator.clipboard.writeText(content);
    
    return {
      success: true,
      format,
      size: content.length
    };
    
  } catch (error) {
    console.error('Error copying to clipboard:', error);
    throw new Error('Failed to copy to clipboard');
  }
};

/**
 * Format profile as readable text
 * @param profile - Profile to format
 */
const formatProfileAsText = (profile: any): string => {
  const lines = [];
  
  lines.push(`Profile: ${profile.name || 'Unknown'}`);
  lines.push('='.repeat(50));
  
  if (profile.currentPosition) {
    lines.push(`Position: ${profile.currentPosition}`);
  }
  
  if (profile.company) {
    lines.push(`Company: ${profile.company}`);
  }
  
  if (profile.location) {
    lines.push(`Location: ${profile.location}`);
  }
  
  if (profile.summary) {
    lines.push(`\nSummary:`);
    lines.push(profile.summary);
  }
  
  if (profile.skills && profile.skills.length > 0) {
    lines.push(`\nSkills:`);
    lines.push(profile.skills.join(', '));
  }
  
  if (profile.socialProfiles) {
    lines.push(`\nSocial Profiles:`);
    if (profile.socialProfiles.linkedin) {
      lines.push(`LinkedIn: ${profile.socialProfiles.linkedin}`);
    }
    if (profile.socialProfiles.github) {
      lines.push(`GitHub: ${profile.socialProfiles.github}`);
    }
    if (profile.socialProfiles.twitter) {
      lines.push(`Twitter: ${profile.socialProfiles.twitter}`);
    }
    if (profile.socialProfiles.website) {
      lines.push(`Website: ${profile.socialProfiles.website}`);
    }
  }
  
  if (profile.confidence) {
    lines.push(`\nConfidence: ${Math.round(profile.confidence * 100)}%`);
  }
  
  if (profile.sources && profile.sources.length > 0) {
    lines.push(`\nData Sources: ${profile.sources.length}`);
    profile.sources.forEach((source: any, index: number) => {
      lines.push(`  ${index + 1}. ${source.platform} (${Math.round(source.confidence * 100)}%)`);
    });
  }
  
  lines.push(`\nExported from Gist Application at ${new Date().toISOString()}`);
  
  return lines.join('\n');
};

/**
 * Create and trigger file download
 * @param content - File content
 * @param filename - Name of the file
 * @param mimeType - MIME type of the file
 */
const downloadFile = (content: string, filename: string, mimeType: string) => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  
  document.body.appendChild(link);
  link.click();
  
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * Get file size in human readable format
 * @param bytes - Size in bytes
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

/**
 * Validate profile data before export
 * @param profile - Profile to validate
 */
export const validateProfileForExport = (profile: any): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (!profile) {
    errors.push('Profile data is missing');
    return { valid: false, errors };
  }
  
  if (!profile.name) {
    errors.push('Profile name is missing');
  }
  
  if (!profile.id) {
    errors.push('Profile ID is missing');
  }
  
  return {
    valid: errors.length === 0,
    errors
  };
};