import { useState } from 'react';
import { Screen, NavItem, NavigateFn, StatusBar } from './components/WireframeUtils';
import { BottomNav } from './components/BottomNav';
import { SplashScreen } from './components/SplashScreen';
import { OnboardingScreen } from './components/OnboardingScreen';
import { AuthScreen } from './components/AuthScreen';
import { HomeScreen } from './components/HomeScreen';
import { SOSScreen } from './components/SOSScreen';
import { AdoptionScreen } from './components/AdoptionScreen';
import { PetProfileScreen } from './components/PetProfileScreen';
import { AIChatScreen } from './components/AIChatScreen';
import { VaccinationScreen } from './components/VaccinationScreen';
import { LostPetsScreen } from './components/LostPetsScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { MyPetsScreen } from './components/MyPetsScreen';
import { AddPetScreen } from './components/AddPetScreen';
import { MyPetDetailScreen } from './components/MyPetDetailScreen';
import { NotificationsScreen } from './components/NotificationsScreen';
import { AdoptionFormScreen } from './components/AdoptionFormScreen';
import { ReportFoundPetScreen, FoundPetAlert } from './components/ReportFoundPetScreen';
import { petsData } from './components/petsData';
import { adoptionPets } from './components/adoptionData';

const BOTTOM_NAV_SCREENS: Screen[] = [
  'home', 'sos', 'adoption', 'ai-chat', 'vaccination', 'lost-pets', 'profile',
];

export default function App() {
  const [screen, setScreen] = useState<Screen>('splash');
  const [activeNav, setActiveNav] = useState<NavItem>('home');
  const [selectedPetId, setSelectedPetId] = useState<number>(petsData[0].id);
  const [selectedAdoptionPetId, setSelectedAdoptionPetId] = useState<number>(adoptionPets[0].id);
  const [hasUnread, setHasUnread] = useState(true);
  const [foundAlerts, setFoundAlerts] = useState<FoundPetAlert[]>([]);
  const [reportFormData, setReportFormData] = useState<Partial<FoundPetAlert>>({});

  const navigate: NavigateFn = (to: Screen, nav?: NavItem) => {
    setScreen(to);
    if (nav !== undefined) setActiveNav(nav);
  };

  const showBottomNav = BOTTOM_NAV_SCREENS.includes(screen);
  const showStatusBar = screen !== 'splash';

  const renderScreen = () => {
    switch (screen) {
      case 'splash':      return <SplashScreen navigate={navigate} />;
      case 'onboarding':  return <OnboardingScreen navigate={navigate} />;
      case 'auth':        return <AuthScreen navigate={navigate} />;
      case 'home':        return (
        <HomeScreen
          navigate={navigate}
          hasUnread={hasUnread}
          onOpenNotifications={() => { navigate('notifications'); }}
        />
      );
      case 'sos':         return <SOSScreen navigate={navigate} />;
      case 'adoption':    return (
        <AdoptionScreen
          navigate={navigate}
          onSelectPet={(id) => setSelectedAdoptionPetId(id)}
        />
      );
      case 'pet-profile': {
        const adoptionPet = adoptionPets.find((p) => p.id === selectedAdoptionPetId) ?? adoptionPets[0];
        return <PetProfileScreen navigate={navigate} pet={adoptionPet} />;
      }
      case 'adoption-form': {
        const adoptionPet = adoptionPets.find((p) => p.id === selectedAdoptionPetId) ?? adoptionPets[0];
        return <AdoptionFormScreen navigate={navigate} pet={adoptionPet} />;
      }
      case 'ai-chat':     return <AIChatScreen navigate={navigate} />;
      case 'vaccination': return <VaccinationScreen navigate={navigate} />;
      case 'lost-pets':   return <LostPetsScreen navigate={navigate} foundAlerts={foundAlerts} />;
      case 'report-found-pet': return (
        <ReportFoundPetScreen
          navigate={navigate}
          initialData={reportFormData}
          onPublish={(alert) => {
            setFoundAlerts((prev) => [alert, ...prev]);
            setReportFormData({});
          }}
        />
      );
      case 'profile':     return <ProfileScreen navigate={navigate} />;
      case 'my-pets':     return (
        <MyPetsScreen
          navigate={navigate}
          onSelectPet={(id) => setSelectedPetId(id)}
        />
      );
      case 'my-pet-detail': {
        const pet = petsData.find((p) => p.id === selectedPetId) ?? petsData[0];
        return <MyPetDetailScreen navigate={navigate} pet={pet} />;
      }
      case 'add-pet':     return <AddPetScreen navigate={navigate} />;
      case 'notifications': return (
        <NotificationsScreen
          navigate={navigate}
          onRead={() => setHasUnread(false)}
        />
      );
      default:            return null;
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #B8BCC8 0%, #C8CBD4 50%, #B4B8C4 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      {/* Phone frame */}
      <div
        style={{
          width: 375,
          minHeight: 812,
          height: 812,
          background: '#1A1A1E',
          borderRadius: 52,
          padding: 8,
          boxShadow:
            '0 40px 100px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.08) inset',
          flexShrink: 0,
          position: 'relative',
        }}
      >
        {/* Side buttons */}
        <div
          style={{
            position: 'absolute',
            left: -3,
            top: 140,
            width: 3,
            height: 36,
            background: '#2A2A2E',
            borderRadius: '2px 0 0 2px',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: -3,
            top: 188,
            width: 3,
            height: 60,
            background: '#2A2A2E',
            borderRadius: '2px 0 0 2px',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: -3,
            top: 260,
            width: 3,
            height: 60,
            background: '#2A2A2E',
            borderRadius: '2px 0 0 2px',
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: -3,
            top: 200,
            width: 3,
            height: 80,
            background: '#2A2A2E',
            borderRadius: '0 2px 2px 0',
          }}
        />

        {/* Screen glass */}
        <div
          style={{
            width: '100%',
            height: '100%',
            background: 'white',
            borderRadius: 44,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
          }}
        >
          {/* Dynamic Island / notch */}
          {screen === 'splash' ? null : (
            <div
              style={{
                position: 'absolute',
                top: 16,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 120,
                height: 34,
                background: '#1A1A1E',
                borderRadius: 20,
                zIndex: 100,
              }}
            />
          )}

          {/* Status bar */}
          {showStatusBar && (
            <div style={{ paddingTop: 10 }}>
              <StatusBar />
            </div>
          )}

          {/* Main screen content */}
          <div
            style={{
              flex: 1,
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
            }}
          >
            {renderScreen()}
          </div>

          {/* Bottom navigation */}
          {showBottomNav && (
            <BottomNav active={activeNav} onNavigate={navigate} />
          )}

          {/* Home indicator */}
          {showBottomNav && (
            <div
              style={{
                height: 20,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'white',
                paddingBottom: 4,
              }}
            >
              <div
                style={{
                  width: 120,
                  height: 4,
                  background: '#1A1A1E',
                  borderRadius: 2,
                  opacity: 0.15,
                }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Screen label */}
      <div
        style={{
          position: 'fixed',
          bottom: 20,
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(0,0,0,0.55)',
          color: 'white',
          padding: '6px 14px',
          borderRadius: 20,
          fontSize: 11,
          letterSpacing: 0.5,
          pointerEvents: 'none',
          backdropFilter: 'blur(6px)',
        }}
      >
        LUMI · Low-Fidelity Wireframe · {screen.toUpperCase().replace('-', ' ')}
      </div>
    </div>
  );
}
