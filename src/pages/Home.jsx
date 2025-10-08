
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Music, Radio, ArrowRight, Users, Download, Shield, Zap } from "lucide-react";
import { User } from "@/entities/User";
import { AppSettings } from "@/entities/AppSettings";
import { motion } from "framer-motion";

export default function Home() {
  const [user, setUser] = useState(null);
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const userData = await User.me();
      setUser(userData);
    } catch (error) {
      setUser(null);
    }

    const settingsData = await AppSettings.list();
    if (settingsData.length > 0) {
      setSettings(settingsData[0]);
    }
  };

  const primaryColor = settings?.primary_color || "#FF6B00";

  return (
    <div className="relative overflow-hidden">
      <section className="relative min-h-[90vh] flex items-center justify-center">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900" />
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl"
            style={{backgroundColor: primaryColor, opacity: 0.2}}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <Radio className="w-20 h-20 mx-auto mb-6" style={{color: primaryColor}} />
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">{settings?.welcome_message || "Nanao USB 3.0"}</h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">La mejor música para tu car audio. Descarga carpetas premium con calidad profesional.</p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {user ? (
                <>
                  <Link to={createPageUrl("MusicStore")}>
                    <Button size="lg" className="text-lg px-8 py-6 glow-effect" style={{backgroundColor: primaryColor}}>
                      <Music className="w-5 h-5 mr-2" />
                      Ver Catálogo
                    </Button>
                  </Link>
                  <Link to={createPageUrl("MyPurchases")}>
                    <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-gray-700 hover:bg-gray-800">
                      Mis Compras
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                </>
              ) : (
                <>
                  <Button size="lg" onClick={() => User.login()} className="text-lg px-8 py-6 glow-effect" style={{backgroundColor: primaryColor}}>Comenzar Ahora</Button>
                  <Link to={createPageUrl("MusicStore")}>
                    <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-gray-700 hover:bg-gray-800">Explorar Música <ArrowRight className="w-5 h-5 ml-2" /></Button>
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
