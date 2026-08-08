import React, { useState } from 'react';
import { MainLayout } from './components/layout/MainLayout';
import { POSTerminal } from './components/pos/POSTerminal';
import { TaskManager } from './components/TaskManager';
import { Dashboard } from './components/Dashboard';
import { InventoryView } from './components/InventoryView';
import { CustomersView } from './components/CustomersView';
import { SettingsView } from './components/SettingsView';
import { AuthModal } from './components/AuthModal';

export function App() {
  const [activeTab, setActiveTab] = useState('pos');

  return (
    <>
      <MainLayout activeTab={activeTab} onTabChange={setActiveTab}>
        {activeTab === 'dashboard' && (
          <div className="h-full overflow-y-auto space-y-6 pr-1">
            <Dashboard />
            <TaskManager />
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
