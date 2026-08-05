export const getSpeciesColor = (species: string[]): string => {
  const colorMap: { [key: string]: string } = {
    'Human': '#FF6B6B',
    'Droid': '#4ECDC4',
    'Wookiee': '#45B7D1',
    'Rodian': '#96CEB4',
    'Hutt': '#FFEAA7',
    "Yoda's species": '#A29BFE',
    "Twi'lek": '#FD79A8',
    'Ewok': '#FDCB6E',
    'Sullustan': '#00B894',
    'Mon Calamari': '#0984E3',
    'Gungan': '#FDCB6E',
    'Kaminoan': '#DFE6E9',
    'Zabrak': '#6C5CE7',
    'unknown': '#B2BEC3'
  };
  
  if (!species || species.length === 0) return colorMap['unknown'];
  
  try {
    const parts = species[0].split('/');
    const speciesName = parts[parts.length - 1] || 'unknown';
    return colorMap[speciesName] || colorMap['unknown'];
  } catch {
    return colorMap['unknown'];
  }
};

export const getRandomImage = (id: number): string => {
  // Using seed to get consistent image for same character during session
  // But changes when page refreshes
  const seed = id + Math.floor(Date.now() / 60000); // Changes every minute
  return `https://picsum.photos/seed/${seed}/300/400`;
};

// Alternative: Pure random image that changes every time
export const getFreshRandomImage = (): string => {
  const randomId = Math.floor(Math.random() * 1000);
  return `https://picsum.photos/id/${randomId}/300/400?t=${Date.now()}`;
};

export const formatDate = (dateString: string): string => {
  if (!dateString) return 'Unknown';
  try {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  } catch {
    return 'Unknown';
  }
};

export const convertHeightToMeters = (height: string): string => {
  if (!height || height === 'unknown' || height === 'n/a') return 'Unknown';
  const cm = parseInt(height);
  if (isNaN(cm)) return 'Unknown';
  return (cm / 100).toFixed(2);
};

export const convertMassToKg = (mass: string): string => {
  if (!mass || mass === 'unknown' || mass === 'n/a') return 'Unknown';
  return mass;
};

export const getSpeciesNameFromUrl = (url: string): string => {
  if (!url) return 'Unknown';
  try {
    const parts = url.split('/');
    return parts[parts.length - 1] || 'Unknown';
  } catch {
    return 'Unknown';
  }
};