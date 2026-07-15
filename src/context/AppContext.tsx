import React, { createContext, useState, useContext, useEffect } from 'react';

export interface CropPlan {
  id: string;
  name: string; // Wheat, Rice, Maize, Sugarcane, etc.
  variety?: string; // e.g. Swarna, HD 2967
  scientificName?: string; // e.g. Oryza sativa
  landArea: number; // acres
  season: 'Kharif' | 'Rabi' | 'Zaid';
  sowingDays: number; // Sowing in (days from today)
  growthPeriod: number; // Growth period (days)
  expectedYield?: number; // kg
  totalInputCost?: number; // Total input cost (₹)
  salePricePerKg?: number; // Sale price / kg (₹)
  status: 'Planned' | 'Sown' | 'Growing' | 'Harvested';
  notes?: string;
  sowingDateStr: string; // e.g. "13 Jul 2026"
  harvestDateStr: string; // e.g. "10 Nov 2026"
}

interface AppContextProps {
  isLoggedIn: boolean;
  phoneNumber: string;
  userName: string;
  userRole: string;
  setPhoneNumber: (num: string) => void;
  login: (phone: string, name?: string, role?: string) => void;
  logout: () => void;
  crops: CropPlan[];
  addCropPlan: (plan: Omit<CropPlan, 'id' | 'sowingDateStr' | 'harvestDateStr'>) => void;
  villageStats: {
    totalArea: number;
    activeFarmers: number;
    varieties: number;
    advisory: string;
    distribution: { name: string; area: number; percentage: number; farmers: number; yield: number; status: string }[];
  };
  mandalStats: {
    totalArea: number;
    activeFarmers: number;
    villagesCount: number;
    advisory: string;
    distribution: { name: string; area: number; percentage: number; farmers: number; yield: number; status: string }[];
  };
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

// Helper function to format date
const formatDate = (date: Date) => {
  const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' };
  return date.toLocaleDateString('en-GB', options);
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [phoneNumber, setPhoneNumberState] = useState('');
  const [userName, setUserName] = useState('');
  const [userRole, setUserRole] = useState('');
  
  // Initial seed crop plan (from mockup screenshot: Wheat, 1 acre, expected 4000 kg, sowing 13 Jul 2026, harvest 10 Nov 2026)
  const [crops, setCrops] = useState<CropPlan[]>([
    {
      id: '1',
      name: 'Wheat',
      landArea: 1,
      season: 'Rabi',
      sowingDays: 3,
      growthPeriod: 120,
      expectedYield: 4000,
      totalInputCost: 12000,
      salePricePerKg: 22,
      status: 'Planned',
      notes: 'Standard irrigation plan, quality seed variety',
      sowingDateStr: '13 Jul 2026',
      harvestDateStr: '10 Nov 2026'
    }
  ]);

  const setPhoneNumber = (num: string) => {
    setPhoneNumberState(num);
  };

  const login = (phone: string, name?: string, role?: string) => {
    setPhoneNumberState(phone);
    if (name) setUserName(name);
    if (role) setUserRole(role);
    setIsLoggedIn(true);
  };

  const logout = () => {
    setIsLoggedIn(false);
    setPhoneNumberState('');
    setUserName('');
    setUserRole('');
  };

  const addCropPlan = (newPlan: Omit<CropPlan, 'id' | 'sowingDateStr' | 'harvestDateStr'>) => {
    // Calculate sowing date and harvest date
    const sowing = new Date();
    sowing.setDate(sowing.getDate() + newPlan.sowingDays);
    
    const harvest = new Date(sowing);
    harvest.setDate(harvest.getDate() + newPlan.growthPeriod);

    const plan: CropPlan = {
      ...newPlan,
      id: Date.now().toString(),
      sowingDateStr: formatDate(sowing),
      harvestDateStr: formatDate(harvest)
    };

    setCrops(prev => [plan, ...prev]);
  };

  // Village dashboard stats calculated dynamically
  const [villageStats, setVillageStats] = useState<AppContextProps['villageStats']>({
    totalArea: 1,
    activeFarmers: 1,
    varieties: 1,
    advisory: '',
    distribution: []
  });

  // Mandal dashboard stats calculated dynamically
  const [mandalStats, setMandalStats] = useState<AppContextProps['mandalStats']>({
    totalArea: 1,
    activeFarmers: 1,
    villagesCount: 1,
    advisory: '',
    distribution: []
  });

  // Re-calculate statistics whenever crop plans change
  useEffect(() => {
    // Combine user's crops with defaults to build dynamic totals
    const cropTotals: { [key: string]: { area: number; yield: number; farmers: Set<string>; count: number } } = {};
    
    // Baseline village data (other farmers):
    // Wheat: 4 acres, 2 other farmers
    // Rice: 2 acres, 1 other farmer
    // Maize: 1 acre, 1 other farmer
    const defaultVillageCrops = [
      { name: 'Wheat', area: 3, yield: 12000, farmer: 'farmer_2' },
      { name: 'Rice', area: 1.5, yield: 6000, farmer: 'farmer_3' }
    ];

    // Combine user's crops with defaults
    const combinedCrops = [...crops.map(c => ({ name: c.name, area: c.landArea, yield: c.expectedYield || 0, farmer: 'user' }))];
    
    defaultVillageCrops.forEach(d => {
      combinedCrops.push(d);
    });

    combinedCrops.forEach(c => {
      if (!cropTotals[c.name]) {
        cropTotals[c.name] = { area: 0, yield: 0, farmers: new Set(), count: 0 };
      }
      cropTotals[c.name].area += c.area;
      cropTotals[c.name].yield += c.yield;
      cropTotals[c.name].farmers.add(c.farmer);
      cropTotals[c.name].count += 1;
    });

    const totalArea = Object.values(cropTotals).reduce((sum, val) => sum + val.area, 0);
    const uniqueFarmers = new Set(combinedCrops.map(c => c.farmer)).size;
    const uniqueVarieties = Object.keys(cropTotals).length;

    // Build distribution array
    const distribution = Object.keys(cropTotals).map(name => {
      const area = cropTotals[name].area;
      const pct = totalArea > 0 ? (area / totalArea) * 100 : 0;
      const farmersCount = cropTotals[name].farmers.size;
      const expectedYield = cropTotals[name].yield;

      // Status determined by percentage
      let status = 'Normal';
      if (pct >= 50) {
        status = `Oversupply · ${Math.round(pct)}%`;
      } else if (pct >= 30) {
        status = `High Production · ${Math.round(pct)}%`;
      } else {
        status = `Optimal · ${Math.round(pct)}%`;
      }

      return {
        name,
        area,
        percentage: pct,
        farmers: farmersCount,
        yield: expectedYield,
        status
      };
    }).sort((a, b) => b.area - a.area);

    // Generate dynamic advisory based on crop concentration
    let advisory = '• All crops are in healthy balance. Consider maintaining crop rotation for soil preservation.';
    const dominantCrop = distribution[0];
    if (dominantCrop && dominantCrop.percentage >= 50) {
      advisory = `• ${dominantCrop.name}: ${Math.round(dominantCrop.percentage)}% of village area – consider diversifying to reduce oversupply risk.\nAdvisory only — final choice is yours.`;
    }

    setVillageStats({
      totalArea,
      activeFarmers: uniqueFarmers,
      varieties: uniqueVarieties,
      advisory,
      distribution
    });

    // Mandal dashboard stats calculation
    const mandalDistribution = distribution.map(d => {
      const mandalArea = d.area * 4.5;
      const mandalYield = d.yield * 4.5;
      const mandalFarmers = d.farmers * 4;
      
      let status = 'Normal';
      if (d.percentage >= 50) {
        status = `Oversupply · ${Math.round(d.percentage)}%`;
      } else if (d.percentage >= 30) {
        status = `High Production · ${Math.round(d.percentage)}%`;
      } else {
        status = `Optimal · ${Math.round(d.percentage)}%`;
      }

      return {
        name: d.name,
        area: Math.round(mandalArea * 10) / 10,
        percentage: d.percentage,
        farmers: mandalFarmers,
        yield: Math.round(mandalYield),
        status
      };
    });

    let mandalAdvisory = '• Mandal crops are balanced. Weather forecast shows favorable rains for harvesting.';
    if (dominantCrop && dominantCrop.percentage >= 50) {
      mandalAdvisory = `• ${dominantCrop.name}: ${Math.round(dominantCrop.percentage)}% of mandal area – heavy concentration across villages, coordinate diversification.\nCoordinated planning across villages reduces glut risk.`;
    }

    setMandalStats({
      totalArea: Math.round(totalArea * 4.5 * 10) / 10,
      activeFarmers: uniqueFarmers * 4,
      villagesCount: 5,
      advisory: mandalAdvisory,
      distribution: mandalDistribution
    });

  }, [crops]);

  return (
    <AppContext.Provider
      value={{
        isLoggedIn,
        phoneNumber,
        userName,
        userRole,
        setPhoneNumber,
        login,
        logout,
        crops,
        addCropPlan,
        villageStats,
        mandalStats
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
