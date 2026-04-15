/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Screen, NavigationState, TransitionType } from './types';
import { MobileLayout, WebLayout } from './components/Layout';

// Screens
import { SentinelProtocol } from './screens/SentinelProtocol';
import { PsychometricEvaluation } from './screens/PsychometricEvaluation';
import { ActivityLog } from './screens/ActivityLog';
import { MemberRegistry } from './screens/MemberRegistry';
import { GeneralReport } from './screens/GeneralReport';
import { DashboardWeb } from './screens/DashboardWeb';
import { IncidentReport } from './screens/IncidentReport';

export default function App() {
  const [navState, setNavState] = useState<NavigationState>({
    currentScreen: Screen.INICIO_SENTINEL,
    transition: 'none',
  });

  const navigate = useCallback((screen: Screen, transition: TransitionType = 'none') => {
    setNavState({ currentScreen: screen, transition });
  }, []);

  const renderScreen = () => {
    switch (navState.currentScreen) {
      case Screen.INICIO_SENTINEL:
        return <SentinelProtocol onNavigate={navigate} />;
      
      // Mobile Screens
      case Screen.EVALUACION_PSICOMETRICA:
        return <PsychometricEvaluation onNavigate={navigate} />;
      case Screen.REGISTRO_ACTIVIDADES:
        return <ActivityLog onNavigate={navigate} />;
      case Screen.REGISTRO_INTEGRANTES:
        return <MemberRegistry onNavigate={navigate} />;
      case Screen.REPORTE_GENERAL:
        return <GeneralReport onNavigate={navigate} />;
 
      // Web Screens
      case Screen.INICIO_PANEL_CONTROL:
        return <DashboardWeb onNavigate={navigate} />;
      case Screen.REGISTRO_INTEGRANTES_WEB:
        return <MemberRegistry onNavigate={navigate} />;
      case Screen.REPORTE_GENERAL_WEB:
        return <GeneralReport onNavigate={navigate} />;
      case Screen.REGISTRO_ACTIVIDADES_WEB:
        return <ActivityLog onNavigate={navigate} />;
      case Screen.EVALUACION_PSICOMETRICA_WEB:
        return <PsychometricEvaluation onNavigate={navigate} />;
      case Screen.REPORTE_INCIDENCIAS:
        return <IncidentReport onNavigate={navigate} />;
      case Screen.REPORTE_INCIDENCIAS_WEB:
        return <IncidentReport onNavigate={navigate} />;
      
      default:
        return <SentinelProtocol onNavigate={navigate} />;
    }
  };

  const isWebScreen = [
    Screen.INICIO_PANEL_CONTROL,
    Screen.REGISTRO_INTEGRANTES_WEB,
    Screen.REPORTE_GENERAL_WEB,
    Screen.REGISTRO_ACTIVIDADES_WEB,
    Screen.EVALUACION_PSICOMETRICA_WEB,
    Screen.REPORTE_INCIDENCIAS_WEB
  ].includes(navState.currentScreen);

  const variants = {
    initial: (direction: TransitionType) => ({
      x: direction === 'push' ? '100%' : direction === 'push_back' ? '-100%' : 0,
      opacity: direction === 'none' ? 0 : 1,
    }),
    animate: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: TransitionType) => ({
      x: direction === 'push' ? '-100%' : direction === 'push_back' ? '100%' : 0,
      opacity: direction === 'none' ? 0 : 1,
    }),
  };

  const Layout = isWebScreen ? WebLayout : MobileLayout;

  return (
    <Layout currentScreen={navState.currentScreen} onNavigate={navigate}>
      <AnimatePresence mode="wait" custom={navState.transition}>
        <motion.div
          key={navState.currentScreen}
          custom={navState.transition}
          variants={variants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="w-full h-full"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
}
