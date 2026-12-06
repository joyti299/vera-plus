import React, { useState, useEffect } from 'react';
import {
  Shield,
  ShieldAlert,
  ShieldCheck,
  MapPin,
  Navigation,
  Users,
  Phone,
  Bell,
  Settings,
  User,
  Home,
  Clock,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Check,
  X,
  Plus,
  Search,
  Star,
  AlertTriangle,
  Radio,
  BatteryCharging,
  Wifi,
  Lock,
  Heart,
  LogOut,
  Copy,
  Volume2,
  Sparkles,
  Compass,
  Building2,
  Footprints,
  Train,
  Car,
  CheckCircle2,
  Globe,
  RotateCcw,
  Layers,
  ArrowRight,
  MessageSquare,
  Bluetooth, Camera, CalendarDays, Activity, Siren, HeartPulse, Smartphone,
} from 'lucide-react';

// ============================================================================
// DESIGN TOKENS & CONSTANTS
// ============================================================================
const COLORS = {
  primaryPink: '#FF6B00',
  primaryBlack: '#171717',
  lightPink: '#FFF0E2',
  white: '#FFFFFF',
  bgOffWhite: '#FFF9EC',
  textMuted: '#666666',
  borderSubtle: '#EBDDCB',
};

const ALL_SCREENS = [
  { id: 'splash', num: '01', name: 'Splash Screen', group: 'Auth & Intro' },
  { id: 'welcome', num: '02', name: 'Welcome Screen', group: 'Auth & Intro' },
  { id: 'onboarding', num: '03', name: 'Onboarding (3 Slides)', group: 'Auth & Intro' },
  { id: 'signup', num: '04', name: 'Sign Up', group: 'Auth & Intro' },
  { id: 'login', num: '05', name: 'Login', group: 'Auth & Intro' },
  { id: 'forgot_password', num: '06', name: 'Forgot Password', group: 'Auth & Intro' },
  { id: 'home', num: '07', name: 'Main Home Dashboard', group: 'Core Safety' },
  { id: 'sos', num: '08', name: 'Emergency SOS', group: 'Core Safety' },
  { id: 'sos_confirm', num: '09', name: 'SOS Confirmation', group: 'Core Safety' },
  { id: 'live_location', num: '10', name: 'Live Location Sharing', group: 'Core Safety' },
  { id: 'journey', num: '11', name: 'Journey Safety', group: 'Core Safety' },
  { id: 'contacts', num: '12', name: 'Trusted Contacts', group: 'Network & Services' },
  { id: 'add_contact', num: '13', name: 'Add Contact', group: 'Network & Services' },
  { id: 'nearby', num: '14', name: 'Nearby Emergency Services', group: 'Network & Services' },
  { id: 'activity', num: '15', name: 'Activity History', group: 'Account & Logs' },
  { id: 'profile', num: '16', name: 'User Profile', group: 'Account & Logs' },
  { id: 'settings', num: '17', name: 'Settings', group: 'Account & Logs' },
  { id: 'notifications', num: '18', name: 'Notification Preferences', group: 'Account & Logs' },
  { id: 'device', num: '19', name: 'Device Connection', group: 'Devices & Detection' },
  { id: 'detection', num: '20', name: 'Fall & Accident Detection', group: 'Devices & Detection' },
];

const INITIAL_CONTACTS = [
  {
    id: 'c1',
    name: 'Elena Lin',
    relationship: 'Mother',
    phone: '+1 (555) 234-8890',
    email: 'elena.lin@familymail.com',
    isPrimary: true,
    autoShareSOS: true,
    liveShared: true,
    avatarBg: '#FFF0E2',
    initials: 'EL',
    status: 'Online • Notified',
  },
  {
    id: 'c2',
    name: 'Sarah Jenkins',
    relationship: 'Roommate',
    phone: '+1 (555) 891-4421',
    email: 'sarah.j@nyu.edu',
    isPrimary: true,
    autoShareSOS: true,
    liveShared: true,
    avatarBg: '#E8F0FE',
    initials: 'SJ',
    status: 'On Campus • 0.2 mi',
  },
  {
    id: 'c3',
    name: 'Marcus Vance',
    relationship: 'Campus RA',
    phone: '+1 (555) 402-9910',
    email: 'm.vance@nyu.edu',
    isPrimary: false,
    autoShareSOS: true,
    liveShared: false,
    avatarBg: '#F3E8FF',
    initials: 'MV',
    status: 'On Duty • Oakwood Hall',
  },
];

const INITIAL_ACTIVITIES = [
  {
    id: 'a1',
    type: 'journey',
    title: 'Safe Journey Completed',
    subtitle: 'Bobst Library → Oakwood Dorms',
    timestamp: 'Yesterday, 10:42 PM',
    status: 'Arrived Safely',
    details: 'Walking mode • 14 mins duration • Verified arrival check-in sent to Elena Lin & Sarah Jenkins.',
  },
  {
    id: 'a2',
    type: 'location',
    title: 'Live Location Session',
    subtitle: 'Shared with 2 Trusted Contacts',
    timestamp: 'Nov 28, 7:15 PM',
    status: 'Completed (1 hr)',
    details: 'Evening commute from Washington Sq Park to Apartment 4B. Battery remained above 78%.',
  },
  {
    id: 'a3',
    type: 'sos',
    title: 'SOS Drill & System Check',
    subtitle: 'Simulated Emergency Test',
    timestamp: 'Nov 24, 3:20 PM',
    status: 'Resolved • Safe',
    details: 'Simulated SOS dispatch test verified GPS lock (40.7295° N, 73.9965° W) and contact ping latency (<1.2s).',
  },
  {
    id: 'a4',
    type: 'journey',
    title: 'Safe Journey Completed',
    subtitle: 'Penn Station → Washington Sq',
    timestamp: 'Nov 21, 8:55 PM',
    status: 'Arrived Safely',
    details: 'Subway / Transit mode • 22 mins duration • Auto-ended upon entering Campus Safe Zone.',
  },
];

const EMERGENCY_SERVICES = [
  {
    id: 's2',
    name: 'Washington Sq Safe Haven Café',
    category: 'Safe Havens',
    distance: '0.4 mi',
    eta: '6 min walk',
    address: '112 Waverly Pl, New York',
    phone: '+1 (212) 555-0194',
    open247: true,
    coords: { x: 35, y: 55 },
  },
  {
    id: 's3',
    name: 'NYPD 6th Precinct Station',
    category: 'Police',
    distance: '0.7 mi',
    eta: '4 min drive',
    address: '233 W 10th St, New York',
    phone: '911 / (212) 741-4811',
    open247: true,
    coords: { x: 24, y: 28 },
  },
  {
    id: 's4',
    name: 'Lenox Health Greenwich ER',
    category: 'Hospitals',
    distance: '0.9 mi',
    eta: '5 min drive',
    address: '30 7th Ave, New York',
    phone: '+1 (646) 665-6000',
    open247: true,
    coords: { x: 74, y: 26 },
  },
];

// ============================================================================
// REUSABLE UI COMPONENTS
// ============================================================================

const VeraLogo = ({ size = 'md', light = false }) => {
  const sizes = {
    sm: 'w-28 h-auto',
    md: 'w-36 h-auto',
    lg: 'w-56 h-auto',
  };

  return (
    <img
      src="/vera-logo.png"
      alt="VERA+ Official Logo"
      className={`${sizes[size]} object-contain`}
    />
  );
};

const Button = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  loading = false,
  icon: Icon,
  type = 'button',
}) => {
  const base =
    'inline-flex items-center justify-center font-semibold rounded-2xl transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none select-none cursor-pointer';
  const sizeStyles = {
    sm: 'min-h-[38px] px-3.5 py-2 text-xs gap-1.5',
    md: 'min-h-[48px] px-5 py-3 text-sm gap-2',
    lg: 'min-h-[54px] px-6 py-3.5 text-base gap-2.5',
  };
  
const variants = {
  primary:
    'bg-[#FF6B00] !text-[#171717] hover:bg-[#E85D00] shadow-sm font-bold border border-[#171717]',

  pink:
    'bg-[#FF6B00] !text-[#171717] hover:bg-[#E85D00] shadow-sm font-bold border border-[#171717]',

  softPink:
    'bg-[#FFF0E2] text-[#171717] hover:bg-[#FFE2C7]',

  outline:
    'bg-white text-[#171717] border border-[#E8DDCE] hover:bg-[#FFF9EC]',

  danger:
    'bg-[#E11D48] text-white hover:bg-[#be123c] shadow-sm',

  ghost:
    'bg-transparent text-[#171717] hover:bg-[#FFF5E9]',
};


  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${base} ${sizeStyles[size]} ${variants[variant]} ${className}`}
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : (
        Icon && <Icon className="w-4 h-4 shrink-0" />
      )}
      {children}
    </button>
  );
};

const Card = ({ children, className = '', onClick, dark = false, pink = false }) => {
  
const bg = dark
  ? 'bg-[#FF6B00] text-[#171717] border-[#FF6B00]'
  : pink
  ? 'bg-[#FFF0E2] text-[#171717] border-[#FF6B00]/40'
  : 'bg-white text-[#171717] border-[#EBDDCB]';

  return (
    <div
      onClick={onClick}
      className={`rounded-[22px] border p-4 shadow-[0_4px_20px_-4px_rgba(17,17,17,0.05)] transition-all duration-200 ${bg} ${
        onClick ? 'cursor-pointer active:scale-[0.99] hover:border-[#FF6B00]' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};

const ToggleSwitch = ({ checked, onChange, label, description }) => (
  <div
    onClick={() => onChange(!checked)}
    className="flex items-center justify-between gap-3 py-2 cursor-pointer select-none min-h-[44px]"
  >
    {(label || description) && (
      <div className="flex-1">
        {label && <p className="text-sm font-semibold text-[#171717]">{label}</p>}
        {description && <p className="text-xs text-[#666666] mt-0.5 leading-relaxed">{description}</p>}
      </div>
    )}
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors duration-200 ${
        checked ? 'bg-[#FF6B00]' : 'bg-[#DED6CA]'
      }`}
    >
      <span
        className={`inline-block h-5 w-5 transform rounded-full transition-transform duration-200 ${
          
checked
  ? 'translate-x-6 bg-white shadow-md'
  : 'translate-x-1 bg-white shadow-md'

        }`}
      />
    </button>
  </div>
);

const InputField = ({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  icon: Icon,
  showPasswordToggle = false,
}) => {
  const [visible, setVisible] = useState(false);
  const inputType = showPasswordToggle ? (visible ? 'text' : 'password') : type;

  return (
    <div className="space-y-1.5">
      {label && <label className="block text-xs font-semibold text-[#171717] tracking-wide">{label}</label>}
      <div className="relative flex items-center">
        {Icon && (
          <Icon className="w-4 h-4 text-[#666666] absolute left-3.5 pointer-events-none" />
        )}
        <input
          type={inputType}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full min-h-[48px] rounded-2xl bg-white border text-sm text-[#171717] placeholder-[#999999] transition-all outline-none ${
            Icon ? 'pl-10' : 'pl-4'
          } ${showPasswordToggle ? 'pr-11' : 'pr-4'} ${
            error
              ? 'border-[#E11D48] focus:ring-2 focus:ring-[#E11D48]/20'
              : 'border-[#E8DDCE] focus:border-[#171717] focus:ring-2 focus:ring-[#FF6B00]/40'
          }`}
        />
        {showPasswordToggle && (
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            aria-label={visible ? 'Hide password' : 'Show password'}
            className="absolute right-2 p-2 text-[#666666] hover:text-[#171717] rounded-xl cursor-pointer"
          >
            {visible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>
      {error && (
        <p className="text-xs text-[#E11D48] font-medium flex items-center gap-1">
          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
};

const TopHeader = ({ title, subtitle, onBack, rightAction, dark = false }) => (
  <div
    className={`px-5 pt-2 pb-3 flex items-center justify-between gap-2 shrink-0 ${
      dark ? 'text-white' : 'text-[#171717]'
    }`}
  >
    <div className="flex items-center gap-2.5 min-w-0">
      {onBack && (
        <button
          onClick={onBack}
          aria-label="Go back"
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
            dark
              ? 'bg-white/10 hover:bg-white/20 text-white'
              : 'bg-white border border-[#EBDDCB] hover:bg-[#FFF0E2]/60 text-[#171717]'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      )}
      <div className="min-w-0">
        <h1 className="text-lg font-bold tracking-tight truncate">{title}</h1>
        {subtitle && (
          <p className={`text-xs truncate ${dark ? 'text-white/65' : 'text-[#666666]'}`}>
            {subtitle}
          </p>
        )}
      </div>
    </div>
    {rightAction && <div className="shrink-0">{rightAction}</div>}
  </div>
);

const BottomNav = ({ activeScreen, onNavigate, sosActive }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'journey', label: 'Journey', icon: Navigation },
    { id: 'sos', label: 'SOS', icon: ShieldAlert, isCenter: true },
    { id: 'nearby', label: 'Nearby', icon: MapPin },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="bg-white/95 backdrop-blur-md border-t border-[#EBDDCB] px-3 pt-2 pb-5 shrink-0 z-20">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            activeScreen === item.id ||
            (item.id === 'nearby' && activeScreen === 'nearby') ||
            (item.id === 'profile' &&
              ['settings', 'notifications', 'activity'].includes(activeScreen));

          if (item.isCenter) {
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(sosActive ? 'sos_confirm' : 'sos')}
                className="relative -mt-6 flex flex-col items-center group cursor-pointer"
                aria-label="Emergency SOS"
              >
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform duration-200 group-active:scale-95 border-4 border-white ${
                    sosActive ? 'bg-[#E11D48] animate-[pulse_4s_ease-in-out_infinite]' : 'bg-[#FF6B00]'
                  }`}
                >
                  <Icon
                    className="w-6 h-6"
                    style={{ color: '#FFFFFF' }}
                  />
                </div>
                <span className="text-[10px] font-bold mt-1 text-[#171717]">
                  {sosActive ? 'ACTIVE' : 'SOS'}
                </span>
              </button>
            );
          }

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`min-w-[54px] min-h-[44px] flex flex-col items-center justify-center rounded-xl transition-colors cursor-pointer ${
                isActive ? 'text-[#171717]' : 'text-[#777777] hover:text-[#171717]'
              }`}
            >
              <div
                className={`px-3 py-1 rounded-full transition-colors ${
                  isActive ? 'bg-[#FFF0E2]' : 'bg-transparent'
                }`}
              >
                <Icon
                  className="w-5 h-5"
                  strokeWidth={isActive ? 2.4 : 1.9}
                  style={{ color: isActive ? '#171717' : undefined }}
                />
              </div>
              <span className={`text-[10px] mt-0.5 ${isActive ? 'font-bold' : 'font-medium'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

// Stylized Interactive City/Campus Map Component
const SimulatedMap = ({
  mode = 'campus',
  dark = false,
  showRoute = false,
  pins = [],
  activePinId = null,
  onSelectPin = null,
  heightClass = 'h-48',
  incidents = [],
}) => {
  return (
    <div
      className={`relative w-full ${heightClass} rounded-[20px] overflow-hidden border select-none ${
        dark ? 'bg-[#181818] border-[#303030]' : 'bg-[#F7F1E8] border-[#E8DDCE]'
      }`}
    >
      {/* Vector Street & Campus Grid */}
      <svg className="w-full h-full" viewBox="0 0 360 220" preserveAspectRatio="none">
        <rect
          x="130"
          y="75"
          width="95"
          height="65"
          rx="14"
          fill={dark ? '#1F2E28' : '#E3F3EA'}
        />
        <text
          x="177"
          y="111"
          textAnchor="middle"
          fontSize="8"
          fontWeight="600"
          fill={dark ? '#6EE7B7' : '#2E7D5B'}
          opacity="0.8"
        >
          CAMPUS SAFE ZONE
        </text>

        <g stroke={dark ? '#292929' : '#FFFFFF'} strokeWidth="7" fill="none">
          <path d="M 0 50 L 360 50" />
          <path d="M 0 160 L 360 160" />
          <path d="M 95 0 L 95 220" />
          <path d="M 265 0 L 265 220" />
          <path d="M 0 110 L 130 110" />
          <path d="M 225 110 L 360 110" />
        </g>

        <path
          d="M 95 160 L 95 110 L 177 110 L 265 110 L 265 50"
          stroke={COLORS.primaryPink}
          strokeWidth={showRoute ? '4' : '2.5'}
          strokeDasharray={showRoute ? 'none' : '5 5'}
          fill="none"
          opacity={showRoute ? '0.95' : '0.55'}
        />

        {showRoute && (
          <>
            <circle cx="95" cy="160" r="6" fill="#171717" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="265" cy="50" r="7" fill="#FF6B00" stroke="#171717" strokeWidth="2" />
          </>
        )}
      </svg>

      {/* Safe Zone Radar Ring around User */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <div
          className="w-28 h-28 rounded-full animate-ping opacity-20"
          style={{ backgroundColor: COLORS.primaryPink }}
        />
      </div>

      {/* User Live Position Marker */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
        <div className="px-2 py-0.5 rounded-full bg-[#FF6B00] text-white text-[9px] font-bold mb-1 shadow">
          Maya (You)
        </div>
        <div className="w-5 h-5 rounded-full bg-[#FF6B00] border-[3px] border-[#171717] shadow-md" />
      </div>

      {/* Nearby Service Pins */}
      {pins.map((pin) => {
        const isSelected = activePinId === pin.id;
        return (
          <button
            key={pin.id}
            type="button"
            onClick={() => onSelectPin && onSelectPin(pin)}
            style={{ left: `${pin.coords.x}%`, top: `${pin.coords.y}%` }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 px-2 py-1 rounded-full text-[9px] font-bold shadow-md transition-transform cursor-pointer flex items-center gap-1 ${
              isSelected
                ? 'bg-[#FF6B00] text-white scale-110 ring-2 ring-[#FF6B00]'
                : 'bg-white text-[#171717] border border-[#E8DDCE]'
            }`}
          >
            <MapPin className="w-2.5 h-2.5 shrink-0" />
            <span className="max-w-[72px] truncate">{pin.name.split(' ')[0]}</span>
          </button>
        );
      })}

      {incidents.map((incident, index) => (
        <button key={incident.id} type="button" title={`${incident.category}: ${incident.description}`} onClick={() => onSelectPin && onSelectPin(incident)}
          className="absolute z-10 w-7 h-7 bg-[#E11D48] text-white rounded-full flex items-center justify-center border-2 border-white shadow-lg"
          style={{ left: `${incident.x}%`, top: `${incident.y}%` }} aria-label={`Reported incident: ${incident.category}`}>
          <AlertTriangle className="w-4 h-4" />
        </button>
      ))}
      {/* Simulated GPS Telemetry Pill */}
      <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none">
        <span
          className={`px-2.5 py-1 rounded-full text-[10px] font-semibold backdrop-blur-md ${
            dark ? 'bg-black/70 text-white' : 'bg-white/90 text-[#171717]'
          } shadow-sm`}
        >
          40.7295° N, 73.9965° W • Simulated GPS
        </span>
        <span className="px-2 py-1 rounded-full text-[10px] font-bold bg-[#FF6B00] text-white">
          {mode === 'journey' ? 'Route Locked' : 'Safe Zone'}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN APPLICATION
// ============================================================================
export default function App() {
  const [screen, setScreen] = useState('splash');
  const [history, setHistory] = useState([]);
  const [onboardingStep, setOnboardingStep] = useState(0);

  const [user, setUser] = useState({
    name: 'Maya Lin',
    university: 'New York University (NYU)',
    city: 'New York, NY',
    email: 'maya.lin@nyu.edu',
    bloodType: 'O+',
    dob: '2002-05-16',
    photo: '',
    medicalConditions: 'Not provided',
    currentMedication: 'Not provided',
    surgeries: 'Not provided',
    disabilities: 'Not provided',
    allergies: 'Penicillin',
    emergencyNote: 'International student • Dormitory: Oakwood Hall Rm 4B',
  });

  const [deviceConnected, setDeviceConnected] = useState(false);
  const [lastDeviceLinked, setLastDeviceLinked] = useState('Never linked');
  const [fallDetectionOn, setFallDetectionOn] = useState(false);
  const [accidentDetectionOn, setAccidentDetectionOn] = useState(false);
  const [detectionAlert, setDetectionAlert] = useState(null);
  const [detectionSeconds, setDetectionSeconds] = useState(15);
  // Prototype-only detection countdown; no calls or messages are sent.
  useEffect(() => {
    if (!detectionAlert) return;
    if (detectionSeconds <= 0) {
      setDetectionAlert(null);
      setSosActive(true);
      logActivity('sos', 'Detection Escalation (Demo)',
        `${detectionAlert} detected • No response`, 'Active Alert (Simulated)',
        'Simulated escalation after the detection countdown. No emergency services or contacts were notified.');
      navigate('sos_confirm');
      return;
    }
    const timer = setTimeout(() => setDetectionSeconds((n) => n - 1), 1000);
    return () => clearTimeout(timer);
  }, [detectionAlert, detectionSeconds]);

  const startDetectionDemo = (kind) => {
    setDetectionSeconds(15);
    setDetectionAlert(kind);
  };

  const [incidentCategory, setIncidentCategory] = useState('Unsafe Area');
  const [incidentDescription, setIncidentDescription] = useState('');
  const [incidentReports, setIncidentReports] = useState([]);
  const [showIncidentForm, setShowIncidentForm] = useState(false);
  const [contacts, setContacts] = useState(INITIAL_CONTACTS);
  const [activities, setActivities] = useState(INITIAL_ACTIVITIES);

  const [isLiveSharing, setIsLiveSharing] = useState(true);
  const [shareDuration, setShareDuration] = useState('1 hr');

  const [journeyOrigin, setJourneyOrigin] = useState('Bobst Library');
  const [journeyDest, setJourneyDest] = useState('Oakwood Dorms');
  const [transportMode, setTransportMode] = useState('Walking');
  const [etaMinutes, setEtaMinutes] = useState(15);
  const [activeJourney, setActiveJourney] = useState(null);

  const [sosActive, setSosActive] = useState(false);
  const [sosWaitingSeconds, setSosWaitingSeconds] = useState(0);
  const [sosAcknowledged, setSosAcknowledged] = useState(false);
  useEffect(() => {
    if (!sosActive || sosAcknowledged) return;
    const timer = setInterval(() => setSosWaitingSeconds((n) => n + 1), 1000);
    return () => clearInterval(timer);
  }, [sosActive, sosAcknowledged]);
  const [sosLoudAlarm, setSosLoudAlarm] = useState(true);
  const [sosShareAudio, setSosShareAudio] = useState(true);
  const [sosNotifyContacts, setSosNotifyContacts] = useState(true);

  const [settingsState, setSettingsState] = useState({
    shakeToSOS: true,
    silentSOS: false,
    biometricLock: true,
    autoRecordAudio: true,
    darkMap: false,
    language: 'English (US)',
  });

  const [notifState, setNotifState] = useState({
    pushAlerts: true,
    smsFallback: true,
    journeyReminders: true,
    contactArrivals: true,
    lowBatteryWarn: true,
    quietHours: '11:30 PM – 7:00 AM',
  });

  const [toast, setToast] = useState(null);
  const [showFlowDrawer, setShowFlowDrawer] = useState(true);
  const [selectedActivityModal, setSelectedActivityModal] = useState(null);
  const [simulatedCallModal, setSimulatedCallModal] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3200);
  };

  const navigate = (nextScreen, resetStack = false) => {
    if (nextScreen === screen) return;
    if (resetStack) {
      setHistory([]);
    } else {
      setHistory((prev) => [...prev, screen]);
    }
    setScreen(nextScreen);
  };

  const goBack = () => {
    if (history.length > 0) {
      const prev = history[history.length - 1];
      setHistory((h) => h.slice(0, -1));
      setScreen(prev);
    } else {
      navigate('home', true);
    }
  };

  useEffect(() => {
    if (screen === 'splash') {
      const timer = setTimeout(() => {
        navigate('welcome', true);
      }, 2200);
      return () => clearTimeout(timer);
    }
  }, [screen]);

  useEffect(() => {
    if (!activeJourney) return;
    const interval = setInterval(() => {
      setActiveJourney((prev) => {
        if (!prev) return null;
        if (prev.secondsLeft <= 1) {
          return { ...prev, secondsLeft: 0 };
        }
        return { ...prev, secondsLeft: prev.secondsLeft - 1 };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [activeJourney]);

  const logActivity = (type, title, subtitle, status, details) => {
    const newItem = {
      id: `act_${Date.now()}`,
      type,
      title,
      subtitle,
      timestamp: 'Just now',
      status,
      details,
    };
    setActivities((prev) => [newItem, ...prev]);
  };

  const resetPrototype = () => {
    setContacts(INITIAL_CONTACTS);
    setActivities(INITIAL_ACTIVITIES);
    setActiveJourney(null);
    setSosActive(false);
    setSosWaitingSeconds(0);
    setSosAcknowledged(false);
    setDeviceConnected(false);
    setLastDeviceLinked('Never linked');
    setFallDetectionOn(false);
    setAccidentDetectionOn(false);
    setDetectionAlert(null);
    setIncidentReports([]);
    setShowIncidentForm(false);
    setIsLiveSharing(true);
    showToast('Prototype demo data reset to defaults');
  };

  // 1. SPLASH SCREEN
  const renderSplash = () => (
    <div className="h-full flex flex-col justify-between bg-[#FFF9EC] text-[#171717] p-8 relative overflow-hidden">
      <div
        className="absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ backgroundColor: COLORS.primaryPink }}
      />
      <div
        className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full opacity-15 blur-3xl pointer-events-none"
        style={{ backgroundColor: COLORS.primaryPink }}
      />

      <div className="pt-8 flex justify-between items-center z-10">
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/50 font-semibold">
          Personal Safety OS
        </span>
        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/20 text-white">
          v2.4 Prototype
        </span>
      </div>

      <div className="flex flex-col items-center text-center z-10 my-auto">
        <div className="relative mb-6">
          <div
            className="absolute inset-0 rounded-3xl animate-ping opacity-25"
            style={{ backgroundColor: COLORS.primaryPink }}
          />
          <VeraLogo size="lg" />
        </div>
        
        <p className="text-sm text-white/70 mt-2 max-w-[230px] leading-relaxed">
          Intelligent protection for students & independent lives.
        </p>
      </div>

      <div className="z-10 space-y-3">
        <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full animate-[pulse_1.5s_ease-in-out_infinite]"
            style={{ width: '75%', backgroundColor: COLORS.primaryPink }}
          />
        </div>
        <button
          onClick={() => navigate('welcome', true)}
          className="w-full py-2 text-xs text-white/60 hover:text-white transition-colors cursor-pointer"
        >
          Tap to enter immediately →
        </button>
      </div>
    </div>
  );

  // 2. WELCOME SCREEN
  const renderWelcome = () => (
    <div className="h-full flex flex-col justify-between bg-gradient-to-b from-[#FFF0E2] via-[#FFF9EC] to-white p-6 overflow-y-auto">
      <div className="pt-2 flex items-center justify-between">
        <VeraLogo size="sm" />
        <button
          onClick={() => navigate('home', true)}
          className="text-xs font-semibold text-[#666666] hover:text-[#171717] px-3 py-1.5 rounded-full bg-white border border-[#EBDDCB] cursor-pointer"
        >
          Skip to Demo →
        </button>
      </div>

      <div className="my-4">
        <div className="rounded-[28px] bg-[#FF6B00] p-6 text-white relative overflow-hidden shadow-lg">
          <div
            className="absolute -right-8 -top-8 w-36 h-36 rounded-full opacity-30"
            style={{ backgroundColor: COLORS.primaryPink }}
          />
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>24/7 Campus & City Companion</span>
          </div>
          <h2 className="text-2xl font-extrabold leading-tight">
            Safety that moves <span style={{ color: COLORS.primaryPink }}>with you.</span>
          </h2>
          <p className="text-xs text-white/75 mt-2.5 leading-relaxed">
            Built for university students, international travelers, and families who want calm, reliable peace of mind—anywhere in the world.
          </p>

          <div className="mt-5 p-3.5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#FF6B00] text-white flex items-center justify-center font-bold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Trusted Circle Ready</p>
                <p className="text-[11px] text-white/65">Instant SOS • Smart Journey ETA</p>
              </div>
            </div>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          </div>
        </div>
      </div>

      <div className="space-y-3 pb-2">
        <Button
          variant="primary"
          size="lg"
          className="w-full"
          icon={ArrowRight}
          onClick={() => {
            setOnboardingStep(0);
            navigate('onboarding');
          }}
        >
          Get Started
        </Button>
        <Button
          variant="outline"
          size="lg"
          className="w-full"
          onClick={() => navigate('login')}
        >
          I already have an account
        </Button>
      </div>
    </div>
  );

  // 3. ONBOARDING SCREENS
  const renderOnboarding = () => {
    const slides = [
      {
        badge: '01 • Instant Response',
        title: 'One-Tap Emergency SOS & Live Telemetry',
        desc: 'Trigger a discreet or audible SOS alert in seconds. VERA+ packages your simulated GPS coordinates, battery level, and audio snapshot for your trusted circle.',
        icon: ShieldAlert,
        cardBg: '#FFF0E2',
      },
      {
        badge: '02 • Smart Commutes',
        title: 'Journey Safety & Arrival Timers',
        desc: 'Walking back from the library late? Set your destination and ETA. Your trusted contacts get notified the moment you arrive safely.',
        icon: Navigation,
        cardBg: '#FFE2C7',
        darkCard: false,
      },
      {
        badge: '03 • Peace of Mind Abroad',
        title: 'Trusted Circle & Safe Havens',
        desc: 'Keep family back home connected without constant texting, and locate 24/7 campus security, hospitals, and verified Safe Havens nearby.',
        icon: Users,
        cardBg: '#FFF0E2',
      },
    ];

    const current = slides[onboardingStep];
    const SlideIcon = current.icon;

    return (
      <div className="h-full flex flex-col justify-between bg-[#FFF9EC] p-6">
        <div className="flex items-center justify-between pt-1">
          <button
            onClick={goBack}
            className="w-10 h-10 rounded-full bg-white border border-[#EBDDCB] flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-1.5">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setOnboardingStep(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === onboardingStep ? 'w-7 bg-[#FF6B00]' : 'w-2 bg-[#D9CFC1]'
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => navigate('signup')}
            className="text-xs font-semibold text-[#666666] hover:text-[#171717] px-2 py-1 cursor-pointer"
          >
            Skip
          </button>
        </div>

        <div className="my-auto py-4">
          <div
            className="rounded-[28px] p-7 transition-all duration-300 shadow-sm border border-[#EBDDCB]"
            style={{
              backgroundColor: current.cardBg,
              color: current.darkCard ? '#FFFFFF' : '#171717',
            }}
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-sm"
              style={{
                backgroundColor: current.darkCard ? COLORS.white : COLORS.primaryPink,
              }}
            >
              <SlideIcon
                className="w-8 h-8"
                style={{ color: current.darkCard ? COLORS.primaryPink : COLORS.white }}
              />
            </div>
            <span
              className={`inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3 ${
                current.darkCard ? 'bg-white/20 text-white' : 'bg-white text-[#171717]'
              }`}
            >
              {current.badge}
            </span>
            <h2 className="text-2xl font-extrabold leading-snug">{current.title}</h2>
            <p
              className={`text-sm mt-3 leading-relaxed ${
                current.darkCard ? 'text-white/75' : 'text-[#494949]'
              }`}
            >
              {current.desc}
            </p>
          </div>
        </div>

        <div className="space-y-2.5 pb-2">
          {onboardingStep < slides.length - 1 ? (
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              onClick={() => setOnboardingStep((s) => s + 1)}
            >
              Continue
            </Button>
          ) : (
            <Button
              variant="pink"
              size="lg"
              className="w-full"
              onClick={() => navigate('signup')}
            >
              Create Free Account
            </Button>
          )}
        </div>
      </div>
    );
  };

  // 4. SIGN UP SCREEN
  const SignUpScreen = () => {
    const [fullName, setFullName] = useState('');
    const [uniCity, setUniCity] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [agreed, setAgreed] = useState(false);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
      e.preventDefault();
      const errs = {};
      if (!fullName.trim()) errs.fullName = 'Please enter your full name';
      if (!uniCity.trim()) errs.uniCity = 'University or city is required';
      if (!email.includes('@')) errs.email = 'Enter a valid email address';
      if (password.length < 6) errs.password = 'Password must be at least 6 characters';
      if (!agreed) errs.agreed = 'Please accept the Safety & Privacy terms';

      setErrors(errs);
      if (Object.keys(errs).length > 0) return;

      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setUser((prev) => ({
          ...prev,
          name: fullName.trim(),
          university: uniCity.trim(),
          email: email.trim(),
        }));
        showToast(`Welcome to VERA+, ${fullName.split(' ')[0]}!`);
        navigate('home', true);
      }, 750);
    };

    return (
      <div className="h-full flex flex-col bg-[#FFFFFF]">
        <TopHeader title="Create Account" subtitle="Join the VERA+ safety network" onBack={goBack} />
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-5 pb-6 space-y-3.5">
          <InputField
            label="Full Name"
            placeholder="e.g., Maya Lin"
            value={fullName}
            onChange={setFullName}
            error={errors.fullName}
            icon={User}
          />
          <InputField
            label="University or Home City"
            placeholder="e.g., New York University"
            value={uniCity}
            onChange={setUniCity}
            error={errors.uniCity}
            icon={Building2}
          />
          <InputField
            label="Email Address"
            type="email"
            placeholder="maya.lin@university.edu"
            value={email}
            onChange={setEmail}
            error={errors.email}
            icon={MessageSquare}
          />
          <InputField
            label="Create Password"
            placeholder="Minimum 6 characters"
            value={password}
            onChange={setPassword}
            error={errors.password}
            icon={Lock}
            showPasswordToggle
          />

          <div className="pt-1">
            <label
              onClick={() => setAgreed(!agreed)}
              className="flex items-start gap-2.5 cursor-pointer select-none"
            >
              <div
                className={`w-5 h-5 rounded-md border flex items-center justify-center mt-0.5 shrink-0 transition-colors ${
                  agreed ? 'bg-[#FF6B00] border-[#FF6B00]' : 'bg-white border-[#CFC3B3]'
                }`}
              >
                {agreed && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
              </div>
              <span className="text-xs text-[#494949] leading-relaxed">
                I agree to VERA+ Terms of Service & understand this prototype simulates emergency alerts.
              </span>
            </label>
            {errors.agreed && (
              <p className="text-xs text-[#E11D48] font-medium mt-1">{errors.agreed}</p>
            )}
          </div>

          <div className="pt-2 space-y-2.5">
            <Button type="submit" variant="primary" size="lg" className="w-full" loading={loading}>
              Create VERA+ Account
            </Button>
            <p className="text-center text-xs text-[#666666]">
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => navigate('login')}
                className="font-bold text-[#171717] underline cursor-pointer"
              >
                Log In
              </button>
            </p>
          </div>
        </form>
      </div>
    );
  };

  // 5. LOGIN SCREEN
  const LoginScreen = () => {
    const [email, setEmail] = useState('maya.lin@nyu.edu');
    const [password, setPassword] = useState('••••••••');
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const handleLogin = (e) => {
      e.preventDefault();
      const errs = {};
      if (!email.includes('@')) errs.email = 'Please enter a valid email';
      if (!password.trim()) errs.password = 'Password is required';
      setErrors(errs);
      if (Object.keys(errs).length > 0) return;

      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        showToast('Signed in to VERA+');
        navigate('home', true);
      }, 650);
    };

    return (
      <div className="h-full flex flex-col bg-[#FFFFFF]">
        <TopHeader title="Welcome Back" subtitle="Sign in to access your safety hub" onBack={goBack} />
        <form onSubmit={handleLogin} className="flex-1 overflow-y-auto px-5 pb-6 space-y-4">
          <div className="p-4 rounded-2xl bg-[#FFF0E2] border border-[#FF6B00]/40 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-[#171717]">Demo Account Pre-filled</p>
              <p className="text-[11px] text-[#494949]">Tap Sign In below to enter dashboard</p>
            </div>
            <VeraLogo size="sm" />
          </div>

          <InputField
            label="Email Address"
            type="email"
            value={email}
            onChange={setEmail}
            error={errors.email}
            icon={MessageSquare}
          />
          <InputField
            label="Password"
            value={password}
            onChange={setPassword}
            error={errors.password}
            icon={Lock}
            showPasswordToggle
          />

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => navigate('forgot_password')}
              className="text-xs font-semibold text-[#171717] hover:underline cursor-pointer"
            >
              Forgot Password?
            </button>
          </div>

          <Button type="submit" variant="primary" size="lg" className="w-full" loading={loading}>
            Sign In
          </Button>

          <p className="text-center text-xs text-[#666666] pt-2">
            New to VERA+?{' '}
            <button
              type="button"
              onClick={() => navigate('signup')}
              className="font-bold text-[#171717] underline cursor-pointer"
            >
              Create an account
            </button>
          </p>
        </form>
      </div>
    );
  };

  // 6. FORGOT PASSWORD SCREEN
  const ForgotPasswordScreen = () => {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [sent, setSent] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleReset = (e) => {
      e.preventDefault();
      if (!email.includes('@')) {
        setError('Please enter a valid email address');
        return;
      }
      setError('');
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setSent(true);
        showToast('Simulated password reset email sent');
      }, 650);
    };

    return (
      <div className="h-full flex flex-col bg-[#FFFFFF]">
        <TopHeader title="Reset Password" subtitle="Recover account access" onBack={goBack} />
        <div className="flex-1 px-5 pt-2 pb-6">
          {!sent ? (
            <form onSubmit={handleReset} className="space-y-4">
              <Card>
                <p className="text-xs text-[#494949] leading-relaxed">
                  Enter the email address associated with your VERA+ profile. We will send a simulated recovery link to reset your password.
                </p>
              </Card>
              <InputField
                label="Account Email"
                type="email"
                placeholder="maya.lin@nyu.edu"
                value={email}
                onChange={setEmail}
                error={error}
                icon={MessageSquare}
              />
              <Button type="submit" variant="primary" size="lg" className="w-full" loading={loading}>
                Send Recovery Link
              </Button>
            </form>
          ) : (
            <Card pink className="text-center p-6 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-[#FF6B00] text-white flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#171717]">Check Your Inbox</h3>
                <p className="text-xs text-[#494949] mt-1.5 leading-relaxed">
                  We sent a simulated password reset link to <span className="font-bold">{email}</span>.
                </p>
              </div>
              <Button variant="primary" className="w-full" onClick={() => navigate('login')}>
                Back to Login
              </Button>
            </Card>
          )}
        </div>
      </div>
    );
  };

  // 7. MAIN HOME DASHBOARD
  const renderHome = () => {
    const firstName = user.name.split(' ')[0];
    return (
      <div className="flex-1 overflow-y-auto px-5 pt-2 pb-6 space-y-4 bg-[#FFF9EC]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-[#666666] font-medium">Good evening,</p>
            <h1 className="text-xl font-extrabold text-[#171717] tracking-tight">{firstName}</h1>
          </div>
          <button
            onClick={() => navigate('notifications')}
            className="relative w-10 h-10 rounded-full bg-white border border-[#EBDDCB] flex items-center justify-center cursor-pointer hover:bg-[#FFF0E2]/50"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5 text-[#171717]" />
            <span className="w-2 h-2 rounded-full bg-[#FF6B00] absolute top-2.5 right-2.5" />
          </button>
        </div>

        <div className="flex items-center justify-between px-3.5 py-2.5 rounded-2xl bg-white border border-[#EBDDCB]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-bold text-[#171717]">Protected • Taylors Campus Zone</span>
          </div>
          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#FFF0E2] text-[#171717]">
            {contacts.length} Active
          </span>
        </div>

        
{sosActive && (
  <div
    onClick={() => navigate('sos_confirm')}
    className="rounded-[22px] border border-[#BE123C] bg-[#E11D48] p-4 shadow-sm cursor-pointer animate-[pulse_8s_ease-in-out_infinite]"
  >
    <div className="flex items-center justify-between text-white">
      <div className="flex items-center gap-3">
        <ShieldAlert className="w-6 h-6 shrink-0" />

        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider">
            SOS Alert Active
          </p>

          <p className="text-[11px] text-white/90">
            Tap to view live dispatch & check-ins
          </p>
        </div>
      </div>

      <ChevronRight className="w-5 h-5" />
    </div>
  </div>
)}


        {activeJourney && !sosActive && (
          <Card onClick={() => navigate('journey')} pink>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FF6B00] text-white flex items-center justify-center">
                  <Navigation className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#171717]">
                    Active Journey → {activeJourney.dest}
                  </p>
                  <p className="text-[11px] text-[#494949]">
                    ETA {Math.ceil(activeJourney.secondsLeft / 60)} min remaining • Tap to manage
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#171717]" />
            </div>
          </Card>
        )}

        <Card dark onClick={() => navigate(sosActive ? 'sos_confirm' : 'sos')} className="relative overflow-hidden p-5">
          <div
            className="absolute -right-10 -bottom-10 w-36 h-36 rounded-full opacity-20 pointer-events-none"
            style={{ backgroundColor: COLORS.primaryPink }}
          />
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[10px] font-bold uppercase tracking-wider">
                <Radio className="w-3 h-3" /> Instant Dispatch
              </span>
              <h2 className="text-lg font-extrabold text-white">Emergency SOS</h2>
              <p className="text-xs text-white/70 leading-relaxed">
                Alert your trusted contacts & share live simulated GPS immediately.
              </p>
            </div>
            <div
              className="w-16 h-16 rounded-full flex flex-col items-center justify-center shrink-0 shadow-lg border-4 border-white/15"
              style={{
  backgroundColor: '#DC2626',
  color: '#FFFFFF',
}}
            >
              <ShieldAlert className="w-6 h-6" />
              <span className="text-[10px] font-extrabold mt-0.5">SOS</span>
            </div>
          </div>
        </Card>

        <button type="button" onClick={() => setSimulatedCallModal({ name: 'Malaysia Emergency Services (Demo)', number: '999' })} className="flex items-center justify-center gap-3 w-full rounded-2xl bg-[#B42338] text-white font-extrabold text-lg py-4 shadow-md active:scale-[0.98]" aria-label="Preview emergency call to 999">
          <Phone className="w-6 h-6" /> Call 999 Now
        </button>
        <p className="text-[10px] text-center text-[#666666] -mt-2">Demo only — tapping this button does not place a real call.</p>
        <div className="grid grid-cols-2 gap-3">
          <button onClick={() => navigate('detection')} className="rounded-2xl bg-[#FFF0E2] border border-[#EBC6A6] p-3 text-left flex items-center gap-2 font-bold text-xs text-[#171717]"><Activity className="w-5 h-5 text-[#FF6B00]" /> Fall & Accident Detection</button>
          <button onClick={() => navigate('device')} className="rounded-2xl bg-[#FFF0E2] border border-[#EBC6A6] p-3 text-left flex items-center gap-2 font-bold text-xs text-[#171717]"><Bluetooth className="w-5 h-5 text-[#FF6B00]" /> VERA+ Device</button>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#666666] mb-2.5">
            Safety Tools
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <Card onClick={() => navigate('live_location')} className="p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#FF6B00] text-white flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    isLiveSharing ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {isLiveSharing ? 'LIVE' : 'OFF'}
                </span>
              </div>
              <div>
                <p className="text-sm font-bold text-[#171717]">Live Location</p>
                <p className="text-[11px] text-[#666666] mt-0.5">
                  {isLiveSharing ? `Sharing (${shareDuration})` : 'Tap to share GPS'}
                </p>
              </div>
            </Card>

            <Card onClick={() => navigate('journey')} className="p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#FF6B00] text-white flex items-center justify-center">
                  <Navigation className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FFF0E2] text-[#171717]">
                  ETA
                </span>
              </div>
              <div>
                <p className="text-sm font-bold text-[#171717]">Journey Safety</p>
                <p className="text-[11px] text-[#666666] mt-0.5">Timed walk & check-in</p>
              </div>
            </Card>

            <Card onClick={() => navigate('contacts')} className="p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#FF6B00] text-white flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <span className="text-xs font-extrabold text-[#171717]">{contacts.length}</span>
              </div>
              <div>
                <p className="text-sm font-bold text-[#171717]">Trusted Circle</p>
                <p className="text-[11px] text-[#666666] mt-0.5">Family & campus RAs</p>
              </div>
            </Card>

          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#666666]">
              Recent Activity
            </h3>
            <button
              onClick={() => navigate('activity')}
              className="text-xs font-bold text-[#171717] hover:underline cursor-pointer"
            >
              View All
            </button>
          </div>
          <div className="space-y-2">
            {activities.slice(0, 2).map((act) => (
              <Card
                key={act.id}
                onClick={() => navigate('activity')}
                className="p-3 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#FFF0E2] text-[#171717] flex items-center justify-center shrink-0">
                    {act.type === 'journey' ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : act.type === 'sos' ? (
                      <ShieldAlert className="w-4 h-4" />
                    ) : (
                      <MapPin className="w-4 h-4" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#171717] truncate">{act.title}</p>
                    <p className="text-[11px] text-[#666666] truncate">{act.subtitle}</p>
                  </div>
                </div>
                <span className="text-[10px] font-semibold text-[#666666] shrink-0">
                  {act.timestamp.split(',')[0]}
                </span>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // 8. EMERGENCY SOS SCREEN
  const EmergencySOSScreen = () => {
    const [countdown, setCountdown] = useState(3);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
      if (paused) return;
      if (countdown <= 0) {
        triggerSOSNow();
        return;
      }
      const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
      return () => clearTimeout(timer);
    }, [countdown, paused]);

    const triggerSOSNow = () => {
      setSosWaitingSeconds(0);
      setSosAcknowledged(false);
      setSosActive(true);
      logActivity(
        'sos',
        'Emergency SOS Activated',
        `Simulated alert for ${contacts.length} Trusted Contacts`,
        'Active Alert (Simulated)',
        'Simulated emergency alert triggered with GPS coordinates (40.7295° N, 73.9965° W) and live telemetry.'
      );
      navigate('sos_confirm', true);
    };

    return (
      <div className="h-full flex flex-col justify-between bg-[#FF6B00] text-white p-5">
        <div className="flex items-center justify-between">
          <button
            onClick={goBack}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <span className="px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold">
            SIMULATED SOS TRIGGER
          </span>
          <div className="w-10" />
        </div>

        <div className="flex flex-col items-center text-center my-auto">
          <div className="relative w-44 h-44 flex items-center justify-center">
            <div
              className={`absolute inset-0 rounded-full border-4 border-[#FF6B00]/30 ${
                !paused ? 'animate-ping' : ''
              }`}
            />
            <div className="w-40 h-40 rounded-full bg-[#FF0000] border-4 border-black flex flex-col items-center justify-center shadow-2xl">
              <span className="text-5xl font-extrabold text-white">{countdown}</span>
              <span className="text-[11px] uppercase tracking-widest text-black font-bold mt-1">
                {paused ? 'Paused' : 'Seconds'}
              </span>
            </div>
          </div>

          <h2 className="text-xl font-extrabold mt-6">
            {paused ? 'SOS Countdown Paused' : 'Sending Emergency Alert...'}
          </h2>
          <p className="text-xs text-white/70 mt-1.5 max-w-[260px]">
            Your trusted contacts will receive your simulated live GPS location.
          </p>

          <div className="flex items-center gap-2.5 mt-4">
            <button
              onClick={() => setPaused(!paused)}
              className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer"
            >
              {paused ? 'Resume Timer' : 'Pause Countdown'}
            </button>
            <button
              onClick={triggerSOSNow}
              className="px-4 py-2 rounded-full bg-[#FF6B00] text-white text-xs font-extrabold cursor-pointer"
            >
              Send Immediately
            </button>
          </div>
        </div>

        <div className="space-y-2.5 bg-white/5 border border-white/10 rounded-2xl p-4">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-2 text-white/90">
              <Users className="w-4 h-4 text-[#FF6B00]" />
              Notify Trusted Circle ({contacts.length})
            </span>
            <input
              type="checkbox"
              checked={sosNotifyContacts}
              onChange={(e) => setSosNotifyContacts(e.target.checked)}
              className="accent-[#FF6B00] w-4 h-4 cursor-pointer"
            />
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-2 text-white/90">
              <Volume2 className="w-4 h-4 text-[#FF6B00]" />
              Sound Deterrent Alarm
            </span>
            <input
              type="checkbox"
              checked={sosLoudAlarm}
              onChange={(e) => setSosLoudAlarm(e.target.checked)}
              className="accent-[#FF6B00] w-4 h-4 cursor-pointer"
            />
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-2 text-white/90">
              <Radio className="w-4 h-4 text-[#FF6B00]" />
              Stream Simulated Audio & GPS
            </span>
            <input
              type="checkbox"
              checked={sosShareAudio}
              onChange={(e) => setSosShareAudio(e.target.checked)}
              className="accent-[#FF6B00] w-4 h-4 cursor-pointer"
            />
          </div>

          <Button
            variant="outline"
            className="w-full mt-2 bg-white/10 text-white border-white/20 hover:bg-white/20"
            onClick={() => navigate('home', true)}
          >
            Cancel Alert
          </Button>
        </div>
      </div>
    );
  };

  // 9. SOS CONFIRMATION SCREEN
  const SOSConfirmationScreen = () => {
    const [confirmSafeModal, setConfirmSafeModal] = useState(false);

    const resolveSOS = () => {
      setSosActive(false);
      setSosWaitingSeconds(0);
      setSosAcknowledged(false);
      setConfirmSafeModal(false);
      logActivity(
        'sos',
        'SOS Resolved — Marked Safe',
        'Simulated safety confirmation',
        'Safe • Resolved',
        'User confirmed safety PIN and ended simulated emergency session.'
      );
      showToast('Marked Safe • Demo ended');
      navigate('home', true);
    };

    return (
      <div className="h-full flex flex-col justify-between bg-[#FF6B00] text-white p-5 overflow-y-auto relative">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E11D48] text-white text-xs font-extrabold animate-pulse">
              <span className="w-2 h-2 rounded-full bg-white" />
              ALERT DISPATCHED (SIMULATED)
            </span>
            <button
              onClick={() => navigate('home')}
              className="text-xs text-white/70 hover:text-white underline cursor-pointer"
            >
              Minimize
            </button>
          </div>

          <div>
            <h1 className="text-2xl font-extrabold">Help is being notified</h1>
            <p className="text-xs text-white/70 mt-1">
              Live simulated coordinates & medical ID shared with your emergency circle.
            </p>
          </div>

          <SimulatedMap heightClass="h-36" />

          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF6B00]">
              Live Delivery Status
            </p>
            {contacts.map((c) => (
              <div
                key={c.id}
                className="p-3 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-between"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#FF6B00] text-white font-bold text-xs flex items-center justify-center">
                    {c.initials}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">{c.name}</p>
                    <p className="text-[10px] text-white/65">{c.relationship}</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-white/20 text-white">
                  {sosAcknowledged ? '✓ Acknowledged (Demo)' : 'Awaiting response (Demo)'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {sosActive && (
          <div className="rounded-2xl bg-white p-3 text-[#171717] space-y-2 border border-[#EBDDCB]">
            <p className="text-xs font-bold">Trusted contact response • Demo</p>
            {sosAcknowledged ? (
              <p className="text-xs text-emerald-700">Acknowledgement simulated. No real message was sent.</p>
            ) : sosWaitingSeconds >= 12 ? (
              <>
                <p className="text-xs text-[#B42338] font-semibold">No acknowledgement after 12 seconds (simulation). Choose backup assistance:</p>
                <div className="grid grid-cols-2 gap-2">
                  <Button size="sm" onClick={() => setSimulatedCallModal({ name: 'Emergency Services (Demo)', number: '999 (Malaysia demo)' })}>Emergency Help</Button>
                  <Button size="sm" variant="outline" onClick={() => setSimulatedCallModal({ name: 'Hospital Assistance (Demo)', number: 'Select a hospital from Nearby Help' })}>Hospital (Demo)</Button>
                </div>
              </>
            ) : (
              <p className="text-xs text-[#666666]">Waiting for simulated acknowledgement… {Math.max(0, 12 - sosWaitingSeconds)}s until backup options appear.</p>
            )}
            {!sosAcknowledged && (
              <button type="button" className="text-xs font-semibold underline" onClick={() => setSosAcknowledged(true)}>
                Simulate contact acknowledgement
              </button>
            )}
          </div>
        )}

        <div className="pt-4 space-y-2.5">
          <Button
            variant="outline"
            className="w-full !bg-[#FF002B]/90 !text-[#171717] !border !border-[#FFB1B8]/80 backdrop-blur-md shadow-[0_4px_18px_rgba(255,0,43,0.35)] hover:!bg-[#E60026] font-bold"
            icon={Phone}
            onClick={() =>
              setSimulatedCallModal({
                name: 'Emergency Services (Demo)',
                number: '999 (Malaysia demo)',
              })
            }
          >
            Simulated Call to Emergency Services
          </Button>
          <Button
            variant="outline"
            className="w-full !bg-[#FF002B] hover:!bg-[#E60026] !text-black !border !border-[#FFB1B8] backdrop-blur-md shadow-[0_4px_18px_rgba(255,0,43,0.35)] font-bold"
            icon={HeartPulse}
            onClick={() => setSimulatedCallModal({ name: 'Hospital Assistance (Demo)', number: 'Select a hospital from Nearby Help' })}
          >
            Call Hospital (Demo)
          </Button>
          <Button
            variant="pink"
            size="lg"
            className="w-full"
            icon={ShieldCheck}
            onClick={() => setConfirmSafeModal(true)}
          >
            I Am Safe — End Alert
          </Button>
        </div>

        {confirmSafeModal && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-5 z-30">
            <div className="bg-white text-[#171717] rounded-3xl p-6 w-full space-y-4 shadow-2xl">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF0E2] text-[#171717] flex items-center justify-center mx-auto">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="text-center">
                <h3 className="text-lg font-extrabold">Confirm You Are Safe</h3>
                <p className="text-xs text-[#666666] mt-1">
                  This will end the active SOS broadcast and notify your contacts that you are safe.
                </p>
              </div>
              <div className="flex gap-2.5">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setConfirmSafeModal(false)}
                >
                  Keep Active
                </Button>
                <Button variant="primary" className="flex-1" onClick={resolveSOS}>
                  Yes, I'm Safe
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // 10. LIVE LOCATION SHARING SCREEN
  const renderLiveLocation = () => {
    const toggleContactShare = (id) => {
      setContacts((prev) =>
        prev.map((c) => (c.id === id ? { ...c, liveShared: !c.liveShared } : c))
      );
    };

    const handleCopyLink = () => {
      showToast('Simulated live tracking link copied!');
      logActivity(
        'location',
        'Live Location Link Shared',
        `Duration: ${shareDuration} • Encrypted link`,
        'Shared',
        'Generated time-limited simulated tracking URL for trusted contacts.'
      );
    };

    return (
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopHeader
          title="Live Location"
          subtitle="Real-time simulated GPS beacon"
          onBack={goBack}
        />
        <div className="flex-1 overflow-y-auto px-5 pb-6 space-y-4">
          <SimulatedMap dark={settingsState.darkMap} heightClass="h-44" />

          <Card pink={isLiveSharing}>
            <ToggleSwitch
              checked={isLiveSharing}
              onChange={(val) => {
                setIsLiveSharing(val);
                showToast(val ? 'Live GPS Sharing Enabled' : 'Live GPS Sharing Paused');
              }}
              label={isLiveSharing ? 'Live Sharing Active' : 'Live Sharing Off'}
              description={
                isLiveSharing
                  ? 'Trusted contacts can view your simulated campus location.'
                  : 'Turn on to broadcast your real-time location.'
              }
            />
          </Card>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-[#666666]">
              Sharing Duration
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['1 hr', '8 hrs', 'Until I arrive'].map((dur) => (
                <button
                  key={dur}
                  onClick={() => setShareDuration(dur)}
                  className={`py-2.5 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    shareDuration === dur
                      ? 'bg-[#FF6B00] text-white border-[#FF6B00]'
                      : 'bg-white text-[#171717] border-[#E8DDCE]'
                  }`}
                >
                  {dur}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-[#666666]">
              Sharing With ({contacts.filter((c) => c.liveShared).length}/{contacts.length})
            </label>
            <Card className="space-y-3">
            <div className="flex items-center justify-between"><h3 className="font-extrabold text-sm">Trusted Contacts</h3><button onClick={() => navigate('contacts')} className="text-xs font-bold text-[#FF6B00]">Manage</button></div>
            {contacts.map(c => <div key={c.id} className="flex items-center justify-between gap-2 border-t border-[#EBDDCB] pt-3">
              <div className="min-w-0"><p className="font-bold text-sm truncate">{c.name}</p><p className="text-xs text-[#666666]">{c.relationship} • {c.phone}</p></div>
              <a href={`tel:${c.phone.replace(/[^+\d]/g,'')}`} aria-label={`Call ${c.name}`} className="w-10 h-10 rounded-xl bg-[#FF6B00] text-white flex items-center justify-center shrink-0"><Phone className="w-5 h-5" /></a>
            </div>)}
          </Card>
          <Card className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div><h3 className="font-extrabold text-sm text-[#171717]">Trusted Contacts</h3><p className="text-[11px] text-[#666666]">People to contact in an emergency</p></div>
              <button onClick={() => navigate('contacts')} className="text-xs font-bold text-[#FF6B00]">Manage</button>
            </div>
            {contacts.map((contact) => (
              <div key={contact.id} className="flex items-center gap-3 border border-[#EBDDCB] rounded-2xl p-3 bg-[#FFF9EC]">
                <div className="w-9 h-9 shrink-0 rounded-xl bg-[#F2D4B9] text-[#C75300] flex items-center justify-center text-xs font-extrabold">{contact.initials}</div>
                <div className="flex-1 min-w-0"><p className="text-xs font-bold text-[#171717] truncate">{contact.name}</p><p className="text-[11px] text-[#666666]">{contact.relationship}</p><p className="text-[11px] text-[#494949] truncate">{contact.phone}</p></div>
                <a href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`} aria-label={`Call ${contact.name}`} className="w-10 h-10 shrink-0 bg-[#FF6B00] text-white rounded-xl flex items-center justify-center"><Phone className="w-4 h-4" /></a>
              </div>
            ))}
            <Button className="w-full" variant="softPink" onClick={() => navigate('add_contact')} icon={Plus}>Add Trusted Contact</Button>
          </Card>

          <Card className="divide-y divide-[#EBDDCB] py-1">

{/* TRUSTED CONTACTS IN USER PROFILE */}
<Card className="space-y-3">
  <div className="flex items-center justify-between">
    <h3 className="text-sm font-extrabold text-[#171717]">
      Trusted Contacts
    </h3>

    <button
      onClick={() => navigate('contacts')}
      className="text-xs font-bold text-[#FF6B00]"
    >
      View All
    </button>
  </div>

  {contacts.length === 0 ? (
    <p className="text-xs text-gray-500">
      No trusted contacts added yet.
    </p>
  ) : (
    <div className="space-y-3">
      {contacts.map((contact) => (
        <div
          key={contact.id}
          className="flex items-center justify-between gap-3 rounded-2xl border border-[#FFE2C7] bg-white p-3"
        >
          <div className="min-w-0">
            <p className="text-sm font-bold text-[#171717]">
              {contact.name}
            </p>

            <p className="text-xs text-gray-500">
              {contact.relationship}
            </p>

            <p className="text-xs text-gray-600">
              {contact.phone}
            </p>
          </div>

          <a
            href={`tel:${contact.phone}`}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FF6B00] text-white"
            aria-label={`Call ${contact.name}`}
          >
            <Phone className="w-5 h-5" />
          </a>
        </div>
      ))}
    </div>
  )}

  <button
    onClick={() => navigate('add_contact')}
    className="w-full rounded-xl bg-[#FF6B00] py-3 text-sm font-bold text-white"
  >
    + Add Trusted Contact
  </button>
</Card>

              {contacts.map((contact) => (
                <div key={contact.id} className="py-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-[#171717]"
                      style={{ backgroundColor: contact.avatarBg }}
                    >
                      {contact.initials}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#171717]">{contact.name}</p>
                      <p className="text-[11px] text-[#666666]">{contact.relationship}</p>
                    </div>
                  </div>
                  <ToggleSwitch
                    checked={contact.liveShared && isLiveSharing}
                    onChange={() => toggleContactShare(contact.id)}
                  />
                </div>
              ))}
            </Card>
          </div>

          <Button
            variant="outline"
            className="w-full"
            icon={Copy}
            onClick={handleCopyLink}
          >
            Copy Simulated Tracking Link
          </Button>
        </div>
      </div>
    );
  };

  // 11. JOURNEY SAFETY SCREEN
  const renderJourney = () => {
    const startJourney = () => {
      if (!journeyDest.trim()) {
        showToast('Please enter a destination', 'error');
        return;
      }
      setActiveJourney({
        origin: journeyOrigin || 'Current Location',
        dest: journeyDest.trim(),
        mode: transportMode,
        secondsLeft: etaMinutes * 60,
      });
      showToast(`Journey started to ${journeyDest}`);
    };

    const completeJourney = () => {
      if (!activeJourney) return;
      logActivity(
        'journey',
        'Safe Journey Completed',
        `${activeJourney.origin} → ${activeJourney.dest}`,
        'Arrived Safely',
        `${activeJourney.mode} mode • Arrival verified and check-in alert sent to ${contacts.length} trusted contacts.`
      );
      setActiveJourney(null);
      showToast('Arrival confirmed! Trusted Circle notified.');
    };

    const formatSeconds = (secs) => {
      const m = Math.floor(secs / 60);
      const s = secs % 60;
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    };

    return (
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopHeader
          title="Journey Safety"
          subtitle="Smart arrival timer & route monitor"
          onBack={goBack}
        />
        <div className="flex-1 overflow-y-auto px-5 pb-6 space-y-4">
          <SimulatedMap mode="journey" showRoute heightClass="h-40" incidents={incidentReports} onSelectPin={(pin) => showToast(`${pin.category}: ${pin.description || 'Community report'} (demo)`)} />
          <Card className="space-y-3 border-[#EBC6A6]">
            <div className="flex items-center justify-between gap-2">
              <div><p className="font-bold text-sm text-[#171717]">Community Safety Reports</p><p className="text-[11px] text-[#666666]">Red markers show demo incident reports</p></div>
              <Button size="sm" onClick={() => setShowIncidentForm(!showIncidentForm)} icon={Plus}>Report</Button>
            </div>
            {showIncidentForm && <div className="space-y-2">
              <label className="text-xs font-semibold">Incident type</label>
              <select value={incidentCategory} onChange={(e) => setIncidentCategory(e.target.value)} className="w-full border border-[#EBC6A6] rounded-xl p-3 text-sm bg-white text-[#171717]">
                {['Unsafe Area', 'Harassment', 'Accident', 'Suspicious Activity', 'Road Hazard', 'Other'].map(x => <option key={x}>{x}</option>)}
              </select>
              <textarea value={incidentDescription} onChange={e => setIncidentDescription(e.target.value)} placeholder="What happened? (demo only; do not enter personal information)" className="w-full rounded-xl border border-[#EBC6A6] p-3 text-sm text-[#171717]" rows={3}/>
              <Button className="w-full" onClick={() => {
                if (!incidentDescription.trim()) { showToast('Please describe the incident', 'error'); return; }
                const i = incidentReports.length;
                setIncidentReports(prev => [{id: `incident_${Date.now()}`, category: incidentCategory, description: incidentDescription.trim(), x: 20 + (i * 17) % 62, y: 25 + (i * 19) % 52}, ...prev]);
                setIncidentDescription(''); setShowIncidentForm(false);
                showToast('Demo report added to your map (not shared online)');
              }}>Add Demo Report</Button>
            </div>}
            {incidentReports.length > 0 && <div className="space-y-2">
              <p className="text-xs text-[#B42338] font-bold">{incidentReports.length} demo incident(s) marked in red</p>
              {incidentReports.map((report) => <div key={report.id} className="flex items-start gap-2 p-3 rounded-xl bg-[#FFF7EC] border border-[#F2D4B9]">
                <MapPin className="w-4 h-4 text-[#B42338] shrink-0 mt-0.5" />
                <div className="flex-1"><p className="text-xs font-bold text-[#171717]">{report.category}</p><p className="text-xs text-[#494949] break-words">{report.description}</p><p className="text-[10px] text-[#666666] mt-1">Simulated marker • visible only in this demo</p></div>
              </div>)}
            </div>}
          </Card>

          {!activeJourney ? (
            <>
              <Card className="space-y-3">
                <InputField
                  label="Starting Point"
                  value={journeyOrigin}
                  onChange={setJourneyOrigin}
                  icon={MapPin}
                />
                <InputField
                  label="Destination"
                  placeholder="Where are you heading?"
                  value={journeyDest}
                  onChange={setJourneyDest}
                  icon={Navigation}
                />
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {['Oakwood Dorms', 'Washington Sq', 'Penn Station'].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setJourneyDest(preset)}
                      className="px-2.5 py-1 rounded-full bg-[#FFF0E2] text-[#171717] text-[11px] font-semibold hover:bg-[#FF6B00] transition-colors cursor-pointer"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </Card>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#666666]">
                  Travel Mode
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'Walking', icon: Footprints },
                    { label: 'Transit', icon: Train },
                    { label: 'Rideshare', icon: Car },
                  ].map((m) => {
                    const MIcon = m.icon;
                    const active = transportMode === m.label;
                    return (
                      <button
                        key={m.label}
                        type="button"
                        onClick={() => setTransportMode(m.label)}
                        className={`p-3 rounded-2xl border flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                          active
                            ? 'bg-[#FF6B00] text-white border-[#FF6B00]'
                            : 'bg-white text-[#171717] border-[#E8DDCE]'
                        }`}
                      >
                        <MIcon className="w-4 h-4" />
                        <span className="text-xs font-bold">{m.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#666666]">
                  Expected Arrival Timer
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[15, 30, 45].map((mins) => (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => setEtaMinutes(mins)}
                      className={`py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        etaMinutes === mins
                          ? 'bg-[#FFF0E2] text-[#171717] border-[#FF6B00]'
                          : 'bg-white text-[#666666] border-[#E8DDCE]'
                      }`}
                    >
                      {mins} mins
                    </button>
                  ))}
                </div>
              </div>

              <Button
                variant="primary"
                size="lg"
                className="w-full"
                icon={Navigation}
                onClick={startJourney}
              >
                Start Safe Journey
              </Button>
            </>
          ) : (
            <Card dark className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full bg-[#FF6B00] text-white text-[10px] font-extrabold uppercase">
                  Journey in Progress • {activeJourney.mode}
                </span>
                <span className="text-xs text-white/70">Auto-SOS if overdue</span>
              </div>

              <div className="text-center py-2">
                <p className="text-xs text-white/60">Arrival Countdown</p>
                <p className="text-4xl font-extrabold tracking-tight text-white mt-1 font-mono">
                  {formatSeconds(activeJourney.secondsLeft)}
                </p>
                <p className="text-xs text-white font-semibold mt-1">
                  {activeJourney.origin} → {activeJourney.dest}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <Button
                  variant="outline"
                  size="sm"
                  className="bg-white/10 text-white border-white/20 hover:bg-white/20"
                  onClick={() => {
                    setActiveJourney((prev) => ({
                      ...prev,
                      secondsLeft: prev.secondsLeft + 300,
                    }));
                    showToast('Added +5 mins & checked in OK');
                  }}
                >
                  +5m / Check-In OK
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => navigate('sos')}
                >
                  Trigger SOS
                </Button>
              </div>

              <Button
                variant="pink"
                size="lg"
                className="w-full"
                icon={CheckCircle2}
                onClick={completeJourney}
              >
                I've Arrived Safely
              </Button>
            </Card>
          )}
        </div>
      </div>
    );
  };

  // 12. TRUSTED CONTACTS SCREEN
  const TrustedContactsScreen = () => {
    const [query, setQuery] = useState('');

    const filtered = contacts.filter(
      (c) =>
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.relationship.toLowerCase().includes(query.toLowerCase())
    );

    const togglePrimary = (id) => {
      setContacts((prev) =>
        prev.map((c) => (c.id === id ? { ...c, isPrimary: !c.isPrimary } : c))
      );
      showToast('Updated Primary Emergency Contact status');
    };

    return (
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopHeader
          title="Trusted Circle"
          subtitle={`${contacts.length} emergency contacts configured`}
          onBack={goBack}
          rightAction={
            <button
              onClick={() => navigate('add_contact')}
              className="w-10 h-10 rounded-full bg-[#FF6B00] text-white flex items-center justify-center shadow cursor-pointer"
              aria-label="Add Contact"
            >
              <Plus className="w-5 h-5" />
            </button>
          }
        />
        <div className="flex-1 overflow-y-auto px-5 pb-6 space-y-3.5">
          <InputField
            placeholder="Search name or relationship..."
            value={query}
            onChange={setQuery}
            icon={Search}
          />

          <div className="space-y-2.5">
            {filtered.map((contact) => (
              <Card key={contact.id} className="p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center font-extrabold text-sm text-[#171717]"
                      style={{ backgroundColor: contact.avatarBg }}
                    >
                      {contact.initials}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <p className="text-sm font-bold text-[#171717]">{contact.name}</p>
                        {contact.isPrimary && (
                          <span className="px-2 py-0.5 rounded-full bg-[#FFF0E2] text-[#171717] text-[10px] font-bold">
                            Primary
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#666666]">
                        {contact.relationship} • {contact.phone}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => togglePrimary(contact.id)}
                    aria-label="Toggle primary status"
                    className="p-2 rounded-xl hover:bg-[#FFFFFF] cursor-pointer"
                  >
                    <Star
                      className="w-4 h-4"
                      fill={contact.isPrimary ? COLORS.primaryPink : 'none'}
                      style={{ color: contact.isPrimary ? COLORS.primaryPink : '#999999' }}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#EBDDCB]">
                  <span className="text-[11px] font-medium text-emerald-700">
                    ● {contact.status}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => showToast(`Simulated safety ping sent to ${contact.name}`)}
                      className="px-3 py-1.5 rounded-xl bg-[#FFF0E2] text-[#171717] text-xs font-bold hover:bg-[#FF6B00] transition-colors cursor-pointer"
                    >
                      Ping OK
                    </button>
                    <button
                      onClick={() =>
                        setSimulatedCallModal({ name: contact.name, number: contact.phone })
                      }
                      className="px-3 py-1.5 rounded-xl bg-[#FF6B00] text-white text-xs font-bold cursor-pointer"
                    >
                      Call
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <Button
            variant="outline"
            className="w-full"
            icon={Plus}
            onClick={() => navigate('add_contact')}
          >
            Add Trusted Contact
          </Button>
        </div>
      </div>
    );
  };

  // 13. ADD CONTACT SCREEN
  const AddContactScreen = () => {
    const [name, setName] = useState('');
    const [relationship, setRelationship] = useState('Friend');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [isPrimary, setIsPrimary] = useState(true);
    const [autoShareSOS, setAutoShareSOS] = useState(true);
    const [errors, setErrors] = useState({});

    const handleSave = (e) => {
      e.preventDefault();
      const errs = {};
      if (!name.trim()) errs.name = 'Contact name is required';
      if (!phone.trim() || phone.length < 7) errs.phone = 'Enter a valid phone number';
      setErrors(errs);
      if (Object.keys(errs).length > 0) return;

      const initials = name
        .trim()
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);

      const newContact = {
        id: `c_${Date.now()}`,
        name: name.trim(),
        relationship,
        phone: phone.trim(),
        email: email.trim() || 'contact@example.com',
        isPrimary,
        autoShareSOS,
        liveShared: true,
        avatarBg: '#FFF0E2',
        initials: initials || 'VC',
        status: 'Verified • Ready',
      };

      setContacts((prev) => [...prev, newContact]);
      showToast(`${name.trim()} added to Trusted Circle`);
      navigate('contacts');
    };

    return (
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopHeader
          title="Add Trusted Contact"
          subtitle="They will receive alerts during SOS"
          onBack={goBack}
        />
        <form onSubmit={handleSave} className="flex-1 overflow-y-auto px-5 pb-6 space-y-3.5">
          <InputField
            label="Full Name"
            placeholder="e.g., Chloe Park"
            value={name}
            onChange={setName}
            error={errors.name}
            icon={User}
          />

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-[#171717]">Relationship</label>
            <div className="grid grid-cols-4 gap-1.5">
              {['Mother', 'Father', 'Roommate', 'Friend'].map((rel) => (
                <button
                  key={rel}
                  type="button"
                  onClick={() => setRelationship(rel)}
                  className={`py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    relationship === rel
                      ? 'bg-[#FF6B00] text-white border-[#FF6B00]'
                      : 'bg-white text-[#171717] border-[#E8DDCE]'
                  }`}
                >
                  {rel}
                </button>
              ))}
            </div>
          </div>

          <InputField
            label="Phone Number"
            type="tel"
            placeholder="+1 (555) 987-6543"
            value={phone}
            onChange={setPhone}
            error={errors.phone}
            icon={Phone}
          />

          <InputField
            label="Email (Optional)"
            type="email"
            placeholder="chloe@example.com"
            value={email}
            onChange={setEmail}
            icon={MessageSquare}
          />

          <Card className="divide-y divide-[#EBDDCB] py-1">
            <ToggleSwitch
              checked={isPrimary}
              onChange={setIsPrimary}
              label="Primary Emergency Contact"
              description="Prioritized first during SOS dispatch"
            />
            <ToggleSwitch
              checked={autoShareSOS}
              onChange={setAutoShareSOS}
              label="Auto-Share Live GPS on SOS"
              description="Automatically send telemetry & audio link"
            />
          </Card>

          <Button type="submit" variant="primary" size="lg" className="w-full" icon={Check}>
            Save to Trusted Circle
          </Button>
        </form>
      </div>
    );
  };

  // 14. NEARBY EMERGENCY SERVICES SCREEN
  const NearbyServicesScreen = () => {
    const [category, setCategory] = useState('All');
    const [selectedService, setSelectedService] = useState(EMERGENCY_SERVICES[0]);

    const filtered =
      category === 'All'
        ? EMERGENCY_SERVICES
        : EMERGENCY_SERVICES.filter((s) => s.category === category);

    return (
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopHeader
          title="Nearby Emergency Help"
          subtitle="Verified safe havens & responders"
          onBack={goBack}
        />
        <div className="flex-1 overflow-y-auto px-5 pb-6 space-y-3.5">
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {['All', 'Safe Havens', 'Police', 'Hospitals'].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#FF6B00] text-white'
                    : 'bg-white text-[#494949] border border-[#E8DDCE]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <SimulatedMap
            pins={filtered}
            activePinId={selectedService?.id}
            onSelectPin={(pin) => setSelectedService(pin)}
            heightClass="h-40"
          />

          <div className="space-y-2.5">
            {filtered.map((srv) => {
              const isSelected = selectedService?.id === srv.id;
              return (
                <Card
                  key={srv.id}
                  onClick={() => setSelectedService(srv)}
                  className={isSelected ? 'border-[#171717] ring-1 ring-[#171717]' : ''}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="inline-block px-2 py-0.5 rounded-full bg-[#FFF0E2] text-[#171717] text-[10px] font-bold mb-1">
                        {srv.category} • {srv.distance}
                      </span>
                      <h3 className="text-sm font-bold text-[#171717]">{srv.name}</h3>
                      <p className="text-xs text-[#666666] mt-0.5">{srv.address}</p>
                    </div>
                    <span className="text-xs font-bold text-emerald-700 shrink-0">24/7</span>
                  </div>

                  <div className="flex items-center gap-2 mt-3 pt-2.5 border-t border-[#EBDDCB]">
                    <Button
                      variant="softPink"
                      size="sm"
                      className="flex-1"
                      icon={Navigation}
                      onClick={(e) => {
                        e.stopPropagation();
                        setJourneyDest(srv.name);
                        navigate('journey');
                      }}
                    >
                      Safe Route ({srv.eta})
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      icon={Phone}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSimulatedCallModal({ name: srv.name, number: srv.phone });
                      }}
                    >
                      Call
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  // 15. ACTIVITY HISTORY SCREEN
  const ActivityHistoryScreen = () => {
    const [filter, setFilter] = useState('all');

    const filtered =
      filter === 'all' ? activities : activities.filter((a) => a.type === filter);

    return (
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopHeader
          title="Activity History"
          subtitle="Audit log of journeys, shares & drills"
          onBack={goBack}
        />
        <div className="flex-1 overflow-y-auto px-5 pb-6 space-y-3.5">
          <div className="flex gap-1.5">
            {[
              { id: 'all', label: 'All' },
              { id: 'journey', label: 'Journeys' },
              { id: 'sos', label: 'SOS Logs' },
              { id: 'location', label: 'Location' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#FF6B00] text-white'
                    : 'bg-white text-[#494949] border border-[#E8DDCE]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="space-y-2.5">
            {filtered.map((item) => (
              <Card
                key={item.id}
                onClick={() => setSelectedActivityModal(item)}
                className="p-3.5 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        item.type === 'sos'
                          ? 'bg-[#FF6B00] text-white'
                          : 'bg-[#FFF0E2] text-[#171717]'
                      }`}
                    >
                      {item.type === 'journey' ? (
                        <Navigation className="w-4 h-4" />
                      ) : item.type === 'sos' ? (
                        <ShieldAlert className="w-4 h-4" />
                      ) : (
                        <MapPin className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#171717]">{item.title}</p>
                      <p className="text-[11px] text-[#666666]">{item.subtitle}</p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-[#FFFFFF] border border-[#EBDDCB] text-[10px] font-bold text-[#171717]">
                    {item.status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[10px] text-[#777777] pt-1">
                  <span>{item.timestamp}</span>
                  <span className="font-semibold text-[#171717]">Tap for details →</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // 16. USER PROFILE SCREEN
  const UserProfileScreen = () => {
    const [editingMed, setEditingMed] = useState(false);
    const [bloodType, setBloodType] = useState(user.bloodType);
    const [allergies, setAllergies] = useState(user.allergies);
    const [note, setNote] = useState(user.emergencyNote);
    const [dob, setDob] = useState(user.dob || '');
    const [conditions, setConditions] = useState(user.medicalConditions || '');
    const [medications, setMedications] = useState(user.currentMedication || '');
    const [surgeries, setSurgeries] = useState(user.surgeries || '');
    const [disabilities, setDisabilities] = useState(user.disabilities || '');
    const [photo, setPhoto] = useState(user.photo || '');
    const age = user.dob ? Math.max(0, new Date().getFullYear() - Number(user.dob.slice(0,4)) - (new Date().toISOString().slice(5,10) < user.dob.slice(5,10) ? 1 : 0)) : '—';

    const saveMedical = () => {
      setUser((prev) => ({
        ...prev,
        bloodType,
        allergies,
        emergencyNote: note,
        dob,
        medicalConditions: conditions,
        currentMedication: medications,
        surgeries,
        disabilities,
        photo,
      }));
      setEditingMed(false);
      showToast('Emergency Medical ID updated');
    };

    return (
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopHeader
          title="My Profile"
          subtitle="Emergency ID & safety preferences"
          rightAction={
            <button
              onClick={() => navigate('settings')}
              className="w-10 h-10 rounded-full bg-white border border-[#EBDDCB] flex items-center justify-center cursor-pointer"
              aria-label="Settings"
            >
              <Settings className="w-5 h-5 text-[#171717]" />
            </button>
          }
        />
        <div className="flex-1 overflow-y-auto px-5 pb-6 space-y-4">
          <Card dark className="p-5">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-2xl bg-[#FFF0E2] text-[#171717] font-extrabold text-lg flex items-center justify-center overflow-hidden">
                {user.photo ? <img src={user.photo} alt="Profile" className="w-full h-full object-cover" /> : user.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2)}
              </div>
              <div>
                <h2 className="text-base font-extrabold text-white">{user.name}</h2>
                <p className="text-xs text-[#FF6B00] font-medium">{user.university}</p>
                <p className="text-[11px] text-white/60 mt-0.5">{user.email}</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-white/10 text-center">
              <div>
                <p className="text-base font-extrabold text-white">14</p>
                <p className="text-[10px] text-white/60">Safe Journeys</p>
              </div>
              <div>
                <p className="text-base font-extrabold text-[#171717]">{contacts.length}</p>
                <p className="text-[10px] text-white/60">Trusted Circle</p>
              </div>
              <div>
                <p className="text-base font-extrabold text-emerald-400">100%</p>
                <p className="text-[10px] text-white/60">Check-In Score</p>
              </div>
            </div>
          </Card>

          <Card className="space-y-3">
            <h3 className="font-extrabold text-sm text-[#171717]">Personal Information</h3>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div><span className="text-[#666666]">Full Name</span><p className="font-bold">{user.name}</p></div>
              <div><span className="text-[#666666]">Date of Birth</span><p className="font-bold">{user.dob || 'Not provided'}</p></div>
              <div><span className="text-[#666666]">Age</span><p className="font-bold">{age}</p></div>
              <div><span className="text-[#666666]">Blood Type</span><p className="font-bold">{user.bloodType || 'Not provided'}</p></div>
            </div>
            <label className="text-xs font-semibold text-[#171717] flex items-center gap-2 cursor-pointer"><Camera className="w-4 h-4 text-[#FF6B00]" /> Upload Profile Picture
              <input type="file" accept="image/*" className="hidden" onChange={e => {const f=e.target.files?.[0]; if(f && f.size < 2_000_000){ const reader=new FileReader();reader.onload=()=>{setPhoto(reader.result);setUser(prev=>({...prev,photo:reader.result}));};reader.readAsDataURL(f);}else if(f)showToast('Choose an image smaller than 2 MB','error');}} />
            </label>
            <label className="text-xs font-semibold text-[#171717]">Date of Birth
              <input type="date" value={dob} onChange={e=>{setDob(e.target.value);setUser(prev=>({...prev,dob:e.target.value}));}} className="block w-full mt-1 rounded-xl border border-[#EBC6A6] p-2 text-[#171717]" />
            </label>
          </Card>
          <Card pink className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-[#171717]" fill={COLORS.primaryPink} />
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#171717]">
                  Emergency Medical ID
                </h3>
              </div>
              <button
                onClick={() => (editingMed ? saveMedical() : setEditingMed(true))}
                className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#FF6B00] text-white cursor-pointer"
              >
                {editingMed ? 'Save' : 'Edit'}
              </button>
            </div>

            {!editingMed ? (
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#494949]">Blood Type:</span>
                  <span className="font-bold text-[#171717]">{user.bloodType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#494949]">Allergies:</span>
                  <span className="font-bold text-[#171717]">{user.allergies}</span>
                </div>
                {[
                  ['Medical Conditions', user.medicalConditions],
                  ['Current Medication', user.currentMedication],
                  ['Major Surgeries', user.surgeries],
                  ['Disabilities', user.disabilities],
                ].map(([label, value]) => <div key={label} className="flex justify-between gap-2"><span className="text-[#494949]">{label}:</span><span className="font-bold text-right text-[#171717]">{value || 'Not provided'}</span></div>)}
                <div className="pt-1">
                  <span className="text-[#494949] block">Additional Responder Notes:</span>
                  <span className="font-semibold text-[#171717]">{user.emergencyNote}</span>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <InputField label="Blood Type" value={bloodType} onChange={setBloodType} />
                <InputField label="Allergies" value={allergies} onChange={setAllergies} />
                <InputField label="Medical Conditions" value={conditions} onChange={setConditions} />
                <InputField label="Current Medication" value={medications} onChange={setMedications} />
                <InputField label="Previous Major Surgeries" value={surgeries} onChange={setSurgeries} />
                <InputField label="Disabilities" value={disabilities} onChange={setDisabilities} />
                <InputField label="Additional Responder Notes" value={note} onChange={setNote} />
              </div>
            )}
          </Card>

          <Card className="divide-y divide-[#EBDDCB] py-1">
            {[
              { label: 'Activity History', icon: Clock, target: 'activity' },
              { label: 'VERA+ Device', icon: Bluetooth, target: 'device' },
              { label: 'Fall & Accident Detection', icon: Activity, target: 'detection' },
              { label: 'Notification Preferences', icon: Bell, target: 'notifications' },
              { label: 'Safety & App Settings', icon: Settings, target: 'settings' },
            ].map((row) => {
              const RIcon = row.icon;
              return (
                <button
                  key={row.target}
                  onClick={() => navigate(row.target)}
                  className="w-full py-3 flex items-center justify-between text-left cursor-pointer hover:opacity-80"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-[#FFFFFF] border border-[#EBDDCB] flex items-center justify-center">
                      <RIcon className="w-4 h-4 text-[#171717]" />
                    </div>
                    <span className="text-xs font-bold text-[#171717]">{row.label}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#777777]" />
                </button>
              );
            })}
          </Card>

          <Button
            variant="outline"
            className="w-full text-[#E11D48] border-[#E11D48]/30"
            icon={LogOut}
            onClick={() => {
              showToast('Signed out of VERA+');
              navigate('welcome', true);
            }}
          >
            Sign Out
          </Button>
        </div>
      </div>
    );
  };

  // 17. SETTINGS SCREEN
  const renderSettings = () => (
    <div className="flex-1 flex flex-col overflow-hidden">
      <TopHeader
        title="App & Safety Settings"
        subtitle="Customize SOS triggers & privacy"
        onBack={goBack}
      />
      <div className="flex-1 overflow-y-auto px-5 pb-6 space-y-4">
        <Card className="divide-y divide-[#EBDDCB] py-1">
          <ToggleSwitch
            checked={settingsState.shakeToSOS}
            onChange={(v) => setSettingsState((s) => ({ ...s, shakeToSOS: v }))}
            label="Shake-to-SOS Gesture"
            description="Rapidly shake phone 3 times to open SOS trigger"
          />
          <ToggleSwitch
            checked={settingsState.silentSOS}
            onChange={(v) => setSettingsState((s) => ({ ...s, silentSOS: v }))}
            label="Silent Discreet SOS Mode"
            description="Suppress loud alarm & screen flash during alert"
          />
          <ToggleSwitch
            checked={settingsState.autoRecordAudio}
            onChange={(v) => setSettingsState((s) => ({ ...s, autoRecordAudio: v }))}
            label="Auto-Capture Audio Snapshot"
            description="Record 30s encrypted ambient clip on SOS"
          />
          <ToggleSwitch
            checked={settingsState.biometricLock}
            onChange={(v) => setSettingsState((s) => ({ ...s, biometricLock: v }))}
            label="Face ID / Passcode Cancel"
            description="Require verification to cancel active SOS"
          />
          <ToggleSwitch
            checked={settingsState.darkMap}
            onChange={(v) => setSettingsState((s) => ({ ...s, darkMap: v }))}
            label="High-Contrast Dark Map"
            description="Easier night-time viewing during walks"
          />
        </Card>

        <Card className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Globe className="w-4 h-4 text-[#171717]" />
            <span className="text-xs font-bold text-[#171717]">App Language</span>
          </div>
          <select
            value={settingsState.language}
            onChange={(e) => {
              setSettingsState((s) => ({ ...s, language: e.target.value }));
              showToast(`Language set to ${e.target.value}`);
            }}
            className="text-xs font-bold bg-[#FFF0E2] text-[#171717] px-3 py-1.5 rounded-xl outline-none cursor-pointer"
          >
            <option>English (US)</option>
            <option>Español</option>
            <option>中文 (Mandarin)</option>
            <option>Français</option>
          </select>
        </Card>

        <Button
          variant="outline"
          className="w-full"
          icon={RotateCcw}
          onClick={resetPrototype}
        >
          Reset Demo Data to Defaults
        </Button>
      </div>
    </div>
  );

  // 18. NOTIFICATION PREFERENCES SCREEN
  const renderNotifications = () => (
    <div className="flex-1 flex flex-col overflow-hidden">
      <TopHeader
        title="Notifications"
        subtitle="Manage alerts & SMS fallbacks"
        onBack={goBack}
      />
      <div className="flex-1 overflow-y-auto px-5 pb-6 space-y-4">
        <Card className="divide-y divide-[#EBDDCB] py-1">
          <ToggleSwitch
            checked={notifState.pushAlerts}
            onChange={(v) => setNotifState((n) => ({ ...n, pushAlerts: v }))}
            label="Critical Safety Push Alerts"
            description="Bypass Do Not Disturb for SOS & campus advisories"
          />
          <ToggleSwitch
            checked={notifState.smsFallback}
            onChange={(v) => setNotifState((n) => ({ ...n, smsFallback: v }))}
            label="Simulated SMS Fallback"
            description="Send text message if cellular data is weak"
          />
          <ToggleSwitch
            checked={notifState.journeyReminders}
            onChange={(v) => setNotifState((n) => ({ ...n, journeyReminders: v }))}
            label="Journey Check-In Reminders"
            description="Gentle chime 3 minutes before ETA expires"
          />
          <ToggleSwitch
            checked={notifState.contactArrivals}
            onChange={(v) => setNotifState((n) => ({ ...n, contactArrivals: v }))}
            label="Trusted Circle Updates"
            description="Get notified when roommates arrive home safely"
          />
          <ToggleSwitch
            checked={notifState.lowBatteryWarn}
            onChange={(v) => setNotifState((n) => ({ ...n, lowBatteryWarn: v }))}
            label="Low Battery Broadcast (<15%)"
            description="Share last known GPS ping before phone powers off"
          />
        </Card>

        <Card pink className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-[#171717]">Quiet Hours (Non-Urgent)</p>
            <p className="text-[11px] text-[#494949]">{notifState.quietHours}</p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#FF6B00] text-white text-[10px] font-bold">
            SOS Always Active
          </span>
        </Card>
      </div>
    </div>
  );

  // 19. DEVICE CONNECTION — prototype simulation, no hardware pairing
  const renderDevice = () => (
    <div className="flex-1 flex flex-col overflow-hidden">
      <TopHeader title="VERA+ Device" subtitle="Bluetooth safety remote • prototype" onBack={goBack} />
      <div className="flex-1 overflow-y-auto px-5 pb-6 space-y-4 bg-[#FFF9EC]">
        <Card className="text-center p-6 space-y-3">
          
<div className="w-full flex items-center justify-center py-3">
  <img
    src="/vera-remote.png"
    alt="VERA+ Safety Keychain"
    className="w-44 h-44 object-contain"
  />
</div>

          <h2 className="text-lg font-extrabold">VERA+ Safety Keychain</h2>
          <p className={`text-sm font-bold ${deviceConnected ? 'text-emerald-600' : 'text-[#E11D48]'}`}>{deviceConnected ? '● Connected (simulated)' : '○ Not Connected'}</p>
          <p className="text-xs text-[#666666]">Bluetooth Low Energy • Demo connection</p>
          <Button className="w-full" onClick={() => {setDeviceConnected(v=>!v);if (!deviceConnected) setLastDeviceLinked(new Date().toLocaleString());showToast(deviceConnected ? 'Demo device disconnected' : 'Demo device connected');}}>{deviceConnected ? 'Disconnect Device' : 'Connect Demo Device'}</Button>
        </Card>
        <Card className="space-y-3 text-sm">
          <div className="flex justify-between"><span>Connection</span><strong>{deviceConnected ? 'Linked (demo)' : 'Not linked'}</strong></div>
          <div className="flex justify-between"><span>Last linked</span><strong className="text-xs">{lastDeviceLinked}</strong></div>
          <div className="flex justify-between"><span>Battery</span><strong>{deviceConnected ? '85% (demo)' : 'Unavailable'}</strong></div>
          <div className="flex justify-between"><span>Device Type</span><strong>VERA+ Remote / NFC</strong></div>
        </Card>
        <p className="text-xs text-[#666666] leading-relaxed">This is a UI simulation. It does not pair with Bluetooth hardware or read a real battery. Actual connectivity requires supported hardware and a compatible mobile runtime.</p>
      </div>
    </div>
  );

  // 20. FALL & ACCIDENT DETECTION — simulated alerts
  const renderDetection = () => (
    <div className="flex-1 flex flex-col overflow-hidden">
      <TopHeader title="Fall & Accident Detection" subtitle="Safety monitoring • simulated prototype" onBack={goBack} />
      <div className="flex-1 overflow-y-auto px-5 pb-6 space-y-4 bg-[#FFF9EC]">
        <Card className="space-y-3"><div className="flex items-center gap-3"><Activity className="text-[#FF6B00]"/><div><p className="font-extrabold">Fall Detection</p><p className="text-xs text-[#666666]">Simulated sensor-triggered alert</p></div></div>
          <ToggleSwitch checked={fallDetectionOn} onChange={setFallDetectionOn} label={fallDetectionOn ? 'Enabled (demo)' : 'Disabled'} description="Enable a simulated fall-detection scenario" />
          <Button className="w-full" disabled={!fallDetectionOn} onClick={() => startDetectionDemo('Fall')}>Simulate a Fall</Button>
        </Card>
        <Card className="space-y-3"><div className="flex items-center gap-3"><Car className="text-[#FF6B00]"/><div><p className="font-extrabold">Accident Detection</p><p className="text-xs text-[#666666]">Simulated impact-detection alert</p></div></div>
          <ToggleSwitch checked={accidentDetectionOn} onChange={setAccidentDetectionOn} label={accidentDetectionOn ? 'Enabled (demo)' : 'Disabled'} description="Enable a simulated accident-detection scenario" />
          <Button className="w-full" disabled={!accidentDetectionOn} onClick={() => startDetectionDemo('Accident')}>Simulate an Accident</Button>
        </Card>
        <p className="text-xs text-[#666666]">No real fall/accident sensing, automatic emergency call, or dispatch is active. The prototype demonstrates the confirmation and escalation screens.</p>
      </div>
    </div>
  );

  const renderCurrentScreen = () => {
    switch (screen) {
      case 'splash':
        return renderSplash();
      case 'welcome':
        return renderWelcome();
      case 'onboarding':
        return renderOnboarding();
      case 'signup':
        return <SignUpScreen />;
      case 'login':
        return <LoginScreen />;
      case 'forgot_password':
        return <ForgotPasswordScreen />;
      case 'home':
        return renderHome();
      case 'sos':
        return <EmergencySOSScreen />;
      case 'sos_confirm':
        return <SOSConfirmationScreen />;
      case 'live_location':
        return renderLiveLocation();
      case 'journey':
        return renderJourney();
      case 'contacts':
        return <TrustedContactsScreen />;
      case 'add_contact':
        return <AddContactScreen />;
      case 'nearby':
        return <NearbyServicesScreen />;
      case 'activity':
        return <ActivityHistoryScreen />;
      case 'profile':
        return <UserProfileScreen />;
      case 'settings':
        return renderSettings();
      case 'notifications':
        return renderNotifications();
      case 'device':
        return renderDevice();
      case 'detection':
        return renderDetection();
      default:
        return renderHome();
    }
  };

  const showBottomNav = [
    'home',
    'live_location',
    'journey',
    'contacts',
    'add_contact',
    'nearby',
    'activity',
    'profile',
    'settings',
    'notifications',
    'device',
    'detection',
  ].includes(screen);

  const isDarkStatusBar = ['splash', 'sos', 'sos_confirm'].includes(screen);

  return (
    <div className="min-h-screen w-full bg-[#F7F1E8] text-[#171717] flex flex-col lg:flex-row items-center justify-center p-4 lg:p-8 gap-8 font-sans">
      {/* iPHONE 14/15 PRO VIEWPORT (390 x 844) */}
      <div className="relative shrink-0">
        <div className="w-[390px] h-[844px] rounded-[54px] bg-[#171717] p-[11px] shadow-[0_30px_80px_-15px_rgba(17,17,17,0.35)] border-[3px] border-[#292929] relative">
          <div className="w-[3px] h-10 bg-[#292929] rounded-l absolute -left-[6px] top-32" />
          <div className="w-[3px] h-14 bg-[#292929] rounded-l absolute -left-[6px] top-48" />
          <div className="w-[3px] h-14 bg-[#292929] rounded-l absolute -left-[6px] top-64" />
          <div className="w-[3px] h-20 bg-[#292929] rounded-r absolute -right-[6px] top-48" />

          <div
            className={`w-full h-full rounded-[43px] overflow-hidden flex flex-col relative ${
              isDarkStatusBar ? 'bg-[#FF6B00]' : 'bg-[#FFFFFF]'
            }`}
          >
            {/* Status Bar + Dynamic Island */}
            <div
              className={`px-6 pt-3 pb-2 flex items-center justify-between text-xs font-bold shrink-0 z-30 select-none ${
                isDarkStatusBar ? 'text-white' : 'text-[#171717]'
              }`}
            >
              <span>9:41</span>
              <div className="w-[126px] h-[30px] bg-black rounded-full flex items-center justify-center gap-1.5 px-2.5 shadow-inner border border-white/10">
                <span className="w-2 h-2 rounded-full bg-[#FF6B00] animate-pulse" />
                <span className="text-[9px] font-bold tracking-wider text-white/90 uppercase">
                  SIMULATED
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Wifi className="w-3.5 h-3.5" />
                <BatteryCharging className="w-4 h-4" />
              </div>
            </div>

            <div className="flex-1 flex flex-col overflow-hidden relative">
              {renderCurrentScreen()}
            </div>

            {showBottomNav && (
              <BottomNav
                activeScreen={screen}
                onNavigate={(target) => navigate(target)}
                sosActive={sosActive}
              />
            )}

            <div
              className={`pb-2 pt-0.5 flex justify-center shrink-0 ${
                isDarkStatusBar ? 'bg-[#FF6B00]' : showBottomNav ? 'bg-white' : 'bg-[#FFFFFF]'
              }`}
            >
              <div
                className={`w-32 h-1 rounded-full ${
                  isDarkStatusBar ? 'bg-white/30' : 'bg-[#171717]/20'
                }`}
              />
            </div>

            {detectionAlert && (
              <div className="absolute inset-0 z-[70] bg-[#171717]/95 flex flex-col items-center justify-center p-5" role="alertdialog" aria-modal="true" aria-label="Fall or accident detection alert">
                <div className="w-full bg-white text-[#171717] rounded-3xl p-6 text-center space-y-4 shadow-2xl">
                  <Siren className="w-12 h-12 text-[#E11D48] mx-auto" />
                  <h2 className="text-xl font-extrabold">Possible {detectionAlert} Detected!</h2>
                  <p className="text-sm text-[#666666]">Are you okay? Please respond before the simulated SOS escalation.</p>
                  <div className="bg-[#FFF0E2] rounded-2xl p-4" role="status" aria-live="polite">
                    <p className="text-4xl font-extrabold text-[#B42338]">{detectionSeconds}s</p>
                    <p className="text-xs text-[#494949]">Until simulated SOS escalation</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button type="button" className="rounded-xl bg-emerald-600 text-white p-3 font-bold" onClick={() => {setDetectionAlert(null);logActivity('sos', 'Detection Cancelled (Demo)', 'User confirmed they are OK', 'Cancelled', 'No real notification was sent.');showToast('False alarm cancelled (demo)');}}>I'm Okay</button>
                    <button type="button" className="rounded-xl bg-[#E11D48] text-white p-3 font-bold" onClick={() => {setDetectionAlert(null);setSosWaitingSeconds(0);setSosAcknowledged(false);setSosActive(true);logActivity('sos','Detection Help Requested (Demo)',`${detectionAlert} alert`, 'Active Alert (Simulated)','User requested help from the simulated detection flow. No real notification was sent.');navigate('sos_confirm');}}>Need Help</button>
                  </div>
                  <p className="text-[11px] text-[#666666]">Prototype overlay only. It cannot appear above other apps or after the browser is closed.</p>
                </div>
              </div>
            )}

            {toast && (
              <div className="absolute top-14 left-4 right-4 z-40">
                <div className="px-4 py-3 rounded-2xl bg-[#FF6B00] text-white text-xs font-semibold shadow-xl border border-[#FF6B00]/40 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#FF6B00] shrink-0" />
                    <span>{toast.message}</span>
                  </div>
                  <button
                    onClick={() => setToast(null)}
                    className="text-white/60 hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {selectedActivityModal && (
              <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex items-end p-4 z-40">
                <div className="bg-white rounded-3xl p-5 w-full space-y-3 shadow-2xl">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FFF0E2] text-[#171717] text-[10px] font-bold uppercase">
                      {selectedActivityModal.status}
                    </span>
                    <button
                      onClick={() => setSelectedActivityModal(null)}
                      className="p-1.5 rounded-full bg-[#FFFFFF] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-[#171717]">
                      {selectedActivityModal.title}
                    </h3>
                    <p className="text-xs text-[#666666] mt-0.5">
                      {selectedActivityModal.timestamp}
                    </p>
                  </div>
                  <p className="text-xs text-[#494949] leading-relaxed bg-[#FFFFFF] p-3 rounded-2xl border border-[#EBDDCB]">
                    {selectedActivityModal.details}
                  </p>
                  <Button
                    variant="primary"
                    className="w-full"
                    onClick={() => setSelectedActivityModal(null)}
                  >
                    Close Log
                  </Button>
                </div>
              </div>
            )}

            {simulatedCallModal && (
              <div className="absolute inset-0 bg-[#171717]/95 backdrop-blur-md text-white flex flex-col items-center justify-between p-8 z-50">
                <div className="text-center pt-8">
                  <span className="px-3 py-1 rounded-full bg-white/20 text-white text-[10px] font-bold uppercase tracking-widest">
                    Simulated Voice Call
                  </span>
                  <div className="w-20 h-20 rounded-full bg-[#FF6B00] text-white flex items-center justify-center mx-auto mt-6 shadow-lg">
                    <Phone className="w-9 h-9" />
                  </div>
                  <h3 className="text-xl font-extrabold mt-4">{simulatedCallModal.name}</h3>
                  <p className="text-xs text-white/70 mt-1">{simulatedCallModal.number}</p>
                  <p className="text-xs text-emerald-400 font-semibold mt-3 animate-pulse">
                    Connecting simulated line...
                  </p>
                </div>
                <button
                  onClick={() => setSimulatedCallModal(null)}
                  className="w-16 h-16 rounded-full bg-[#E11D48] text-white flex items-center justify-center shadow-lg cursor-pointer hover:scale-105 transition-transform"
                  aria-label="End Simulated Call"
                >
                  <Phone className="w-7 h-7 rotate-[135deg]" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* FIGMA-STYLE PROTOTYPE INSPECTOR & 18-SCREEN FLOW MAP SIDEBAR */}
      <div className="w-full max-w-[440px] bg-white rounded-[28px] border border-[#E8DDCE] shadow-sm p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <VeraLogo size="sm" />
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#666666] block">
                Interactive Prototype Inspector
              </span>
            </div>
          </div>
          <button
            onClick={() => setShowFlowDrawer(!showFlowDrawer)}
            className="px-3 py-1.5 rounded-xl bg-[#FFFFFF] border border-[#EBDDCB] text-xs font-bold text-[#171717] flex items-center gap-1.5 cursor-pointer hover:bg-[#FFF0E2]/60"
          >
            <Layers className="w-3.5 h-3.5" />
            {showFlowDrawer ? 'Collapse' : 'Expand'}
          </button>
        </div>

        <div className="p-3.5 rounded-2xl bg-[#FFFFFF] border border-[#EBDDCB] space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#666666]">
              Design System Tokens
            </span>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#FFF0E2] text-[#171717]">
              390 × 844
            </span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[
              { name: 'Bright Orange', hex: '#FF6B00', darkText: false },
              { name: 'Deep Orange', hex: '#E85D00', darkText: false },
              { name: 'Soft Orange', hex: '#FFF0E2', darkText: true },
              { name: 'Pure White', hex: '#FFFFFF', darkText: true, border: true },
            ].map((token) => (
              <div
                key={token.hex}
                className={`p-2 rounded-xl text-center ${
                  token.border ? 'border border-[#E8DDCE]' : ''
                }`}
                style={{
                  backgroundColor: token.hex,
                  color: token.darkText ? '#171717' : '#FFFFFF',
                }}
              >
                <p className="text-[10px] font-extrabold">{token.hex}</p>
                <p className="text-[9px] opacity-80 truncate">{token.name}</p>
              </div>
            ))}
          </div>
        </div>

        {showFlowDrawer && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#171717]">
                18-Screen Prototype Flow Map
              </span>
              <span className="text-[11px] text-[#666666]">Click any screen to jump</span>
            </div>

            <div className="max-h-[430px] overflow-y-auto pr-1 space-y-3">
              {['Auth & Intro', 'Core Safety', 'Network & Services', 'Account & Logs'].map(
                (group) => (
                  <div key={group} className="space-y-1.5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#777777]">
                      {group}
                    </p>
                    <div className="grid grid-cols-2 gap-1.5">
                      {ALL_SCREENS.filter((s) => s.group === group).map((s) => {
                        const active = screen === s.id;
                        return (
                          <button
                            key={s.id}
                            onClick={() => {
                              if (s.id === 'onboarding') setOnboardingStep(0);
                              navigate(s.id);
                            }}
                            className={`px-3 py-2 rounded-xl text-left text-xs transition-all flex items-center gap-2 cursor-pointer border ${
                              active
                                ? 'bg-[#FF6B00] text-white border-[#FF6B00] font-bold shadow-xs'
                                : 'bg-white text-[#171717] border-[#EBDDCB] hover:border-[#FF6B00] font-medium'
                            }`}
                          >
                            <span
                              className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                                active
                                  ? 'bg-[#FF6B00] text-white font-bold'
                                  : 'bg-[#FFF0E2] text-[#171717]'
                              }`}
                            >
                              {s.num}
                            </span>
                            <span className="truncate">{s.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        )}

        <div className="pt-2 border-t border-[#EBDDCB] flex items-center justify-between text-[11px] text-[#666666]">
          <span>All GPS, SOS & calls are simulated for demo purposes.</span>
          <button
            onClick={resetPrototype}
            className="font-bold text-[#171717] hover:underline shrink-0 ml-2 cursor-pointer"
          >
            Reset Demo
          </button>
        </div>
      </div>
    </div>
  );
}