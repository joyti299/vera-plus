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
} from 'lucide-react';

// ============================================================================
// DESIGN TOKENS & CONSTANTS
// ============================================================================
const COLORS = {
  primaryPink: '#FF6B2B',
  primaryBlack: '#1E293B',
  lightPink: '#FFF3ED',
  white: '#FFFFFF',
  bgOffWhite: '#F8FAFC',
  textMuted: '#64748B',
  borderSubtle: '#E2E8F0',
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
    avatarBg: '#FFF3ED',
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
    id: 's1',
    name: 'NYU Campus Safety Command',
    category: 'Campus Security',
    distance: '0.2 mi',
    eta: '3 min walk',
    address: '561 LaGuardia Pl, New York',
    phone: '+1 (212) 998-2222',
    open247: true,
    coords: { x: 58, y: 42 },
  },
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
    sm: 'w-8 h-8 text-sm',
    md: 'w-12 h-12 text-lg',
    lg: 'w-20 h-20 text-2xl',
  };
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${sizes[size]} rounded-2xl flex items-center justify-center relative shadow-sm`}
        style={{
          backgroundColor: light ? COLORS.white : COLORS.primaryBlack,
          border: `1.5px solid ${COLORS.primaryPink}`,
        }}
      >
        <Shield
          className={size === 'lg' ? 'w-10 h-10' : size === 'md' ? 'w-6 h-6' : 'w-4 h-4'}
          style={{ color: COLORS.primaryPink }}
          strokeWidth={2.2}
        />
        <span
          className="absolute font-bold"
          style={{
            color: light ? COLORS.primaryBlack : COLORS.white,
            fontSize: size === 'lg' ? '15px' : size === 'md' ? '10px' : '8px',
            marginTop: '1px',
          }}
        >
          +
        </span>
      </div>
      {size !== 'lg' && (
        <span
          className="font-extrabold tracking-tight text-xl"
          style={{ color: light ? COLORS.white : COLORS.primaryBlack }}
        >
          VERA<span style={{ color: COLORS.primaryPink }}>+</span>
        </span>
      )}
    </div>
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
    primary: 'bg-[#1E293B] text-white hover:bg-[#334155] shadow-sm',
    pink: 'bg-[#FF6B2B] text-[#1E293B] hover:bg-[#EA571B] shadow-sm font-bold',
    softPink: 'bg-[#FFF3ED] text-[#1E293B] hover:bg-[#FFE6D8]',
    outline: 'bg-white text-[#1E293B] border border-[#CBD5E1] hover:bg-[#F8FAFC]',
    danger: 'bg-[#E11D48] text-white hover:bg-[#be123c] shadow-sm',
    ghost: 'bg-transparent text-[#475569] hover:bg-[#F1F5F9]',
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
    ? 'bg-[#1E293B] text-white border-[#334155]'
    : pink
    ? 'bg-[#FFF3ED] text-[#1E293B] border-[#FF6B2B]/40'
    : 'bg-white text-[#1E293B] border-[#E2E8F0]';

  return (
    <div
      onClick={onClick}
      className={`rounded-[22px] border p-4 shadow-[0_4px_20px_-4px_rgba(17,17,17,0.05)] transition-all duration-200 ${bg} ${
        onClick ? 'cursor-pointer active:scale-[0.99] hover:border-[#FF6B2B]' : ''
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
        {label && <p className="text-sm font-semibold text-[#1E293B]">{label}</p>}
        {description && <p className="text-xs text-[#64748B] mt-0.5 leading-relaxed">{description}</p>}
      </div>
    )}
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors duration-200 ${
        checked ? 'bg-[#1E293B]' : 'bg-[#CBD5E1]'
      }`}
    >
      <span
        className={`inline-block h-5 w-5 transform rounded-full transition-transform duration-200 ${
          checked ? 'translate-x-6 bg-[#FF6B2B]' : 'translate-x-1 bg-white shadow'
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
      {label && <label className="block text-xs font-semibold text-[#1E293B] tracking-wide">{label}</label>}
      <div className="relative flex items-center">
        {Icon && (
          <Icon className="w-4 h-4 text-[#64748B] absolute left-3.5 pointer-events-none" />
        )}
        <input
          type={inputType}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full min-h-[48px] rounded-2xl bg-white border text-sm text-[#1E293B] placeholder-[#64748B] transition-all outline-none ${
            Icon ? 'pl-10' : 'pl-4'
          } ${showPasswordToggle ? 'pr-11' : 'pr-4'} ${
            error
              ? 'border-[#E11D48] focus:ring-2 focus:ring-[#E11D48]/20'
              : 'border-[#CBD5E1] focus:border-[#1E293B] focus:ring-2 focus:ring-[#FF6B2B]/40'
          }`}
        />
        {showPasswordToggle && (
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            aria-label={visible ? 'Hide password' : 'Show password'}
            className="absolute right-2 p-2 text-[#64748B] hover:text-[#1E293B] rounded-xl cursor-pointer"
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
      dark ? 'text-white' : 'text-[#1E293B]'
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
              : 'bg-white border border-[#E2E8F0] hover:bg-[#FFF3ED]/60 text-[#1E293B]'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      )}
      <div className="min-w-0">
        <h1 className="text-lg font-bold tracking-tight truncate">{title}</h1>
        {subtitle && (
          <p className={`text-xs truncate ${dark ? 'text-white/65' : 'text-[#64748B]'}`}>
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
    { id: 'contacts', label: 'Circle', icon: Users },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="bg-white/95 backdrop-blur-md border-t border-[#E2E8F0] px-3 pt-2 pb-5 shrink-0 z-20">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            activeScreen === item.id ||
            (item.id === 'contacts' && activeScreen === 'add_contact') ||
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
                    sosActive ? 'bg-[#E11D48] animate-pulse' : 'bg-[#1E293B]'
                  }`}
                >
                  <Icon
                    className="w-6 h-6"
                    style={{ color: sosActive ? '#FFFFFF' : COLORS.primaryPink }}
                  />
                </div>
                <span className="text-[10px] font-bold mt-1 text-[#1E293B]">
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
                isActive ? 'text-[#1E293B]' : 'text-[#64748B] hover:text-[#1E293B]'
              }`}
            >
              <div
                className={`px-3 py-1 rounded-full transition-colors ${
                  isActive ? 'bg-[#FFF3ED]' : 'bg-transparent'
                }`}
              >
                <Icon
                  className="w-5 h-5"
                  strokeWidth={isActive ? 2.4 : 1.9}
                  style={{ color: isActive ? '#1E293B' : undefined }}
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
}) => {
  return (
    <div
      className={`relative w-full ${heightClass} rounded-[20px] overflow-hidden border select-none ${
        dark ? 'bg-[#172233] border-[#334155]' : 'bg-[#F1F5F9] border-[#CBD5E1]'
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

        <g stroke={dark ? '#2A2A34' : '#FFFFFF'} strokeWidth="7" fill="none">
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
            <circle cx="95" cy="160" r="6" fill="#1E293B" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="265" cy="50" r="7" fill="#FF6B2B" stroke="#1E293B" strokeWidth="2" />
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
        <div className="px-2 py-0.5 rounded-full bg-[#1E293B] text-white text-[9px] font-bold mb-1 shadow">
          Maya (You)
        </div>
        <div className="w-5 h-5 rounded-full bg-[#FF6B2B] border-[3px] border-[#1E293B] shadow-md" />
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
                ? 'bg-[#1E293B] text-[#C2410C] scale-110 ring-2 ring-[#FF6B2B]'
                : 'bg-white text-[#1E293B] border border-[#CBD5E1]'
            }`}
          >
            <MapPin className="w-2.5 h-2.5 shrink-0" />
            <span className="max-w-[72px] truncate">{pin.name.split(' ')[0]}</span>
          </button>
        );
      })}

      {/* Simulated GPS Telemetry Pill */}
      <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none">
        <span
          className={`px-2.5 py-1 rounded-full text-[10px] font-semibold backdrop-blur-md ${
            dark ? 'bg-black/70 text-white' : 'bg-white/90 text-[#1E293B]'
          } shadow-sm`}
        >
          40.7295° N, 73.9965° W • Simulated GPS
        </span>
        <span className="px-2 py-1 rounded-full text-[10px] font-bold bg-[#1E293B] text-[#C2410C]">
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
    allergies: 'Penicillin',
    emergencyNote: 'International student • Dormitory: Oakwood Hall Rm 4B',
  });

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
    setIsLiveSharing(true);
    showToast('Prototype demo data reset to defaults');
  };

  // 1. SPLASH SCREEN
  const renderSplash = () => (
    <div className="h-full flex flex-col justify-between bg-[#1E293B] text-white p-8 relative overflow-hidden">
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
        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/10 text-[#C2410C]">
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
        <h1 className="text-4xl font-extrabold tracking-tight">
          VERA<span style={{ color: COLORS.primaryPink }}>+</span>
        </h1>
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
    <div className="h-full flex flex-col justify-between bg-[#F8FAFC] p-6 overflow-y-auto">
      <div className="pt-2 flex items-center justify-between">
        <VeraLogo size="sm" />
        <button
          onClick={() => navigate('home', true)}
          className="text-xs font-semibold text-[#64748B] hover:text-[#1E293B] px-3 py-1.5 rounded-full bg-white border border-[#E2E8F0] cursor-pointer"
        >
          Skip to Demo →
        </button>
      </div>

      <div className="my-4">
        <div className="rounded-[28px] bg-[#1E293B] p-6 text-white relative overflow-hidden shadow-lg">
          <div
            className="absolute -right-8 -top-8 w-36 h-36 rounded-full opacity-30"
            style={{ backgroundColor: COLORS.primaryPink }}
          />
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#C2410C] text-xs font-semibold mb-4">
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
              <div className="w-9 h-9 rounded-xl bg-[#FF6B2B] text-[#1E293B] flex items-center justify-center font-bold">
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
        cardBg: '#FFF3ED',
      },
      {
        badge: '02 • Smart Commutes',
        title: 'Journey Safety & Arrival Timers',
        desc: 'Walking back from the library late? Set your destination and ETA. Your trusted contacts get notified the moment you arrive safely.',
        icon: Navigation,
        cardBg: '#1E293B',
        darkCard: true,
      },
      {
        badge: '03 • Peace of Mind Abroad',
        title: 'Trusted Circle & Safe Havens',
        desc: 'Keep family back home connected without constant texting, and locate 24/7 campus security, hospitals, and verified Safe Havens nearby.',
        icon: Users,
        cardBg: '#FFF3ED',
      },
    ];

    const current = slides[onboardingStep];
    const SlideIcon = current.icon;

    return (
      <div className="h-full flex flex-col justify-between bg-[#F8FAFC] p-6">
        <div className="flex items-center justify-between pt-1">
          <button
            onClick={goBack}
            className="w-10 h-10 rounded-full bg-white border border-[#E2E8F0] flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-1.5">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setOnboardingStep(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === onboardingStep ? 'w-7 bg-[#1E293B]' : 'w-2 bg-[#CBD5E1]'
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => navigate('signup')}
            className="text-xs font-semibold text-[#64748B] hover:text-[#1E293B] px-2 py-1 cursor-pointer"
          >
            Skip
          </button>
        </div>

        <div className="my-auto py-4">
          <div
            className="rounded-[28px] p-7 transition-all duration-300 shadow-sm border border-[#E2E8F0]"
            style={{
              backgroundColor: current.cardBg,
              color: current.darkCard ? '#FFFFFF' : '#1E293B',
            }}
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-sm"
              style={{
                backgroundColor: current.darkCard ? COLORS.primaryPink : COLORS.primaryBlack,
              }}
            >
              <SlideIcon
                className="w-8 h-8"
                style={{ color: current.darkCard ? COLORS.primaryBlack : COLORS.primaryPink }}
              />
            </div>
            <span
              className={`inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3 ${
                current.darkCard ? 'bg-white/10 text-[#C2410C]' : 'bg-white text-[#1E293B]'
              }`}
            >
              {current.badge}
            </span>
            <h2 className="text-2xl font-extrabold leading-snug">{current.title}</h2>
            <p
              className={`text-sm mt-3 leading-relaxed ${
                current.darkCard ? 'text-white/75' : 'text-[#475569]'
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
      <div className="h-full flex flex-col bg-[#F8FAFC]">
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
                  agreed ? 'bg-[#1E293B] border-[#1E293B]' : 'bg-white border-[#CBD5E1]'
                }`}
              >
                {agreed && <Check className="w-3.5 h-3.5 text-[#C2410C]" strokeWidth={3} />}
              </div>
              <span className="text-xs text-[#475569] leading-relaxed">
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
            <p className="text-center text-xs text-[#64748B]">
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => navigate('login')}
                className="font-bold text-[#1E293B] underline cursor-pointer"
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
      <div className="h-full flex flex-col bg-[#F8FAFC]">
        <TopHeader title="Welcome Back" subtitle="Sign in to access your safety hub" onBack={goBack} />
        <form onSubmit={handleLogin} className="flex-1 overflow-y-auto px-5 pb-6 space-y-4">
          <div className="p-4 rounded-2xl bg-[#FFF3ED] border border-[#FF6B2B]/40 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-[#1E293B]">Demo Account Pre-filled</p>
              <p className="text-[11px] text-[#475569]">Tap Sign In below to enter dashboard</p>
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
              className="text-xs font-semibold text-[#1E293B] hover:underline cursor-pointer"
            >
              Forgot Password?
            </button>
          </div>

          <Button type="submit" variant="primary" size="lg" className="w-full" loading={loading}>
            Sign In
          </Button>

          <p className="text-center text-xs text-[#64748B] pt-2">
            New to VERA+?{' '}
            <button
              type="button"
              onClick={() => navigate('signup')}
              className="font-bold text-[#1E293B] underline cursor-pointer"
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
      <div className="h-full flex flex-col bg-[#F8FAFC]">
        <TopHeader title="Reset Password" subtitle="Recover account access" onBack={goBack} />
        <div className="flex-1 px-5 pt-2 pb-6">
          {!sent ? (
            <form onSubmit={handleReset} className="space-y-4">
              <Card>
                <p className="text-xs text-[#475569] leading-relaxed">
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
              <div className="w-14 h-14 rounded-2xl bg-[#1E293B] text-[#C2410C] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#1E293B]">Check Your Inbox</h3>
                <p className="text-xs text-[#475569] mt-1.5 leading-relaxed">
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
      <div className="flex-1 overflow-y-auto px-5 pt-2 pb-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-[#64748B] font-medium">Good evening,</p>
            <h1 className="text-xl font-extrabold text-[#1E293B] tracking-tight">{firstName}</h1>
          </div>
          <button
            onClick={() => navigate('notifications')}
            className="relative w-10 h-10 rounded-full bg-white border border-[#E2E8F0] flex items-center justify-center cursor-pointer hover:bg-[#FFF3ED]/50"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5 text-[#1E293B]" />
            <span className="w-2 h-2 rounded-full bg-[#FF6B2B] absolute top-2.5 right-2.5" />
          </button>
        </div>

        <div className="flex items-center justify-between px-3.5 py-2.5 rounded-2xl bg-white border border-[#E2E8F0]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-bold text-[#1E293B]">Protected • NYU Campus Zone</span>
          </div>
          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#FFF3ED] text-[#1E293B]">
            {contacts.length} Active
          </span>
        </div>

        {sosActive && (
          <Card
            onClick={() => navigate('sos_confirm')}
            className="bg-[#E11D48] text-white border-none animate-pulse"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShieldAlert className="w-6 h-6 shrink-0" />
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider">SOS Alert Active</p>
                  <p className="text-[11px] text-white/90">Tap to view live dispatch & check-ins</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5" />
            </div>
          </Card>
        )}

        {activeJourney && !sosActive && (
          <Card onClick={() => navigate('journey')} pink>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#1E293B] text-[#C2410C] flex items-center justify-center">
                  <Navigation className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#1E293B]">
                    Active Journey → {activeJourney.dest}
                  </p>
                  <p className="text-[11px] text-[#475569]">
                    ETA {Math.ceil(activeJourney.secondsLeft / 60)} min remaining • Tap to manage
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#1E293B]" />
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
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-[#C2410C] text-[10px] font-bold uppercase tracking-wider">
                <Radio className="w-3 h-3" /> Instant Dispatch
              </span>
              <h2 className="text-lg font-extrabold text-white">Emergency SOS</h2>
              <p className="text-xs text-white/70 leading-relaxed">
                Alert your trusted contacts & share live simulated GPS immediately.
              </p>
            </div>
            <div
              className="w-16 h-16 rounded-full flex flex-col items-center justify-center shrink-0 shadow-lg border-4 border-white/15"
              style={{ backgroundColor: COLORS.primaryPink, color: COLORS.primaryBlack }}
            >
              <ShieldAlert className="w-6 h-6" />
              <span className="text-[10px] font-extrabold mt-0.5">SOS</span>
            </div>
          </div>
        </Card>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-2.5">
            Safety Tools
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <Card onClick={() => navigate('live_location')} className="p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#FFF3ED] text-[#1E293B] flex items-center justify-center">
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
                <p className="text-sm font-bold text-[#1E293B]">Live Location</p>
                <p className="text-[11px] text-[#64748B] mt-0.5">
                  {isLiveSharing ? `Sharing (${shareDuration})` : 'Tap to share GPS'}
                </p>
              </div>
            </Card>

            <Card onClick={() => navigate('journey')} className="p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#1E293B] text-[#C2410C] flex items-center justify-center">
                  <Navigation className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FFF3ED] text-[#1E293B]">
                  ETA
                </span>
              </div>
              <div>
                <p className="text-sm font-bold text-[#1E293B]">Journey Safety</p>
                <p className="text-[11px] text-[#64748B] mt-0.5">Timed walk & check-in</p>
              </div>
            </Card>

            <Card onClick={() => navigate('contacts')} className="p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#FFF3ED] text-[#1E293B] flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <span className="text-xs font-extrabold text-[#1E293B]">{contacts.length}</span>
              </div>
              <div>
                <p className="text-sm font-bold text-[#1E293B]">Trusted Circle</p>
                <p className="text-[11px] text-[#64748B] mt-0.5">Family & campus RAs</p>
              </div>
            </Card>

            <Card onClick={() => navigate('nearby')} className="p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#FFF3ED] text-[#1E293B] flex items-center justify-center">
                  <Compass className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold text-[#64748B]">0.2 mi</span>
              </div>
              <div>
                <p className="text-sm font-bold text-[#1E293B]">Nearby Help</p>
                <p className="text-[11px] text-[#64748B] mt-0.5">Police, ER & Safe Havens</p>
              </div>
            </Card>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
              Recent Activity
            </h3>
            <button
              onClick={() => navigate('activity')}
              className="text-xs font-bold text-[#1E293B] hover:underline cursor-pointer"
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
                  <div className="w-9 h-9 rounded-xl bg-[#FFF3ED] text-[#1E293B] flex items-center justify-center shrink-0">
                    {act.type === 'journey' ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : act.type === 'sos' ? (
                      <ShieldAlert className="w-4 h-4" />
                    ) : (
                      <MapPin className="w-4 h-4" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#1E293B] truncate">{act.title}</p>
                    <p className="text-[11px] text-[#64748B] truncate">{act.subtitle}</p>
                  </div>
                </div>
                <span className="text-[10px] font-semibold text-[#64748B] shrink-0">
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
      setSosActive(true);
      logActivity(
        'sos',
        'Emergency SOS Activated',
        `Dispatched to ${contacts.length} Trusted Contacts`,
        'Active Alert (Simulated)',
        'Simulated emergency alert triggered with GPS coordinates (40.7295° N, 73.9965° W) and live telemetry.'
      );
      navigate('sos_confirm', true);
    };

    return (
      <div className="h-full flex flex-col justify-between bg-[#1E293B] text-white p-5">
        <div className="flex items-center justify-between">
          <button
            onClick={goBack}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <span className="px-3 py-1 rounded-full bg-white/10 text-[#C2410C] text-xs font-bold">
            SIMULATED SOS TRIGGER
          </span>
          <div className="w-10" />
        </div>

        <div className="flex flex-col items-center text-center my-auto">
          <div className="relative w-44 h-44 flex items-center justify-center">
            <div
              className={`absolute inset-0 rounded-full border-4 border-[#FF6B2B]/30 ${
                !paused ? 'animate-ping' : ''
              }`}
            />
            <div className="w-40 h-40 rounded-full bg-[#1C1C22] border-4 border-[#FF6B2B] flex flex-col items-center justify-center shadow-2xl">
              <span className="text-5xl font-extrabold text-white">{countdown}</span>
              <span className="text-[11px] uppercase tracking-widest text-[#C2410C] font-bold mt-1">
                {paused ? 'Paused' : 'Seconds'}
              </span>
            </div>
          </div>

          <h2 className="text-xl font-extrabold mt-6">
            {paused ? 'SOS Countdown Paused' : 'Sending Emergency Alert...'}
          </h2>
          <p className="text-xs text-white/70 mt-1.5 max-w-[260px]">
            Your trusted contacts & campus security will receive your simulated live GPS location.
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
              className="px-4 py-2 rounded-full bg-[#FF6B2B] text-[#1E293B] text-xs font-extrabold cursor-pointer"
            >
              Send Immediately
            </button>
          </div>
        </div>

        <div className="space-y-2.5 bg-white/5 border border-white/10 rounded-2xl p-4">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-2 text-white/90">
              <Users className="w-4 h-4 text-[#C2410C]" />
              Notify Trusted Circle ({contacts.length})
            </span>
            <input
              type="checkbox"
              checked={sosNotifyContacts}
              onChange={(e) => setSosNotifyContacts(e.target.checked)}
              className="accent-[#FF6B2B] w-4 h-4 cursor-pointer"
            />
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-2 text-white/90">
              <Volume2 className="w-4 h-4 text-[#C2410C]" />
              Sound Deterrent Alarm
            </span>
            <input
              type="checkbox"
              checked={sosLoudAlarm}
              onChange={(e) => setSosLoudAlarm(e.target.checked)}
              className="accent-[#FF6B2B] w-4 h-4 cursor-pointer"
            />
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-2 text-white/90">
              <Radio className="w-4 h-4 text-[#C2410C]" />
              Stream Simulated Audio & GPS
            </span>
            <input
              type="checkbox"
              checked={sosShareAudio}
              onChange={(e) => setSosShareAudio(e.target.checked)}
              className="accent-[#FF6B2B] w-4 h-4 cursor-pointer"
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
      setConfirmSafeModal(false);
      logActivity(
        'sos',
        'SOS Resolved — Marked Safe',
        'All contacts notified you are safe',
        'Safe • Resolved',
        'User confirmed safety PIN and ended simulated emergency session.'
      );
      showToast('Marked Safe • Trusted Circle notified');
      navigate('home', true);
    };

    return (
      <div className="h-full flex flex-col justify-between bg-[#1E293B] text-white p-5 overflow-y-auto relative">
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

          <SimulatedMap dark heightClass="h-36" />

          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#C2410C]">
              Live Delivery Status
            </p>
            {contacts.map((c) => (
              <div
                key={c.id}
                className="p-3 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-between"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#FF6B2B] text-[#1E293B] font-bold text-xs flex items-center justify-center">
                    {c.initials}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">{c.name}</p>
                    <p className="text-[10px] text-white/65">{c.relationship}</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300">
                  ✓ GPS Received
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 space-y-2.5">
          <Button
            variant="outline"
            className="w-full bg-white/10 text-white border-white/20 hover:bg-white/20"
            icon={Phone}
            onClick={() =>
              setSimulatedCallModal({
                name: 'NYU Campus Safety Dispatch',
                number: '+1 (212) 998-2222',
              })
            }
          >
            Simulated Call to Campus Security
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
            <div className="bg-white text-[#1E293B] rounded-3xl p-6 w-full space-y-4 shadow-2xl">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF3ED] text-[#1E293B] flex items-center justify-center mx-auto">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="text-center">
                <h3 className="text-lg font-extrabold">Confirm You Are Safe</h3>
                <p className="text-xs text-[#64748B] mt-1">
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
            <label className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
              Sharing Duration
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['1 hr', '8 hrs', 'Until I arrive'].map((dur) => (
                <button
                  key={dur}
                  onClick={() => setShareDuration(dur)}
                  className={`py-2.5 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    shareDuration === dur
                      ? 'bg-[#1E293B] text-[#C2410C] border-[#1E293B]'
                      : 'bg-white text-[#1E293B] border-[#CBD5E1]'
                  }`}
                >
                  {dur}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
              Sharing With ({contacts.filter((c) => c.liveShared).length}/{contacts.length})
            </label>
            <Card className="divide-y divide-[#E2E8F0] py-1">
              {contacts.map((contact) => (
                <div key={contact.id} className="py-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-[#1E293B]"
                      style={{ backgroundColor: contact.avatarBg }}
                    >
                      {contact.initials}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#1E293B]">{contact.name}</p>
                      <p className="text-[11px] text-[#64748B]">{contact.relationship}</p>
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
          <SimulatedMap mode="journey" showRoute heightClass="h-40" />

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
                      className="px-2.5 py-1 rounded-full bg-[#FFF3ED] text-[#1E293B] text-[11px] font-semibold hover:bg-[#FF6B2B] transition-colors cursor-pointer"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </Card>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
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
                            ? 'bg-[#1E293B] text-[#C2410C] border-[#1E293B]'
                            : 'bg-white text-[#1E293B] border-[#CBD5E1]'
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
                <label className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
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
                          ? 'bg-[#FFF3ED] text-[#1E293B] border-[#FF6B2B]'
                          : 'bg-white text-[#64748B] border-[#CBD5E1]'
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
                <span className="px-2.5 py-1 rounded-full bg-[#FF6B2B] text-[#1E293B] text-[10px] font-extrabold uppercase">
                  Journey in Progress • {activeJourney.mode}
                </span>
                <span className="text-xs text-white/70">Auto-SOS if overdue</span>
              </div>

              <div className="text-center py-2">
                <p className="text-xs text-white/60">Arrival Countdown</p>
                <p className="text-4xl font-extrabold tracking-tight text-white mt-1 font-mono">
                  {formatSeconds(activeJourney.secondsLeft)}
                </p>
                <p className="text-xs text-[#C2410C] font-semibold mt-1">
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
              className="w-10 h-10 rounded-full bg-[#1E293B] text-[#C2410C] flex items-center justify-center shadow cursor-pointer"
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
                      className="w-11 h-11 rounded-2xl flex items-center justify-center font-extrabold text-sm text-[#1E293B]"
                      style={{ backgroundColor: contact.avatarBg }}
                    >
                      {contact.initials}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <p className="text-sm font-bold text-[#1E293B]">{contact.name}</p>
                        {contact.isPrimary && (
                          <span className="px-2 py-0.5 rounded-full bg-[#FFF3ED] text-[#1E293B] text-[10px] font-bold">
                            Primary
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#64748B]">
                        {contact.relationship} • {contact.phone}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => togglePrimary(contact.id)}
                    aria-label="Toggle primary status"
                    className="p-2 rounded-xl hover:bg-[#F8FAFC] cursor-pointer"
                  >
                    <Star
                      className="w-4 h-4"
                      fill={contact.isPrimary ? COLORS.primaryPink : 'none'}
                      style={{ color: contact.isPrimary ? COLORS.primaryPink : '#64748B' }}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#E2E8F0]">
                  <span className="text-[11px] font-medium text-emerald-700">
                    ● {contact.status}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => showToast(`Simulated safety ping sent to ${contact.name}`)}
                      className="px-3 py-1.5 rounded-xl bg-[#FFF3ED] text-[#1E293B] text-xs font-bold hover:bg-[#FF6B2B] transition-colors cursor-pointer"
                    >
                      Ping OK
                    </button>
                    <button
                      onClick={() =>
                        setSimulatedCallModal({ name: contact.name, number: contact.phone })
                      }
                      className="px-3 py-1.5 rounded-xl bg-[#1E293B] text-white text-xs font-bold cursor-pointer"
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
        avatarBg: '#FFF3ED',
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
            <label className="block text-xs font-semibold text-[#1E293B]">Relationship</label>
            <div className="grid grid-cols-4 gap-1.5">
              {['Mother', 'Father', 'Roommate', 'Friend'].map((rel) => (
                <button
                  key={rel}
                  type="button"
                  onClick={() => setRelationship(rel)}
                  className={`py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    relationship === rel
                      ? 'bg-[#1E293B] text-[#C2410C] border-[#1E293B]'
                      : 'bg-white text-[#1E293B] border-[#CBD5E1]'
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

          <Card className="divide-y divide-[#E2E8F0] py-1">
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
            {['All', 'Campus Security', 'Safe Havens', 'Police', 'Hospitals'].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#1E293B] text-[#C2410C]'
                    : 'bg-white text-[#475569] border border-[#CBD5E1]'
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
                  className={isSelected ? 'border-[#1E293B] ring-1 ring-[#1E293B]' : ''}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="inline-block px-2 py-0.5 rounded-full bg-[#FFF3ED] text-[#1E293B] text-[10px] font-bold mb-1">
                        {srv.category} • {srv.distance}
                      </span>
                      <h3 className="text-sm font-bold text-[#1E293B]">{srv.name}</h3>
                      <p className="text-xs text-[#64748B] mt-0.5">{srv.address}</p>
                    </div>
                    <span className="text-xs font-bold text-emerald-700 shrink-0">24/7</span>
                  </div>

                  <div className="flex items-center gap-2 mt-3 pt-2.5 border-t border-[#E2E8F0]">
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
                    ? 'bg-[#1E293B] text-[#C2410C]'
                    : 'bg-white text-[#475569] border border-[#CBD5E1]'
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
                          ? 'bg-[#1E293B] text-[#C2410C]'
                          : 'bg-[#FFF3ED] text-[#1E293B]'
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
                      <p className="text-xs font-bold text-[#1E293B]">{item.title}</p>
                      <p className="text-[11px] text-[#64748B]">{item.subtitle}</p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-[10px] font-bold text-[#1E293B]">
                    {item.status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[10px] text-[#64748B] pt-1">
                  <span>{item.timestamp}</span>
                  <span className="font-semibold text-[#1E293B]">Tap for details →</span>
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

    const saveMedical = () => {
      setUser((prev) => ({
        ...prev,
        bloodType,
        allergies,
        emergencyNote: note,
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
              className="w-10 h-10 rounded-full bg-white border border-[#E2E8F0] flex items-center justify-center cursor-pointer"
              aria-label="Settings"
            >
              <Settings className="w-5 h-5 text-[#1E293B]" />
            </button>
          }
        />
        <div className="flex-1 overflow-y-auto px-5 pb-6 space-y-4">
          <Card dark className="p-5">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-2xl bg-[#FF6B2B] text-[#1E293B] font-extrabold text-lg flex items-center justify-center">
                {user.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2)}
              </div>
              <div>
                <h2 className="text-base font-extrabold text-white">{user.name}</h2>
                <p className="text-xs text-[#C2410C] font-medium">{user.university}</p>
                <p className="text-[11px] text-white/60 mt-0.5">{user.email}</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-white/10 text-center">
              <div>
                <p className="text-base font-extrabold text-white">14</p>
                <p className="text-[10px] text-white/60">Safe Journeys</p>
              </div>
              <div>
                <p className="text-base font-extrabold text-[#C2410C]">{contacts.length}</p>
                <p className="text-[10px] text-white/60">Trusted Circle</p>
              </div>
              <div>
                <p className="text-base font-extrabold text-emerald-400">100%</p>
                <p className="text-[10px] text-white/60">Check-In Score</p>
              </div>
            </div>
          </Card>

          <Card pink className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-[#1E293B]" fill={COLORS.primaryPink} />
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1E293B]">
                  Emergency Medical ID
                </h3>
              </div>
              <button
                onClick={() => (editingMed ? saveMedical() : setEditingMed(true))}
                className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#1E293B] text-white cursor-pointer"
              >
                {editingMed ? 'Save' : 'Edit'}
              </button>
            </div>

            {!editingMed ? (
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#475569]">Blood Type:</span>
                  <span className="font-bold text-[#1E293B]">{user.bloodType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#475569]">Allergies:</span>
                  <span className="font-bold text-[#1E293B]">{user.allergies}</span>
                </div>
                <div className="pt-1">
                  <span className="text-[#475569] block">Responder Note:</span>
                  <span className="font-semibold text-[#1E293B]">{user.emergencyNote}</span>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <InputField label="Blood Type" value={bloodType} onChange={setBloodType} />
                <InputField label="Allergies" value={allergies} onChange={setAllergies} />
                <InputField label="Responder Note" value={note} onChange={setNote} />
              </div>
            )}
          </Card>

          <Card className="divide-y divide-[#E2E8F0] py-1">
            {[
              { label: 'Activity History', icon: Clock, target: 'activity' },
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
                    <div className="w-8 h-8 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center">
                      <RIcon className="w-4 h-4 text-[#1E293B]" />
                    </div>
                    <span className="text-xs font-bold text-[#1E293B]">{row.label}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#64748B]" />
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
        <Card className="divide-y divide-[#E2E8F0] py-1">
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
            <Globe className="w-4 h-4 text-[#1E293B]" />
            <span className="text-xs font-bold text-[#1E293B]">App Language</span>
          </div>
          <select
            value={settingsState.language}
            onChange={(e) => {
              setSettingsState((s) => ({ ...s, language: e.target.value }));
              showToast(`Language set to ${e.target.value}`);
            }}
            className="text-xs font-bold bg-[#FFF3ED] text-[#1E293B] px-3 py-1.5 rounded-xl outline-none cursor-pointer"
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
        <Card className="divide-y divide-[#E2E8F0] py-1">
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
            <p className="text-xs font-bold text-[#1E293B]">Quiet Hours (Non-Urgent)</p>
            <p className="text-[11px] text-[#475569]">{notifState.quietHours}</p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#1E293B] text-[#C2410C] text-[10px] font-bold">
            SOS Always Active
          </span>
        </Card>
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
  ].includes(screen);

  const isDarkStatusBar = ['splash', 'sos', 'sos_confirm'].includes(screen);

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] text-[#1E293B] flex flex-col lg:flex-row items-center justify-center p-4 lg:p-8 gap-8 font-sans">
      {/* iPHONE 14/15 PRO VIEWPORT (390 x 844) */}
      <div className="relative shrink-0">
        <div className="w-[390px] h-[844px] rounded-[54px] bg-[#1E293B] p-[11px] shadow-[0_30px_80px_-15px_rgba(17,17,17,0.35)] border-[3px] border-[#2C2C32] relative">
          <div className="w-[3px] h-10 bg-[#2C2C32] rounded-l absolute -left-[6px] top-32" />
          <div className="w-[3px] h-14 bg-[#2C2C32] rounded-l absolute -left-[6px] top-48" />
          <div className="w-[3px] h-14 bg-[#2C2C32] rounded-l absolute -left-[6px] top-64" />
          <div className="w-[3px] h-20 bg-[#2C2C32] rounded-r absolute -right-[6px] top-48" />

          <div
            className={`w-full h-full rounded-[43px] overflow-hidden flex flex-col relative ${
              isDarkStatusBar ? 'bg-[#1E293B]' : 'bg-[#F8FAFC]'
            }`}
          >
            {/* Status Bar + Dynamic Island */}
            <div
              className={`px-6 pt-3 pb-2 flex items-center justify-between text-xs font-bold shrink-0 z-30 select-none ${
                isDarkStatusBar ? 'text-white' : 'text-[#1E293B]'
              }`}
            >
              <span>9:41</span>
              <div className="w-[126px] h-[30px] bg-black rounded-full flex items-center justify-center gap-1.5 px-2.5 shadow-inner border border-white/10">
                <span className="w-2 h-2 rounded-full bg-[#FF6B2B] animate-pulse" />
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
                isDarkStatusBar ? 'bg-[#1E293B]' : showBottomNav ? 'bg-white' : 'bg-[#F8FAFC]'
              }`}
            >
              <div
                className={`w-32 h-1 rounded-full ${
                  isDarkStatusBar ? 'bg-white/30' : 'bg-[#1E293B]/20'
                }`}
              />
            </div>

            {toast && (
              <div className="absolute top-14 left-4 right-4 z-40">
                <div className="px-4 py-3 rounded-2xl bg-[#1E293B] text-white text-xs font-semibold shadow-xl border border-[#FF6B2B]/40 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#FF6B2B] shrink-0" />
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
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FFF3ED] text-[#1E293B] text-[10px] font-bold uppercase">
                      {selectedActivityModal.status}
                    </span>
                    <button
                      onClick={() => setSelectedActivityModal(null)}
                      className="p-1.5 rounded-full bg-[#F8FAFC] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-[#1E293B]">
                      {selectedActivityModal.title}
                    </h3>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      {selectedActivityModal.timestamp}
                    </p>
                  </div>
                  <p className="text-xs text-[#475569] leading-relaxed bg-[#F8FAFC] p-3 rounded-2xl border border-[#E2E8F0]">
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
              <div className="absolute inset-0 bg-[#1E293B]/95 backdrop-blur-md text-white flex flex-col items-center justify-between p-8 z-50">
                <div className="text-center pt-8">
                  <span className="px-3 py-1 rounded-full bg-white/10 text-[#C2410C] text-[10px] font-bold uppercase tracking-widest">
                    Simulated Voice Call
                  </span>
                  <div className="w-20 h-20 rounded-full bg-[#FF6B2B] text-[#1E293B] flex items-center justify-center mx-auto mt-6 shadow-lg">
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
      <div className="w-full max-w-[440px] bg-white rounded-[28px] border border-[#CBD5E1] shadow-sm p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <VeraLogo size="sm" />
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] block">
                Interactive Prototype Inspector
              </span>
            </div>
          </div>
          <button
            onClick={() => setShowFlowDrawer(!showFlowDrawer)}
            className="px-3 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold text-[#1E293B] flex items-center gap-1.5 cursor-pointer hover:bg-[#FFF3ED]/60"
          >
            <Layers className="w-3.5 h-3.5" />
            {showFlowDrawer ? 'Collapse' : 'Expand'}
          </button>
        </div>

        <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
              Design System Tokens
            </span>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#FFF3ED] text-[#1E293B]">
              390 × 844 iOS
            </span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[
              { name: 'Primary Pink', hex: '#FF6B2B', darkText: true },
              { name: 'Primary Black', hex: '#1E293B', darkText: false },
              { name: 'Light Pink', hex: '#FFF3ED', darkText: true },
              { name: 'Pure White', hex: '#FFFFFF', darkText: true, border: true },
            ].map((token) => (
              <div
                key={token.hex}
                className={`p-2 rounded-xl text-center ${
                  token.border ? 'border border-[#CBD5E1]' : ''
                }`}
                style={{
                  backgroundColor: token.hex,
                  color: token.darkText ? '#1E293B' : '#FFFFFF',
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
              <span className="text-xs font-bold text-[#1E293B]">
                18-Screen Prototype Flow Map
              </span>
              <span className="text-[11px] text-[#64748B]">Click any screen to jump</span>
            </div>

            <div className="max-h-[430px] overflow-y-auto pr-1 space-y-3">
              {['Auth & Intro', 'Core Safety', 'Network & Services', 'Account & Logs'].map(
                (group) => (
                  <div key={group} className="space-y-1.5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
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
                                ? 'bg-[#1E293B] text-white border-[#1E293B] font-bold shadow-xs'
                                : 'bg-white text-[#1E293B] border-[#E2E8F0] hover:border-[#FF6B2B] font-medium'
                            }`}
                          >
                            <span
                              className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                                active
                                  ? 'bg-[#FF6B2B] text-[#1E293B] font-bold'
                                  : 'bg-[#FFF3ED] text-[#1E293B]'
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

        <div className="pt-2 border-t border-[#E2E8F0] flex items-center justify-between text-[11px] text-[#64748B]">
          <span>All GPS, SOS & calls are simulated for demo purposes.</span>
          <button
            onClick={resetPrototype}
            className="font-bold text-[#1E293B] hover:underline shrink-0 ml-2 cursor-pointer"
          >
            Reset Demo
          </button>
        </div>
      </div>
    </div>
  );
}
