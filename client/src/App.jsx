import React, { useState } from 'react';
import { MainLayout } from './components/layout/MainLayout';
import { POSTerminal } from './components/pos/POSTerminal';
import { Dashboard } from './components/Dashboard';
import { InventoryView } from './components/InventoryView';
import { CustomersView } from './components/CustomersView';
import { SettingsView } from './components/SettingsView';
import { SalesLanding } from './components/SalesLanding';
import { AuthModal } from './components/AuthModal';

export function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  if (activeTab === 'landing') {
    return <SalesLanding onGoToApp={() => setActiveTab('dashboard')} />;
  }

  return (
    <>
      <MainLayout activeTab={activeTab} onTabChange={setActiveTab}>
        {activeTab === 'dashboard' && (
          <div className="h-full overflow-y-auto space-y-6 pr-1">
            <Dashboard />
          </div>
        )}
        {activeTab === 'pos' && <POSTerminal />}
        {activeTab === 'inventory' && <InventoryView />}
        {activeTab === 'customers' && <CustomersView />}
        {activeTab === 'settings' && <SettingsView />}
      </MainLayout>

      <AuthModal />
    </>
  );
}

export default App;

