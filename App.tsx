import React, { useState, useEffect, useCallback } from 'react';
import { ScreenName, UserRole, DriverData, RideRequest, CarBrand, CAR_CONSUMPTION, HistoryItem } from './types';
import { MOCK_HISTORY, AVAILABLE_CARS } from './constants';
import { Button, Input, Select, Card } from './components/UI';
import { 
  MapPin, 
  Car, 
  Star, 
  User, 
  ChevronLeft, 
  CheckCircle2, 
  Clock, 
  Navigation,
  Bell,
  X
} from 'lucide-react';

// --- Screens are defined within this file to share state easily as requested ---

const App: React.FC = () => {
  // --- Global State ---
  const [currentScreen, setCurrentScreen] = useState<ScreenName>('welcome');
  const [userRole, setUserRole] = useState<UserRole>(null);
  
  // Driver State
  const [driverData, setDriverData] = useState<DriverData>({
    name: '',
    cpf: '',
    plate: '',
    brand: CarBrand.ONIX,
    kml: CAR_CONSUMPTION[CarBrand.ONIX]
  });
  
  // Ride State (Shared between Driver and Passenger logic)
  const [activeRide, setActiveRide] = useState<RideRequest | null>(null);
  const [rideStatus, setRideStatus] = useState<RideRequest['status']>('pending');
  
  // Notification State
  const [showDriverNotification, setShowDriverNotification] = useState(false);

  // --- Handlers ---

  const handleDriverSignup = (data: DriverData) => {
    setDriverData(data);
    setUserRole('driver');
    setCurrentScreen('driver_map');
  };

  const handlePassengerCall = (origin: string, dest: string, price: number, brand: string) => {
    // Determine the car details based on selection (mock)
    const mockDriver: DriverData = {
      name: "João Silva",
      cpf: "000.000.000-00",
      plate: "ABC-1234",
      brand: brand as CarBrand,
      kml: 12
    };

    const newRide: RideRequest = {
      id: Math.random().toString(36).substr(2, 9),
      origin,
      destination: dest,
      status: 'pending',
      price,
      distance: '3.5 km',
      timestamp: Date.now(),
      driver: mockDriver
    };

    setActiveRide(newRide);
    setRideStatus('pending');
    setCurrentScreen('passenger_confirmation');

    // Simulate "Network" delay - notify driver after 1.5 seconds if we were in a real multi-user app
    // Since this is a single screen demo, we just set the state.
    // If user switches to driver view, they should see it.
  };

  const handleAcceptRide = () => {
    setRideStatus('accepted');
    setShowDriverNotification(false);
    // In a real app, this would notify the passenger.
  };

  const cancelRide = () => {
    setActiveRide(null);
    setRideStatus('cancelled');
    if (userRole === 'passenger') setCurrentScreen('passenger_request');
    if (userRole === 'driver') setCurrentScreen('driver_map');
  };

  // --- Screens ---

  const WelcomeScreen = () => (
    <div className="flex flex-col h-full bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-lime-100 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-lime-100 rounded-full blur-3xl opacity-50" />
      
      <div className="flex-1 flex flex-col justify-center items-center px-8 z-10">
        <div className="w-24 h-24 bg-lime-400 rounded-3xl shadow-lg shadow-lime-400/30 flex items-center justify-center mb-8 rotate-3">
          <Car size={48} className="text-gray-900" strokeWidth={1.5} />
        </div>
        <h1 className="text-4xl font-bold text-center text-gray-900 mb-4 tracking-tight">Corrida Justa</h1>
        <p className="text-xl text-center text-gray-600 max-w-xs leading-relaxed">
          Pague só o que o carro bebe. Sem tarifas escondidas.
        </p>
      </div>
      
      <div className="p-8 space-y-4 z-10 bg-white/50 backdrop-blur-sm">
        <Button 
          fullWidth 
          onClick={() => setCurrentScreen('driver_signup')}
          icon={Car}
        >
          Sou motorista
        </Button>
        <Button 
          fullWidth 
          variant="secondary" 
          onClick={() => {
            setUserRole('passenger');
            setCurrentScreen('passenger_request');
          }}
          icon={User}
        >
          Sou passageiro
        </Button>
      </div>
    </div>
  );

  const DriverSignupScreen = () => {
    const [formData, setFormData] = useState(driverData);

    const updateBrand = (brand: CarBrand) => {
      setFormData({
        ...formData,
        brand,
        kml: CAR_CONSUMPTION[brand]
      });
    };

    return (
      <div className="flex flex-col h-full bg-gray-50">
        <header className="bg-white p-4 shadow-sm flex items-center gap-4 sticky top-0 z-10">
          <button onClick={() => setCurrentScreen('welcome')} className="p-2 hover:bg-gray-100 rounded-full">
            <ChevronLeft size={24} />
          </button>
          <h2 className="text-xl font-bold">Cadastro Motorista</h2>
        </header>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="flex justify-center mb-6">
            <div className="w-28 h-28 bg-gray-200 rounded-full flex items-center justify-center border-4 border-white shadow-sm relative overflow-hidden group cursor-pointer">
              <User size={40} className="text-gray-400" />
              <div className="absolute inset-0 bg-black/10 hidden group-hover:flex items-center justify-center text-xs font-bold text-white">
                FOTO
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <Input 
              label="Nome Completo" 
              placeholder="Ex: Carlos Silva" 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
            <Input 
              label="CPF" 
              placeholder="000.000.000-00" 
              value={formData.cpf}
              onChange={(e) => setFormData({...formData, cpf: e.target.value})}
            />
            <Input 
              label="Placa do Veículo" 
              placeholder="ABC-1234" 
              value={formData.plate}
              onChange={(e) => setFormData({...formData, plate: e.target.value.toUpperCase()})}
            />
            
            <Select 
              label="Modelo do Carro" 
              value={formData.brand}
              onChange={(e) => updateBrand(e.target.value as CarBrand)}
            >
              {Object.keys(CarBrand).map(key => (
                <option key={key} value={CarBrand[key as keyof typeof CarBrand]}>
                  {CarBrand[key as keyof typeof CarBrand]}
                </option>
              ))}
            </Select>

            <Input 
              label="Consumo Médio (Autopreenchido)" 
              value={`${formData.kml} km/litro`}
              disabled
              className="bg-gray-100 text-gray-500"
            />
          </div>
        </div>

        <div className="p-6 bg-white border-t border-gray-100">
          <Button 
            fullWidth 
            onClick={() => handleDriverSignup(formData)}
            disabled={!formData.name || !formData.cpf || !formData.plate}
          >
            Cadastrar
          </Button>
        </div>
      </div>
    );
  };

  const DriverMapScreen = () => {
    // Simulate finding a ride notification for demo purposes
    // If a ride is active globally and pending, show notification
    useEffect(() => {
      let timeout: ReturnType<typeof setTimeout>;
      
      // Feature: Allow the user to "wait" for a ride, or simulate one for demo
      // If we are in "demo mode" or just entered the screen, let's pretend a passenger called
      // ONLY if there isn't one active.
      if (!activeRide) {
         // Auto-trigger for demo after 3s if no active ride
         timeout = setTimeout(() => {
           setShowDriverNotification(true);
           // Simulate a ride data
           const demoRide: RideRequest = {
             id: 'demo-123',
             origin: 'Shopping Pátio',
             destination: 'Aeroporto',
             distance: '4.2 km',
             price: 15.50,
             status: 'pending',
             timestamp: Date.now()
           };
           setActiveRide(demoRide);
           setRideStatus('pending');
         }, 3000);
      } else if (rideStatus === 'pending') {
        setShowDriverNotification(true);
      }

      return () => clearTimeout(timeout);
    }, []);

    return (
      <div className="flex flex-col h-full relative overflow-hidden bg-gray-100">
        {/* Map Header */}
        <div className="absolute top-0 left-0 right-0 z-20 p-4 bg-gradient-to-b from-black/50 to-transparent">
          <div className="bg-white/90 backdrop-blur-md rounded-2xl p-3 flex items-center justify-between shadow-lg">
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                 <User size={20} />
               </div>
               <div>
                 <p className="font-bold text-sm">{driverData.name || 'Motorista'}</p>
                 <p className="text-xs text-lime-600 font-medium">Online</p>
               </div>
             </div>
             <div className="bg-lime-100 px-3 py-1 rounded-full text-lime-700 text-xs font-bold">
               {driverData.brand}
             </div>
          </div>
        </div>

        {/* Simulated Map */}
        <div className="flex-1 relative bg-gray-200">
           {/* Map Grid Pattern */}
           <div className="absolute inset-0 opacity-20" 
             style={{ 
               backgroundImage: 'linear-gradient(#9e9e9e 1px, transparent 1px), linear-gradient(90deg, #9e9e9e 1px, transparent 1px)', 
               backgroundSize: '40px 40px' 
             }}>
           </div>
           
           {/* Random "Other Cars" */}
           {[1, 2, 3].map((i) => (
             <div key={i} className="absolute transition-all duration-1000 ease-in-out" style={{ 
               top: `${20 + i * 15}%`, 
               left: `${10 + i * 25}%` 
             }}>
               <div className="relative">
                 <div className="w-4 h-4 bg-gray-400 rounded-full animate-pulse shadow-lg"></div>
                 <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white px-2 py-0.5 rounded shadow text-[10px] whitespace-nowrap">
                   R$ {9 + i},50
                 </div>
               </div>
             </div>
           ))}

           {/* User's Car (Centered) */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
             <div className="relative">
                <div className="w-16 h-16 bg-lime-400/30 rounded-full animate-ping-slow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-xl border-2 border-white relative z-10 transform transition-transform">
                  <Navigation size={20} className="text-gray-900 fill-gray-900 rotate-45" />
                </div>
             </div>
           </div>
        </div>

        {/* NOTIFICATION OVERLAY (The specific request) */}
        {showDriverNotification && activeRide && (
          <div className="absolute inset-x-4 top-24 z-30 animate-in slide-in-from-top duration-500">
             <div className="bg-gray-900 text-white p-4 rounded-2xl shadow-2xl flex items-center gap-4 border-l-4 border-lime-400">
                <div className="bg-lime-400/20 p-3 rounded-full animate-pulse">
                  <Bell className="text-lime-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-lime-400">Corrida a 300m!</h3>
                  <p className="text-sm text-gray-300">R$ {activeRide.price.toFixed(2).replace('.', ',')} • {activeRide.distance}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <Button 
                    variant="primary" 
                    className="h-9 px-4 text-sm"
                    onClick={handleAcceptRide}
                  >
                    Aceitar
                  </Button>
                   <button onClick={() => setShowDriverNotification(false)} className="text-xs text-gray-400 underline">
                    Ignorar
                  </button>
                </div>
             </div>
             {/* Simple Audio Element for "Sound" */}
             <audio src="https://assets.mixkit.co/sfx/preview/mixkit-positive-notification-951.mp3" autoPlay />
          </div>
        )}
        
        {/* If accepted, show status at bottom */}
        {rideStatus === 'accepted' && (
           <div className="absolute bottom-0 left-0 right-0 p-6 bg-white rounded-t-3xl shadow-[0_-5px_20px_rgba(0,0,0,0.1)] z-30">
              <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                <Navigation size={18} className="text-lime-500"/>
                Navegando para o passageiro
              </h3>
              <p className="text-gray-500 text-sm mb-4">Destino: {activeRide?.destination}</p>
              <Button fullWidth onClick={() => {
                setRideStatus('completed');
                setActiveRide(null);
                alert('Corrida finalizada! (Demo)');
              }}>
                Finalizar Corrida
              </Button>
           </div>
        )}
      </div>
    );
  };

  const PassengerRequestScreen = () => {
    const [origin, setOrigin] = useState('');
    const [dest, setDest] = useState('');
    const [selectedCar, setSelectedCar] = useState<number | null>(null);

    return (
      <div className="flex flex-col h-full bg-white">
        <div className="p-6 pb-4 shadow-sm z-10">
          <button onClick={() => setCurrentScreen('welcome')} className="mb-4 text-gray-400 hover:text-gray-900">
            <ChevronLeft />
          </button>
          <h2 className="text-2xl font-bold mb-6">Para onde vamos?</h2>
          <div className="space-y-4 relative">
             <div className="absolute left-3 top-4 bottom-4 w-0.5 bg-gray-100 flex flex-col items-center justify-between py-2">
                <div className="w-2 h-2 rounded-full bg-gray-400"></div>
                <div className="w-2 h-2 rounded-full bg-lime-400"></div>
             </div>
             <div className="pl-8">
               <Input 
                  placeholder="Origem (Sua localização)" 
                  value={origin} 
                  onChange={(e) => setOrigin(e.target.value)}
                  className="bg-gray-50 border-0" 
                />
             </div>
             <div className="pl-8">
               <Input 
                  placeholder="Destino" 
                  value={dest} 
                  onChange={(e) => setDest(e.target.value)}
                  className="bg-gray-50 border-0" 
                />
             </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
          <h3 className="font-bold text-gray-700 mb-4">Opções disponíveis</h3>
          <div className="space-y-3">
            {AVAILABLE_CARS.map((car, idx) => (
              <div 
                key={idx}
                onClick={() => setSelectedCar(idx)}
                className={`flex items-center p-3 rounded-2xl bg-white border transition-all cursor-pointer ${
                  selectedCar === idx 
                    ? 'border-lime-400 shadow-md ring-1 ring-lime-400' 
                    : 'border-transparent shadow-sm hover:border-gray-200'
                }`}
              >
                <img src={car.image} alt={car.brand} className="w-16 h-12 object-cover rounded-lg bg-gray-200" />
                <div className="ml-4 flex-1">
                  <h4 className="font-bold text-gray-900">{car.brand}</h4>
                  <p className="text-xs text-gray-500">{car.time} • Econômico</p>
                </div>
                <div className="text-right">
                  <span className="block font-bold text-lg">R$ {car.price.toFixed(2).replace('.', ',')}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 bg-white border-t border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <button onClick={() => setCurrentScreen('history')} className="text-sm font-medium text-gray-500 flex items-center gap-1">
              <Clock size={16} /> Histórico
            </button>
          </div>
          <Button 
            fullWidth 
            disabled={!origin || !dest || selectedCar === null}
            onClick={() => handlePassengerCall(
              origin || 'Local Atual', 
              dest, 
              AVAILABLE_CARS[selectedCar!].price,
              AVAILABLE_CARS[selectedCar!].brand
            )}
          >
            Chamar Motorista
          </Button>
        </div>
      </div>
    );
  };

  const ConfirmationScreen = () => {
    const [timeLeft, setTimeLeft] = useState(5 * 60); // 5 minutes in seconds

    // Simulate driver accepting logic for single-user flow if user stays on this screen
    useEffect(() => {
        if (rideStatus === 'pending') {
            const timer = setTimeout(() => {
                // Auto accept after 4 seconds to simulate dynamic behavior if user doesn't switch screens
                setRideStatus('accepted');
            }, 4000);
            return () => clearTimeout(timer);
        }
    }, [rideStatus]);

    useEffect(() => {
        if (rideStatus === 'accepted') {
            const interval = setInterval(() => {
                setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
            }, 1000);
            return () => clearInterval(interval);
        }
    }, [rideStatus]);

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    return (
      <div className="flex flex-col h-full bg-gray-50 relative">
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            
            {rideStatus === 'pending' ? (
                <div className="animate-pulse flex flex-col items-center">
                    <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center mb-6">
                        <User size={40} className="text-gray-400" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Procurando motoristas...</h2>
                    <p className="text-gray-500">Aguarde um momento</p>
                </div>
            ) : (
                <div className="flex flex-col items-center w-full max-w-sm animate-in zoom-in duration-300">
                    <div className="mb-8 relative">
                        <div className="w-24 h-24 rounded-full bg-lime-100 flex items-center justify-center border-4 border-white shadow-lg">
                             <CheckCircle2 size={48} className="text-lime-500" />
                        </div>
                    </div>
                    
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">
                        {rideStatus === 'arriving' ? 'Chegou!' : 'Chegando'}
                    </h2>
                    <p className="text-lime-600 font-bold text-xl mb-8 flex items-center gap-2 bg-lime-100 px-4 py-1 rounded-full">
                        <Clock size={18} />
                        {formatTime(timeLeft)}
                    </p>

                    <Card className="w-full flex items-center p-4 mb-4 bg-white shadow-md border-0">
                        <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mr-4">
                            <Car size={24} className="text-gray-600" />
                        </div>
                        <div className="text-left flex-1">
                            <p className="text-sm text-gray-500">Motorista</p>
                            <p className="font-bold text-lg">{activeRide?.driver?.name}</p>
                            <p className="text-sm font-medium text-gray-900 bg-gray-100 inline-block px-2 py-0.5 rounded mt-1">
                                {activeRide?.driver?.brand} • {activeRide?.driver?.plate}
                            </p>
                        </div>
                    </Card>

                    <div className="w-full flex justify-between items-center px-4 py-3 bg-white rounded-xl shadow-sm mb-8">
                         <div className="text-left">
                            <p className="text-xs text-gray-400 uppercase tracking-wider">Origem</p>
                            <p className="font-medium truncate max-w-[120px]">{activeRide?.origin}</p>
                         </div>
                         <div className="h-8 w-[1px] bg-gray-200 mx-2"></div>
                         <div className="text-right">
                            <p className="text-xs text-gray-400 uppercase tracking-wider">Valor</p>
                            <p className="font-bold text-lime-600">R$ {activeRide?.price.toFixed(2).replace('.',',')}</p>
                         </div>
                    </div>
                </div>
            )}
        </div>

        <div className="p-6 bg-white shadow-[0_-5px_30px_rgba(0,0,0,0.05)] rounded-t-3xl z-10">
           <Button 
            variant="ghost" 
            fullWidth 
            className="text-red-500 hover:bg-red-50 hover:text-red-600"
            onClick={cancelRide}
           >
             <X size={18} /> Cancelar Corrida
           </Button>
           
           {/* Debug Helper for Demo */}
           <div className="mt-4 text-center">
             <button 
                onClick={() => {
                    setActiveRide(null);
                    setCurrentScreen('history');
                }}
                className="text-xs text-gray-300 hover:text-gray-400"
             >
                (Dev: Pular para Histórico)
             </button>
           </div>
        </div>
      </div>
    );
  };

  const HistoryScreen = () => (
    <div className="flex flex-col h-full bg-white">
      <header className="p-6 pb-2">
        <button onClick={() => setCurrentScreen('passenger_request')} className="mb-4 text-gray-400 hover:text-gray-900">
           <ChevronLeft />
        </button>
        <h2 className="text-2xl font-bold">Minhas Viagens</h2>
      </header>
      
      <div className="flex-1 overflow-y-auto p-6 pt-2">
        <div className="space-y-4">
          {MOCK_HISTORY.map((ride) => (
             <div key={ride.id} className="border-b border-gray-100 pb-4 last:border-0">
                <div className="flex justify-between items-start mb-2">
                    <p className="text-gray-500 text-sm">{ride.date}</p>
                    <div className="flex items-center gap-1 text-lime-500">
                        <span className="font-bold text-sm">{ride.rating}.0</span>
                        <Star size={12} fill="currentColor" />
                    </div>
                </div>
                <div className="flex justify-between items-center">
                    <div>
                        <p className="font-semibold text-gray-900">R$ {ride.price.toFixed(2).replace('.', ',')}</p>
                        <p className="text-xs text-gray-400 mt-1 truncate max-w-[200px]">
                            {ride.origin} → {ride.destination}
                        </p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
                        <CheckCircle2 size={16} />
                    </div>
                </div>
             </div>
          ))}
        </div>
      </div>
      
      <div className="p-6 border-t border-gray-100">
        <Button fullWidth onClick={() => setCurrentScreen('passenger_request')}>
            Nova Corrida
        </Button>
      </div>
    </div>
  );

  // --- Router Logic ---

  return (
    <div className="w-full h-screen max-w-md mx-auto bg-white shadow-2xl overflow-hidden font-sans text-gray-900 relative">
      {currentScreen === 'welcome' && <WelcomeScreen />}
      {currentScreen === 'driver_signup' && <DriverSignupScreen />}
      {currentScreen === 'driver_map' && <DriverMapScreen />}
      {currentScreen === 'passenger_request' && <PassengerRequestScreen />}
      {currentScreen === 'passenger_confirmation' && <ConfirmationScreen />}
      {currentScreen === 'history' && <HistoryScreen />}
    </div>
  );
};

export default App;