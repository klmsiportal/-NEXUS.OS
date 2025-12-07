import React from 'react';
import { 
  Code, Terminal, FileText, Music, Video, Map, Globe, Shield, 
  Cpu, Database, Cloud, Wifi, Battery, Bluetooth, Printer, 
  Camera, Mic, Speaker, Search, Mail, Calendar, Clock, 
  Calculator, Lock, Unlock, Key, Eye, EyeOff, UserPlus, 
  Users, UserCheck, UserX, Heart, Star, Flag, Bookmark, 
  Link, Paperclip, Scissors, Copy, Clipboard, CheckSquare, 
  List, Grid, Layout, Layers, Box, Package, Truck, 
  ShoppingCart, CreditCard, DollarSign, Euro, Wallet, 
  Gift, Tag, Award, Briefcase, Umbrella, Sun, Moon, 
  Wind, CloudRain, CloudSnow, CloudLightning, Thermometer, 
  Droplet, Flame, Zap, Activity, HeartPulse, Brain, 
  Stethoscope, Syringe, Pill, Dumbbell, Bike, Car, 
  Bus, Train, Plane, Rocket, Ship, Anchor, MapPin, 
  Navigation, Compass, Crosshair, Target, PenTool
} from 'lucide-react';

const FEATURE_ICONS = [
  Code, Terminal, FileText, Music, Video, Map, Globe, Shield, 
  Cpu, Database, Cloud, Wifi, Battery, Bluetooth, Printer, 
  Camera, Mic, Speaker, Search, Mail, Calendar, Clock, 
  Calculator, Lock, Unlock, Key, Eye, EyeOff, UserPlus, 
  Users, UserCheck, UserX, Heart, Star, Flag, Bookmark, 
  Link, Paperclip, Scissors, Copy, Clipboard, CheckSquare, 
  List, Grid, Layout, Layers, Box, Package, Truck, 
  ShoppingCart, CreditCard, DollarSign, Euro, Wallet, 
  Gift, Tag, Award, Briefcase, Umbrella, Sun, Moon, 
  Wind, CloudRain, CloudSnow, CloudLightning, Thermometer, 
  Droplet, Flame, Zap, Activity, HeartPulse, Brain, 
  Stethoscope, Syringe, Pill, Dumbbell, Bike, Car, 
  Bus, Train, Plane, Rocket, Ship, Anchor, MapPin, 
  Navigation, Compass, Crosshair, Target, PenTool
];

const GridModule: React.FC = () => {
  return (
    <div className="h-full overflow-y-auto">
      <div className="mb-8 text-center">
        <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-4">
          Infinite Possibilities
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          NexusOS comes pre-loaded with over 100+ micro-applications and capabilities, 
          all orchestrated by the Gemini 2.5 neural engine. From code generation to 
          molecular simulation, if you can imagine it, Nexus can compute it.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4 pb-12">
        {FEATURE_ICONS.map((Icon, idx) => (
          <div 
            key={idx} 
            className="group aspect-square bg-slate-900 border border-slate-800 rounded-xl flex flex-col items-center justify-center p-4 hover:bg-slate-800 hover:border-blue-500/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all duration-300 cursor-pointer relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <Icon size={32} className="text-slate-500 group-hover:text-blue-400 transition-colors mb-2 z-10" />
            <span className="text-[10px] uppercase tracking-wider text-slate-600 group-hover:text-slate-300 font-semibold z-10">
              App {idx + 1}
            </span>
          </div>
        ))}
      </div>
      
      <div className="p-8 bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-2xl border border-white/10 text-center mb-8">
        <h3 className="text-2xl font-bold text-white mb-2">And 50+ More Hidden Tools</h3>
        <p className="text-slate-400 mb-6">Unlock the full developer suite with the Nexus Pro Key.</p>
        <button className="px-6 py-3 bg-white text-slate-900 font-bold rounded-lg hover:bg-slate-200 transition-colors">
            Upgrade License
        </button>
      </div>
    </div>
  );
};

export default GridModule;